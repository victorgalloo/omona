-- Prueba de comportamiento de 012 en Postgres local. Datos 100 % ficticios.
\set ON_ERROR_STOP 1
SET client_min_messages = notice;
INSERT INTO auth.users VALUES
 ('00000000-0000-0000-0000-0000000000a1','admin.empresa@ejemplo.test'),
 ('00000000-0000-0000-0000-0000000000a2','agente.c1@ejemplo.test'),
 ('00000000-0000-0000-0000-0000000000a3','lector.c2@ejemplo.test'),
 ('00000000-0000-0000-0000-0000000000a4','admin.area@ejemplo.test'),
 ('00000000-0000-0000-0000-0000000000a5','agente.multi@ejemplo.test'),
 ('00000000-0000-0000-0000-0000000000a6','admin.otra@ejemplo.test');
INSERT INTO organizations (id,name,slug) VALUES
 ('10000000-0000-0000-0000-0000000000e0','Empresa Ejemplo','empresa-ejemplo'),
 ('10000000-0000-0000-0000-0000000000f0','Otra Empresa','otra-empresa');
INSERT INTO organizations (id,name,slug,parent_id,kind) VALUES
 ('10000000-0000-0000-0000-0000000000aa','Ventas','ventas','10000000-0000-0000-0000-0000000000e0','area'),
 ('10000000-0000-0000-0000-0000000000c1','Cliente Uno','cliente-uno','10000000-0000-0000-0000-0000000000e0','cliente'),
 ('10000000-0000-0000-0000-0000000000c2','Cliente Dos','cliente-dos','10000000-0000-0000-0000-0000000000e0','cliente');
INSERT INTO profiles (id,organization_id,role) VALUES
 ('00000000-0000-0000-0000-0000000000a1','10000000-0000-0000-0000-0000000000e0','admin'),
 ('00000000-0000-0000-0000-0000000000a2','10000000-0000-0000-0000-0000000000c1','agent'),
 ('00000000-0000-0000-0000-0000000000a3','10000000-0000-0000-0000-0000000000c2','viewer'),
 ('00000000-0000-0000-0000-0000000000a4','10000000-0000-0000-0000-0000000000aa','admin'),
 ('00000000-0000-0000-0000-0000000000a5','10000000-0000-0000-0000-0000000000c1','agent'),
 ('00000000-0000-0000-0000-0000000000a6','10000000-0000-0000-0000-0000000000f0','admin');
INSERT INTO organization_members VALUES ('00000000-0000-0000-0000-0000000000a5','10000000-0000-0000-0000-0000000000c2','agent',true);
INSERT INTO ai_models (id,name,kind,input_usd_per_1m,output_usd_per_1m) VALUES ('modelo-a','Modelo A','frontier',1,2),('modelo-b','Modelo B','open',NULL,NULL);
INSERT INTO organization_billing VALUES ('10000000-0000-0000-0000-0000000000c1',100,40);
INSERT INTO knowledge_notes (organization_id,scope,title,body) VALUES
 ('10000000-0000-0000-0000-0000000000e0','company','N empresa','x'),
 ('10000000-0000-0000-0000-0000000000aa','organization','N ventas','x'),
 ('10000000-0000-0000-0000-0000000000c1','organization','N c1','x'),
 ('10000000-0000-0000-0000-0000000000c2','organization','N c2','x'),
 ('10000000-0000-0000-0000-0000000000f0','company','N otra','x');
INSERT INTO token_usage (organization_id,source,provider,model,input_tokens,output_tokens,input_usd_per_1m,output_usd_per_1m) VALUES
 ('10000000-0000-0000-0000-0000000000c1','whatsapp_agent','bedrock','modelo-a',100,50,1,2),
 ('10000000-0000-0000-0000-0000000000c2','whatsapp_agent','bedrock','modelo-a',10,5,1,2),
 ('10000000-0000-0000-0000-0000000000f0','whatsapp_agent','bedrock','modelo-a',7,7,1,2);
INSERT INTO conversations (organization_id,phone_number) VALUES ('10000000-0000-0000-0000-0000000000c2','+520000000000');

CREATE TABLE resultados (n serial, prueba text, ok boolean, visto text);
GRANT ALL ON resultados TO authenticated, anon, service_role; GRANT ALL ON SEQUENCE resultados_n_seq TO authenticated, anon, service_role;

CREATE FUNCTION pg_temp.ver(p text, ok boolean, visto text) RETURNS void LANGUAGE sql AS $$ INSERT INTO resultados (prueba, ok, visto) VALUES (p, ok, visto) $$;

-- Cada bloque entra como una persona (rol authenticated + su id en el JWT).
DO $$ DECLARE v text; n int; BEGIN
  PERFORM set_config('request.jwt.claim.sub','00000000-0000-0000-0000-0000000000a2',true); SET LOCAL ROLE authenticated;
  SELECT string_agg(title, ',' ORDER BY title) INTO v FROM knowledge_notes;
  INSERT INTO resultados (prueba,ok,visto) VALUES ('agente C1 ve notas de empresa + C1', v = 'N c1,N empresa', v);
  SELECT count(*) INTO n FROM token_usage WHERE organization_id <> '10000000-0000-0000-0000-0000000000c1';
  INSERT INTO resultados (prueba,ok,visto) VALUES ('agente C1 no ve consumo de otros', n = 0, n::text);
  SELECT count(*) INTO n FROM organizations;
  INSERT INTO resultados (prueba,ok,visto) VALUES ('agente C1 ve solo su org', n = 1, n::text);
  SELECT count(*) INTO n FROM conversations;
  INSERT INTO resultados (prueba,ok,visto) VALUES ('políticas de 008 intactas: C1 no ve conversaciones de C2', n = 0, n::text);
  SELECT string_agg(coalesce(cost_usd::text,'null')||'/'||coalesce(price_usd::text,'null')||'/'||coalesce(margin_pct::text,'null'), ',') INTO v FROM token_usage_month();
  INSERT INTO resultados (prueba,ok,visto) VALUES ('cliente ve precio final, no costo ni margen', v = 'null/0.000280/null', v);
  BEGIN PERFORM input_usd_per_1m FROM token_usage LIMIT 1;
    INSERT INTO resultados (prueba,ok,visto) VALUES ('cliente no lee precio congelado', false, 'leyó');
  EXCEPTION WHEN insufficient_privilege THEN INSERT INTO resultados (prueba,ok,visto) VALUES ('cliente no lee precio congelado', true, 'permission denied'); END;
  BEGIN PERFORM margin_pct FROM organization_billing LIMIT 1;
    INSERT INTO resultados (prueba,ok,visto) VALUES ('cliente no lee margen', false, 'leyó');
  EXCEPTION WHEN insufficient_privilege THEN INSERT INTO resultados (prueba,ok,visto) VALUES ('cliente no lee margen', true, 'permission denied'); END;
  BEGIN INSERT INTO token_usage (organization_id,source,provider,model) VALUES ('10000000-0000-0000-0000-0000000000c2','demo','x','falso');
    INSERT INTO resultados (prueba,ok,visto) VALUES ('cliente no carga consumo falso', false, 'insertó');
  EXCEPTION WHEN insufficient_privilege THEN INSERT INTO resultados (prueba,ok,visto) VALUES ('cliente no carga consumo falso', true, 'permission denied'); END;
  BEGIN PERFORM org_tokens_this_month('10000000-0000-0000-0000-0000000000c2');
    INSERT INTO resultados (prueba,ok,visto) VALUES ('cliente no pide consumo de otra org', false, 'contestó');
  EXCEPTION WHEN insufficient_privilege THEN INSERT INTO resultados (prueba,ok,visto) VALUES ('cliente no pide consumo de otra org', true, 'permission denied'); END;
  SELECT count(*) INTO n FROM audit_log;
  INSERT INTO resultados (prueba,ok,visto) VALUES ('agente no lee bitácora', n = 0, n::text);
  RESET ROLE;
END $$;

DO $$ DECLARE v text; n int; BEGIN
  PERFORM set_config('request.jwt.claim.sub','00000000-0000-0000-0000-0000000000a1',true); SET LOCAL ROLE authenticated;
  SELECT string_agg(name, ',' ORDER BY name) INTO v FROM organizations;
  INSERT INTO resultados (prueba,ok,visto) VALUES ('admin empresa ve su árbol y no la otra empresa', v = 'Cliente Dos,Cliente Uno,Empresa Ejemplo,Ventas', v);
  SELECT count(*) INTO n FROM knowledge_notes;
  INSERT INTO resultados (prueba,ok,visto) VALUES ('admin empresa ve 4 notas de su árbol', n = 4, n::text);
  SELECT string_agg(coalesce(cost_usd::text,'null')||'/'||coalesce(margin_pct::text,'null'), ',' ORDER BY organization_id) INTO v FROM token_usage_month();
  INSERT INTO resultados (prueba,ok,visto) VALUES ('admin empresa ve costo y margen', v = '0.000200/40,0.000020/null', v);
  SELECT count(*) INTO n FROM ai_model_prices();
  INSERT INTO resultados (prueba,ok,visto) VALUES ('admin empresa lee precios de costo', n = 2, n::text);
  RESET ROLE;
END $$;

DO $$ DECLARE v text; n int; BEGIN
  PERFORM set_config('request.jwt.claim.sub','00000000-0000-0000-0000-0000000000a4',true); SET LOCAL ROLE authenticated;
  SELECT string_agg(name, ',' ORDER BY name) INTO v FROM organizations;
  INSERT INTO resultados (prueba,ok,visto) VALUES ('admin de área ve solo su área', v = 'Ventas', v);
  SELECT string_agg(title, ',' ORDER BY title) INTO v FROM knowledge_notes;
  INSERT INTO resultados (prueba,ok,visto) VALUES ('admin de área: notas de empresa + área', v = 'N empresa,N ventas', v);
  SELECT count(*) INTO n FROM ai_model_prices();
  INSERT INTO resultados (prueba,ok,visto) VALUES ('admin de área NO lee precios de costo', n = 0, n::text);
  RESET ROLE;
END $$;

DO $$ DECLARE v text; BEGIN
  PERFORM set_config('request.jwt.claim.sub','00000000-0000-0000-0000-0000000000a5',true); SET LOCAL ROLE authenticated;
  SELECT string_agg(title, ',' ORDER BY title) INTO v FROM knowledge_notes;
  INSERT INTO resultados (prueba,ok,visto) VALUES ('agente con 2 clientes ve notas de los 2', v = 'N c1,N c2,N empresa', v);
  RESET ROLE;
END $$;

DO $$ DECLARE n int; BEGIN
  PERFORM set_config('request.jwt.claim.sub','00000000-0000-0000-0000-0000000000a6',true); SET LOCAL ROLE authenticated;
  SELECT count(*) INTO n FROM knowledge_notes WHERE organization_id <> '10000000-0000-0000-0000-0000000000f0';
  INSERT INTO resultados (prueba,ok,visto) VALUES ('otra empresa no ve nada de la primera', n = 0, n::text);
  RESET ROLE;
END $$;

DO $$ DECLARE n int; BEGIN
  PERFORM set_config('request.jwt.claim.sub','',true); SET LOCAL ROLE anon;
  BEGIN SELECT count(*) INTO n FROM knowledge_notes;
    INSERT INTO resultados (prueba,ok,visto) VALUES ('anon no lee conocimiento', false, n::text);
  EXCEPTION WHEN insufficient_privilege THEN INSERT INTO resultados (prueba,ok,visto) VALUES ('anon no lee conocimiento', true, 'permission denied'); END;
  BEGIN PERFORM is_org_admin('10000000-0000-0000-0000-0000000000e0');
    INSERT INTO resultados (prueba,ok,visto) VALUES ('anon no ejecuta funciones nuevas', false, 'ejecutó');
  EXCEPTION WHEN insufficient_privilege THEN INSERT INTO resultados (prueba,ok,visto) VALUES ('anon no ejecuta funciones nuevas', true, 'permission denied'); END;
  BEGIN PERFORM current_organization_id();
    INSERT INTO resultados (prueba,ok,visto) VALUES ('(dato) anon SÍ ejecuta current_organization_id() de 008 con privilegios de Supabase', true, 'ejecutó, devuelve null');
  EXCEPTION WHEN insufficient_privilege THEN INSERT INTO resultados (prueba,ok,visto) VALUES ('(dato) anon ejecuta current_organization_id() de 008', true, 'permission denied'); END;
  RESET ROLE;
END $$;

DO $$ DECLARE r record; BEGIN
  SET LOCAL ROLE service_role;
  SELECT * INTO r FROM org_budget_status('10000000-0000-0000-0000-0000000000c1');
  INSERT INTO resultados (prueba,ok,visto) VALUES ('server: C1 pasó su tope (150 de 100)', r.budget = 100 AND r.used = 150 AND NOT r.allowed, r::text);
  SELECT * INTO r FROM org_budget_status('10000000-0000-0000-0000-0000000000c2');
  INSERT INTO resultados (prueba,ok,visto) VALUES ('server: C2 sin tope = permitido', r.budget IS NULL AND r.allowed, r::text);
  RESET ROLE;
END $$;

-- Reglas de la base (como postgres).
DO $$ BEGIN
  INSERT INTO organizations (id,name,slug,parent_id,kind) VALUES ('10000000-0000-0000-0000-0000000000d1','Hija C1','hija-c1','10000000-0000-0000-0000-0000000000c1','cliente');
  BEGIN UPDATE organizations SET parent_id = '10000000-0000-0000-0000-0000000000d1' WHERE id = '10000000-0000-0000-0000-0000000000c1';
    INSERT INTO resultados (prueba,ok,visto) VALUES ('árbol sin ciclos', false, 'aceptó ciclo');
  EXCEPTION WHEN raise_exception THEN INSERT INTO resultados (prueba,ok,visto) VALUES ('árbol sin ciclos', true, SQLERRM); END;
  BEGIN UPDATE organizations SET kind = 'empresa' WHERE id = '10000000-0000-0000-0000-0000000000c1';
    INSERT INTO resultados (prueba,ok,visto) VALUES ('empresa no puede tener padre', false, 'aceptó');
  EXCEPTION WHEN check_violation THEN INSERT INTO resultados (prueba,ok,visto) VALUES ('empresa no puede tener padre', true, 'check_violation'); END;
  BEGIN INSERT INTO knowledge_notes (organization_id,scope,title,body) VALUES ('10000000-0000-0000-0000-0000000000c1','company','mal','x');
    INSERT INTO resultados (prueba,ok,visto) VALUES ('nota de empresa solo en la raíz', false, 'aceptó');
  EXCEPTION WHEN raise_exception THEN INSERT INTO resultados (prueba,ok,visto) VALUES ('nota de empresa solo en la raíz', true, SQLERRM); END;
  UPDATE organization_billing SET margin_pct = 45 WHERE organization_id = '10000000-0000-0000-0000-0000000000c1';
  INSERT INTO resultados (prueba,ok,visto) SELECT 'cambio de margen deja renglón en bitácora', count(*) = 1, count(*)::text FROM audit_log WHERE action = 'organization_billing_update';
  UPDATE organizations SET worker_model = 'modelo-b' WHERE id = '10000000-0000-0000-0000-0000000000c1';
  INSERT INTO resultados (prueba,ok,visto) SELECT 'cambio de modelo deja renglón en bitácora', count(*) = 1, count(*)::text FROM audit_log WHERE action = 'organization_tree_or_models';
  DELETE FROM organizations WHERE id = '10000000-0000-0000-0000-0000000000d1';
  DELETE FROM profiles WHERE organization_id = '10000000-0000-0000-0000-0000000000c2';  -- 001 no borra perfiles en cascada
  DELETE FROM organizations WHERE id = '10000000-0000-0000-0000-0000000000c2';
  INSERT INTO resultados (prueba,ok,visto) SELECT 'borrar un cliente con membresías no truena por la bitácora', NOT EXISTS (SELECT 1 FROM organizations WHERE id = '10000000-0000-0000-0000-0000000000c2'), 'borrado';
  BEGIN DELETE FROM organizations WHERE id = '10000000-0000-0000-0000-0000000000e0';
    INSERT INTO resultados (prueba,ok,visto) VALUES ('(dato) borrar una empresa con hijos', false, 'la borró');
  EXCEPTION WHEN foreign_key_violation THEN INSERT INTO resultados (prueba,ok,visto) VALUES ('(dato) borrar una empresa con hijos se frena (RESTRICT)', true, 'foreign_key_violation'); END;
END $$;

SELECT n, CASE WHEN ok THEN 'PASA' ELSE 'FALLA' END AS r, prueba, visto FROM resultados ORDER BY n;
SELECT count(*) FILTER (WHERE ok) AS pasan, count(*) AS total FROM resultados;
