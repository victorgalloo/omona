-- ╔══════════════════════════════════════════════════════════════════════╗
-- ║  BORRADOR — NO APLICADA                                              ║
-- ║  No correr contra ningún proyecto de Supabase sin el sí de Victor.   ║
-- ║  Se probó solo en un Postgres local desechable (ver                  ║
-- ║  docs/hermes-multiplayer/mapa.md, «Cómo se probó»).                  ║
-- ╚══════════════════════════════════════════════════════════════════════╝
--
-- Hermes Multiplayer dentro de Omona.
--
-- Lleva a la base de Omona lo que en el Builder Day vivía como tablas cm_* en
-- otro proyecto (repo victorgalloo/hermes-multiplayer, supabase/schema.sql),
-- sin juntar bases y reutilizando lo que Omona ya tiene:
--
--   cm_orgs          → organizations + parent_id/kind/modelos (se EXTIENDE)
--                      + organization_billing (tope y margen, NUEVA)
--   cm_miembros      → profiles (org principal, se REUTILIZA)
--                      + organization_members (orgs extra, NUEVA)
--   cm_invitaciones  → team_invites (se REUTILIZA tal cual)
--   cm_modelos       → ai_models (NUEVA)
--   cm_uso           → token_usage (NUEVA, con precio congelado por renglón)
--   cm_conocimiento  → knowledge_notes (NUEVA; alcance empresa / organización)
--   cm_bitacora      → audit_log (NUEVA)
--   cm_tareas        → fuera de esta migración (fase 2, ver mapa.md)
--
-- Roles: se quedan los de Omona (admin / agent / viewer). La jerarquía hace
-- el resto: «admin» en la empresa raíz = admin_empresa del evento; «admin» en
-- un área o cliente = admin_org; agent = miembro; viewer = lector.
--
-- Mismo criterio que 008: el cliente autenticado solo LEE lo suyo; toda
-- escritura pasa por la API con SUPABASE_SERVICE_KEY, que salta RLS. Por eso
-- la API tiene que filtrar por organización en la consulta, no confiar en
-- estas políticas.
--
-- current_organization_id() (008) NO se toca: las políticas de 008–011 siguen
-- viendo solo la organización principal. Una admin de empresa no ve las
-- conversaciones de sus clientes por RLS; eso se decide aparte (pendientes.md).
--
-- Todo con IF NOT EXISTS / OR REPLACE / DROP … IF EXISTS: re-ejecutarla no
-- debe fallar ni duplicar nada.

BEGIN;

-- ── 1. Jerarquía en organizations: el «padre» ─────────────────────────────
-- Las organizaciones que ya existen quedan como empresa raíz (sin padre).

ALTER TABLE organizations
  ADD COLUMN IF NOT EXISTS parent_id UUID REFERENCES organizations(id) ON DELETE RESTRICT,
  ADD COLUMN IF NOT EXISTS kind TEXT NOT NULL DEFAULT 'empresa';

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint
                 WHERE conrelid = 'organizations'::regclass AND conname = 'organizations_kind_check') THEN
    ALTER TABLE organizations ADD CONSTRAINT organizations_kind_check
      CHECK (kind IN ('empresa', 'area', 'cliente'));
  END IF;
  -- La raíz es la única sin padre; un área o cliente siempre cuelga de alguien.
  IF NOT EXISTS (SELECT 1 FROM pg_constraint
                 WHERE conrelid = 'organizations'::regclass AND conname = 'organizations_parent_kind_check') THEN
    ALTER TABLE organizations ADD CONSTRAINT organizations_parent_kind_check
      CHECK ((parent_id IS NULL) = (kind = 'empresa'));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint
                 WHERE conrelid = 'organizations'::regclass AND conname = 'organizations_parent_not_self') THEN
    ALTER TABLE organizations ADD CONSTRAINT organizations_parent_not_self
      CHECK (parent_id IS NULL OR parent_id <> id);
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_organizations_parent ON organizations(parent_id);

-- ── 2. Catálogo de modelos ────────────────────────────────────────────────
-- Precios vacíos a propósito: los captura la admin de la empresa. Sin precio
-- no hay costo (no se inventa nada).

CREATE TABLE IF NOT EXISTS ai_models (
  id TEXT PRIMARY KEY,                -- id tal como lo pide el proveedor
  name TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('frontier', 'open')),
  provider TEXT NOT NULL DEFAULT 'bedrock'
    CHECK (provider IN ('bedrock', 'openai', 'azure', 'groq', 'other')),
  input_usd_per_1m NUMERIC CHECK (input_usd_per_1m IS NULL OR input_usd_per_1m >= 0),
  output_usd_per_1m NUMERIC CHECK (output_usd_per_1m IS NULL OR output_usd_per_1m >= 0),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── 3. Un modelo por organización: orquestador y talacha ──────────────────
-- NULL = usa el de hoy (AI_MODEL del server). Nada cambia para quien no lo fije.

ALTER TABLE organizations
  ADD COLUMN IF NOT EXISTS orchestrator_model TEXT REFERENCES ai_models(id) ON UPDATE CASCADE ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS worker_model       TEXT REFERENCES ai_models(id) ON UPDATE CASCADE ON DELETE SET NULL;

-- ── 4. Tope de tokens y margen, aparte de organizations ───────────────────
-- Tabla propia para que el margen no quede a la vista: organizations la lee
-- todo miembro con select('*'), y aquí el margen solo sale por función.

CREATE TABLE IF NOT EXISTS organization_billing (
  organization_id UUID PRIMARY KEY REFERENCES organizations(id) ON DELETE CASCADE,
  -- NULL = sin tope. El evento ponía 200000 por omisión (schema.sql:12); aquí
  -- no, para no frenar al agente de WhatsApp de quien ya está en producción.
  monthly_token_budget BIGINT CHECK (monthly_token_budget IS NULL OR monthly_token_budget >= 0),
  -- Mismo rango que el evento (schema.sql:13 y :318).
  margin_pct NUMERIC NOT NULL DEFAULT 30 CHECK (margin_pct >= 0 AND margin_pct <= 500),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── 5. Membresías extra ───────────────────────────────────────────────────
-- profiles.organization_id sigue siendo la organización principal (la que usa
-- toda la app hoy). Esto es para quien atiende varias: la persona de la
-- agencia que entra a dos clientes, sin ser admin de la empresa.

CREATE TABLE IF NOT EXISTS organization_members (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'agent' CHECK (role IN ('admin', 'agent', 'viewer')),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, organization_id)
);

CREATE INDEX IF NOT EXISTS idx_organization_members_org ON organization_members(organization_id);

-- ── 6. Uso de tokens: la base de la facturación ───────────────────────────
-- Un renglón por llamada a un modelo. El precio se congela en el renglón al
-- escribirlo: en el evento se aplicaba al consultar y un cambio de precio
-- cambiaba lo ya consumido (ARQUITECTURA.md, sección 10, «Facturación»).

CREATE TABLE IF NOT EXISTS token_usage (
  id BIGSERIAL PRIMARY KEY,
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  conversation_id UUID REFERENCES conversations(id) ON DELETE SET NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,

  -- De dónde salió la llamada (ver docs/hermes-multiplayer/tokens.md).
  source TEXT NOT NULL CHECK (source IN (
    'whatsapp_agent', 'router_small', 'demo', 'onboarding', 'suggested_replies',
    'document_parser', 'website_parser', 'transcription', 'multiplayer')),
  model_role TEXT NOT NULL DEFAULT 'orchestrator' CHECK (model_role IN ('orchestrator', 'worker')),
  provider TEXT NOT NULL,
  model TEXT NOT NULL,                -- sin FK: se anota aunque no esté en el catálogo

  input_tokens  INTEGER NOT NULL DEFAULT 0 CHECK (input_tokens  >= 0),
  output_tokens INTEGER NOT NULL DEFAULT 0 CHECK (output_tokens >= 0),
  cached_input_tokens INTEGER CHECK (cached_input_tokens IS NULL OR cached_input_tokens >= 0),
  -- La transcripción se cobra por audio, no por tokens.
  audio_seconds NUMERIC CHECK (audio_seconds IS NULL OR audio_seconds >= 0),
  -- false cuando el proveedor no devolvió el uso y no hay cifra real.
  usage_reported BOOLEAN NOT NULL DEFAULT TRUE,

  -- Precio vigente al momento de la llamada (copiado de ai_models).
  input_usd_per_1m NUMERIC,
  output_usd_per_1m NUMERIC,

  latency_ms INTEGER CHECK (latency_ms IS NULL OR latency_ms >= 0),
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_token_usage_org_created ON token_usage(organization_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_token_usage_conversation ON token_usage(conversation_id);

-- ── 7. Conocimiento con alcance ───────────────────────────────────────────
-- 'company': de la empresa raíz, lo lee todo el árbol.
-- 'organization': solo esa organización (un cliente nunca ve lo de otro).
-- agent_configs (faqs, products_services) sigue siendo el conocimiento propio
-- del bot de cada organización; esto lo complementa, no lo reemplaza.

CREATE TABLE IF NOT EXISTS knowledge_notes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  scope TEXT NOT NULL DEFAULT 'organization' CHECK (scope IN ('company', 'organization')),
  -- Mismos límites que el evento (schema.sql:338-339).
  title TEXT NOT NULL CHECK (char_length(btrim(title)) BETWEEN 1 AND 120),
  body  TEXT NOT NULL CHECK (char_length(btrim(body))  BETWEEN 1 AND 2000),
  author_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_knowledge_notes_org ON knowledge_notes(organization_id, scope);

-- ── 8. Bitácora ───────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS audit_log (
  id BIGSERIAL PRIMARY KEY,
  organization_id UUID REFERENCES organizations(id) ON DELETE SET NULL,
  actor_id UUID,                      -- NULL = el server (service role)
  actor_label TEXT,
  action TEXT NOT NULL,
  detail JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audit_log_org ON audit_log(organization_id, id DESC);

-- ── 9. Funciones de jerarquía (security definer: evitan recursión de RLS) ─

-- La organización y todos sus ancestros. Tope de 10 niveles por si algo se
-- cuela; el disparador de abajo impide ciclos.
CREATE OR REPLACE FUNCTION public.org_ancestors(p_org UUID)
RETURNS SETOF UUID
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  WITH RECURSIVE sube AS (
    SELECT id, parent_id, 1 AS nivel FROM organizations WHERE id = p_org
    UNION ALL
    SELECT o.id, o.parent_id, s.nivel + 1
    FROM organizations o JOIN sube s ON o.id = s.parent_id
    WHERE s.nivel < 10
  )
  SELECT id FROM sube
$$;

CREATE OR REPLACE FUNCTION public.org_root(p_org UUID)
RETURNS UUID
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT o.id FROM organizations o
  WHERE o.id IN (SELECT public.org_ancestors(p_org)) AND o.parent_id IS NULL
  LIMIT 1
$$;

-- Principal (profiles) + membresías extra activas.
CREATE OR REPLACE FUNCTION public.current_organization_ids()
RETURNS SETOF UUID
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT organization_id FROM profiles WHERE id = auth.uid() AND organization_id IS NOT NULL
  UNION
  SELECT organization_id FROM organization_members WHERE user_id = auth.uid() AND active
$$;

-- ¿Soy admin de esta organización o de alguno de sus ancestros?
CREATE OR REPLACE FUNCTION public.is_org_admin(p_org UUID)
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM (
      SELECT organization_id, role FROM profiles WHERE id = auth.uid()
      UNION ALL
      SELECT organization_id, role FROM organization_members WHERE user_id = auth.uid() AND active
    ) m
    WHERE m.role = 'admin' AND m.organization_id IN (SELECT public.org_ancestors(p_org))
  )
$$;

-- Admin de una empresa raíz (el admin_empresa del evento).
CREATE OR REPLACE FUNCTION public.is_company_admin_of(p_org UUID)
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM (
      SELECT organization_id, role FROM profiles WHERE id = auth.uid()
      UNION ALL
      SELECT organization_id, role FROM organization_members WHERE user_id = auth.uid() AND active
    ) m
    WHERE m.role = 'admin' AND m.organization_id = public.org_root(p_org)
  )
$$;

-- Lo que puedo ver: donde soy miembro + todo lo que cuelga de donde soy admin.
CREATE OR REPLACE FUNCTION public.visible_organization_ids()
RETURNS SETOF UUID
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT id FROM organizations
  WHERE id IN (SELECT public.current_organization_ids()) OR public.is_org_admin(id)
$$;

-- ── 10. Reglas que la base sí garantiza ───────────────────────────────────

-- Sin ciclos en el árbol.
CREATE OR REPLACE FUNCTION public.organizations_check_parent()
RETURNS TRIGGER
LANGUAGE plpgsql SET search_path = public
AS $$
BEGIN
  IF NEW.parent_id IS NOT NULL AND NEW.id IN (SELECT public.org_ancestors(NEW.parent_id)) THEN
    RAISE EXCEPTION 'La organización no puede colgar de sí misma ni de una de sus hijas';
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS tr_organizations_check_parent ON organizations;
CREATE TRIGGER tr_organizations_check_parent
  BEFORE INSERT OR UPDATE OF parent_id ON organizations
  FOR EACH ROW EXECUTE FUNCTION public.organizations_check_parent();

-- Una nota de alcance 'company' solo puede vivir en la empresa raíz.
CREATE OR REPLACE FUNCTION public.knowledge_notes_check_scope()
RETURNS TRIGGER
LANGUAGE plpgsql SET search_path = public
AS $$
BEGIN
  IF NEW.scope = 'company'
     AND EXISTS (SELECT 1 FROM organizations WHERE id = NEW.organization_id AND parent_id IS NOT NULL) THEN
    RAISE EXCEPTION 'Una nota de toda la empresa va en la empresa raíz';
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS tr_knowledge_notes_check_scope ON knowledge_notes;
CREATE TRIGGER tr_knowledge_notes_check_scope
  BEFORE INSERT OR UPDATE OF scope, organization_id ON knowledge_notes
  FOR EACH ROW EXECUTE FUNCTION public.knowledge_notes_check_scope();

DROP TRIGGER IF EXISTS tr_knowledge_notes_updated ON knowledge_notes;
CREATE TRIGGER tr_knowledge_notes_updated BEFORE UPDATE ON knowledge_notes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS tr_organization_billing_updated ON organization_billing;
CREATE TRIGGER tr_organization_billing_updated BEFORE UPDATE ON organization_billing
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Bitácora automática de lo que mueve permisos o dinero: membresías, tope y
-- margen, árbol y modelos. Así queda renglón aunque lo cambie el server.
CREATE OR REPLACE FUNCTION public.audit_row_change()
RETURNS TRIGGER
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v_row JSONB := CASE WHEN TG_OP = 'DELETE' THEN to_jsonb(OLD) ELSE to_jsonb(NEW) END;
  v_org UUID := COALESCE(v_row->>'organization_id', v_row->>'id')::uuid;
BEGIN
  -- Si el renglón se va porque se borró la organización (ON DELETE CASCADE),
  -- la org ya no existe: el renglón de bitácora queda sin org en vez de
  -- tumbar el borrado por la llave foránea.
  IF NOT EXISTS (SELECT 1 FROM organizations WHERE id = v_org) THEN
    v_org := NULL;
  END IF;
  INSERT INTO audit_log (organization_id, actor_id, actor_label, action, detail)
  VALUES (
    v_org,
    auth.uid(),
    COALESCE(auth.jwt()->>'email', 'sistema'),
    TG_TABLE_NAME || '_' || lower(TG_OP),
    jsonb_build_object(
      'antes',   CASE WHEN TG_OP = 'INSERT' THEN NULL ELSE to_jsonb(OLD) END,
      'despues', CASE WHEN TG_OP = 'DELETE' THEN NULL ELSE to_jsonb(NEW) END));
  RETURN NULL;
END $$;

DROP TRIGGER IF EXISTS tr_audit_organization_members ON organization_members;
CREATE TRIGGER tr_audit_organization_members
  AFTER INSERT OR UPDATE OR DELETE ON organization_members
  FOR EACH ROW EXECUTE FUNCTION public.audit_row_change();

DROP TRIGGER IF EXISTS tr_audit_organization_billing ON organization_billing;
CREATE TRIGGER tr_audit_organization_billing
  AFTER INSERT OR UPDATE OR DELETE ON organization_billing
  FOR EACH ROW EXECUTE FUNCTION public.audit_row_change();

-- En organizations solo lo del árbol y los modelos (no cada cambio de nombre).
-- Detalle acotado: la fila completa de organizations no hace falta aquí.
CREATE OR REPLACE FUNCTION public.audit_organization_tree()
RETURNS TRIGGER
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO audit_log (organization_id, actor_id, actor_label, action, detail)
  VALUES (NEW.id, auth.uid(), COALESCE(auth.jwt()->>'email', 'sistema'), 'organization_tree_or_models',
    jsonb_build_object(
      'parent_id', jsonb_build_array(OLD.parent_id, NEW.parent_id),
      'kind', jsonb_build_array(OLD.kind, NEW.kind),
      'orchestrator_model', jsonb_build_array(OLD.orchestrator_model, NEW.orchestrator_model),
      'worker_model', jsonb_build_array(OLD.worker_model, NEW.worker_model)));
  RETURN NULL;
END $$;

DROP TRIGGER IF EXISTS tr_audit_organization_tree ON organizations;
CREATE TRIGGER tr_audit_organization_tree
  AFTER UPDATE OF parent_id, kind, orchestrator_model, worker_model ON organizations
  FOR EACH ROW
  WHEN (OLD.parent_id IS DISTINCT FROM NEW.parent_id OR OLD.kind IS DISTINCT FROM NEW.kind
     OR OLD.orchestrator_model IS DISTINCT FROM NEW.orchestrator_model
     OR OLD.worker_model IS DISTINCT FROM NEW.worker_model)
  EXECUTE FUNCTION public.audit_organization_tree();

-- ── 11. Funciones de consumo ──────────────────────────────────────────────

-- Solo para el server: tokens del mes y si todavía cabe otra llamada. El
-- evento la dejó abierta y un cliente con sesión podía leer el consumo de
-- otro (ARQUITECTURA.md, sección 10, «Una fuga chica»); aquí nace cerrada.
CREATE OR REPLACE FUNCTION public.org_tokens_this_month(p_org UUID)
RETURNS BIGINT
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT COALESCE(SUM(input_tokens + output_tokens), 0)::bigint
  FROM token_usage
  WHERE organization_id = p_org AND created_at >= date_trunc('month', NOW())
$$;

CREATE OR REPLACE FUNCTION public.org_budget_status(p_org UUID)
RETURNS TABLE (budget BIGINT, used BIGINT, allowed BOOLEAN)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT b.monthly_token_budget,
         public.org_tokens_this_month(p_org),
         b.monthly_token_budget IS NULL OR public.org_tokens_this_month(p_org) < b.monthly_token_budget
  FROM (SELECT p_org AS id) o
  LEFT JOIN organization_billing b ON b.organization_id = o.id
$$;

-- Para el dashboard: consumo del mes por organización y modelo, de lo que la
-- persona puede ver. Costo y margen solo para la admin de la empresa; el
-- cliente ve su precio final. Sin precio capturado = NULL.
CREATE OR REPLACE FUNCTION public.token_usage_month()
RETURNS TABLE (
  organization_id UUID, model TEXT, calls BIGINT, input_tokens BIGINT, output_tokens BIGINT,
  cost_usd NUMERIC, price_usd NUMERIC, margin_pct NUMERIC)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT a.organization_id, a.model, a.calls, a.te, a.ts,
    CASE WHEN public.is_company_admin_of(a.organization_id) THEN round(a.costo, 6) END,
    round(a.costo * (1 + COALESCE(b.margin_pct, 0) / 100), 6),
    CASE WHEN public.is_company_admin_of(a.organization_id) THEN b.margin_pct END
  FROM (
    SELECT u.organization_id, u.model, count(*)::bigint AS calls,
           SUM(u.input_tokens)::bigint AS te, SUM(u.output_tokens)::bigint AS ts,
           SUM(u.input_tokens * u.input_usd_per_1m / 1e6 + u.output_tokens * u.output_usd_per_1m / 1e6) AS costo
    FROM token_usage u
    WHERE u.created_at >= date_trunc('month', NOW())
      AND u.organization_id IN (SELECT public.visible_organization_ids())
    GROUP BY u.organization_id, u.model
  ) a
  LEFT JOIN organization_billing b ON b.organization_id = a.organization_id
$$;

-- Precios de costo: solo la admin de una empresa.
CREATE OR REPLACE FUNCTION public.ai_model_prices()
RETURNS TABLE (id TEXT, input_usd_per_1m NUMERIC, output_usd_per_1m NUMERIC)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT m.id, m.input_usd_per_1m, m.output_usd_per_1m FROM ai_models m
  WHERE public.is_company_admin_of(public.current_organization_id())
$$;

-- ── 12. RLS ───────────────────────────────────────────────────────────────

ALTER TABLE ai_models            ENABLE ROW LEVEL SECURITY;
ALTER TABLE organization_billing ENABLE ROW LEVEL SECURITY;
ALTER TABLE organization_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE token_usage          ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_notes      ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_log            ENABLE ROW LEVEL SECURITY;

-- organizations: la política de 008 («own org») se queda; esta SUMA las orgs
-- extra y las que cuelgan de donde soy admin. Las políticas se combinan con OR.
DROP POLICY IF EXISTS "Users can read member and administered orgs" ON organizations;
CREATE POLICY "Users can read member and administered orgs" ON organizations
  FOR SELECT TO authenticated
  USING (id IN (SELECT public.visible_organization_ids()));

DROP POLICY IF EXISTS "Users can read ai models" ON ai_models;
CREATE POLICY "Users can read ai models" ON ai_models
  FOR SELECT TO authenticated
  USING (true);

DROP POLICY IF EXISTS "Users can read visible org billing" ON organization_billing;
CREATE POLICY "Users can read visible org billing" ON organization_billing
  FOR SELECT TO authenticated
  USING (organization_id IN (SELECT public.visible_organization_ids()));

DROP POLICY IF EXISTS "Users can read own or administered memberships" ON organization_members;
CREATE POLICY "Users can read own or administered memberships" ON organization_members
  FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_org_admin(organization_id));

DROP POLICY IF EXISTS "Users can read visible org usage" ON token_usage;
CREATE POLICY "Users can read visible org usage" ON token_usage
  FOR SELECT TO authenticated
  USING (organization_id IN (SELECT public.visible_organization_ids()));

-- Lo de la empresa raíz de cualquiera de mis orgs + lo propio de mis orgs (o
-- lo que administro). Nada de otros clientes ni de otras áreas.
DROP POLICY IF EXISTS "Users can read scoped knowledge" ON knowledge_notes;
CREATE POLICY "Users can read scoped knowledge" ON knowledge_notes
  FOR SELECT TO authenticated
  USING (
    (scope = 'company' AND organization_id IN (
       SELECT public.org_root(x) FROM public.current_organization_ids() AS x))
    OR (scope = 'organization' AND organization_id IN (SELECT public.visible_organization_ids()))
  );

DROP POLICY IF EXISTS "Admins can read org audit log" ON audit_log;
CREATE POLICY "Admins can read org audit log" ON audit_log
  FOR SELECT TO authenticated
  USING (organization_id IS NOT NULL AND public.is_org_admin(organization_id));

-- ── 13. Permisos ──────────────────────────────────────────────────────────
-- Igual que 008: ningún JWT público escribe directo. anon no lee nada nuevo.

REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE
  ai_models, organization_billing, organization_members, token_usage, knowledge_notes, audit_log
FROM anon, authenticated;

REVOKE ALL ON TABLE
  ai_models, organization_billing, organization_members, token_usage, knowledge_notes, audit_log
FROM anon;

GRANT SELECT ON TABLE organization_members, knowledge_notes, audit_log TO authenticated;

-- Por columna: ni el costo de los modelos, ni el margen, ni el precio
-- congelado en cada renglón se leen directo. Salen por las funciones de arriba.
REVOKE SELECT ON TABLE ai_models, organization_billing, token_usage FROM authenticated;
GRANT SELECT (id, name, kind, provider, active, created_at) ON ai_models TO authenticated;
GRANT SELECT (organization_id, monthly_token_budget, updated_at) ON organization_billing TO authenticated;
GRANT SELECT (id, organization_id, conversation_id, user_id, source, model_role, provider, model,
              input_tokens, output_tokens, cached_input_tokens, audio_seconds, usage_reported,
              latency_ms, created_at)
  ON token_usage TO authenticated;

-- Funciones: fuera de PUBLIC y de anon explícitamente. En Supabase los
-- privilegios por omisión le dan EXECUTE a anon aunque se revoque de PUBLIC
-- (con la llave pública, current_organization_id() de 008 responde 200; ver
-- docs/hermes-multiplayer/pendientes.md).
DO $$
DECLARE f TEXT;
BEGIN
  FOREACH f IN ARRAY ARRAY[
    'org_ancestors(uuid)', 'org_root(uuid)', 'current_organization_ids()', 'is_org_admin(uuid)',
    'is_company_admin_of(uuid)', 'visible_organization_ids()', 'org_tokens_this_month(uuid)',
    'org_budget_status(uuid)', 'token_usage_month()', 'ai_model_prices()',
    'organizations_check_parent()', 'knowledge_notes_check_scope()', 'audit_row_change()',
    'audit_organization_tree()']
  LOOP
    EXECUTE format('REVOKE ALL ON FUNCTION public.%s FROM PUBLIC, anon, authenticated', f);
  END LOOP;

  -- Lo que usan las políticas y el dashboard.
  FOREACH f IN ARRAY ARRAY[
    'org_ancestors(uuid)', 'org_root(uuid)', 'current_organization_ids()', 'is_org_admin(uuid)',
    'is_company_admin_of(uuid)', 'visible_organization_ids()', 'token_usage_month()', 'ai_model_prices()']
  LOOP
    EXECUTE format('GRANT EXECUTE ON FUNCTION public.%s TO authenticated', f);
  END LOOP;

  -- Solo el server: consumo y tope de cualquier organización.
  FOREACH f IN ARRAY ARRAY['org_tokens_this_month(uuid)', 'org_budget_status(uuid)']
  LOOP
    EXECUTE format('GRANT EXECUTE ON FUNCTION public.%s TO service_role', f);
  END LOOP;
END $$;

NOTIFY pgrst, 'reload schema';

COMMIT;
