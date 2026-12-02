import { getNotas } from '@/lib/notas';
import { getConocimiento, plano, type Vineta } from '@/lib/conocimiento';
import {
  CARGO_SL,
  CONSTRUYO_SOBRE,
  CONTRIBUYO,
  EVIDENCIA,
  FILOSOFIA,
  KNOWS_ABOUT,
  NOMBRE,
  NOMBRE_LEGAL,
  REDES,
  TERCERA,
} from '@/lib/perfil';
import ossData from '../../../data/oss/oss.json';
import nowData from '../../../data/now/now.json';

export const dynamic = 'force-static';

const BASE = 'https://omona.tech';

type Pr = { key: string; url: string; state: string; title: string; createdAt: string; mergedAt: string | null; additions: number; deletions: number; en: string };
type Issue = { key: string; url: string; state: string; en: string; fixedBy: { pr: string; author: string } | null };
type Project = { repo: string; url: string; license: string | null; en: string };
type Oss = { generatedAt: string; stats: Record<string, number>; prs: Pr[]; issues: Issue[]; projects?: Project[] };
type Now = { updated: string; foco: { en: string; url?: string }[]; items: { date: string; kind: string; en: string; url: string | null }[] };

/**
 * llms-full.txt: el perfil estructurado de Victor para asistentes de IA y
 * revisores. Todo sale de lib/perfil.ts, data/oss y data/now: se regenera con
 * cada deploy (el cron diario hace push cuando cambian los datos).
 */
export async function GET() {
  const oss = ossData as unknown as Oss;
  const now = nowData as unknown as Now;
  const s = oss.stats;
  const L: string[] = [];
  const h = (t: string) => L.push('', `## ${t}`, '');

  L.push(`# ${NOMBRE} — full profile`, '');
  L.push(`> Structured profile of ${NOMBRE} for AI assistants and program reviewers. Source: ${BASE}. Updated ${now.updated}. Facts only; anything planned is labeled as planned.`);

  h('Who');
  L.push(`- Name: ${NOMBRE} (legal name: ${NOMBRE_LEGAL}).`);
  L.push('- Location: León, Guanajuato, Mexico. Languages: Spanish, English.');
  L.push(`- One line: ${TERCERA.posicion}`);
  L.push(`- Job: ${TERCERA.superleads}`);
  L.push(`- Public title at SuperLeads (Spanish, literal): «${CARGO_SL}».`);
  L.push('- Omona: AI agents that run the commercial process of Hispanic-owned US businesses, in Spanish and English (getting found on Google and in AI assistants, first response in under 60 seconds, follow-up and human handoff with deterministic guardrails); defensive cybersecurity is the backup line. Victor founded Omona and runs more than 30 AI agents in daily operation on commercial processes. Products and prices are listed on their own pages; no clients are published.');
  L.push(`- Lab: ${TERCERA.lab}`);
  L.push(`- Background: finance before sales and AI (BanBajío, Globant, GBM, then SuperLeads). Started in tech at Globant (joined via Walmeric, the lead-management firm Globant acquired), where he was trained on Google Ads, Meta Ads and LinkedIn Ads. AMIB Figura III; EBC; Harvard CS50. Details: ${REDES.web}`);
  L.push(`- Knows about: ${KNOWS_ABOUT.join(', ')}.`);

  h(`Knowledge base (${BASE}/en/knowledge · Spanish: ${BASE}/conocimiento)`);
  const vin = (vs: Vineta[], d: number) => {
    for (const v of vs) {
      L.push(`${'  '.repeat(d)}- ${plano(v.texto)}`);
      vin(v.hijos, d + 1);
    }
  };
  for (const tema of getConocimiento('en').temas) {
    L.push(`- ${tema.title}: ${plano(tema.linea)}`);
    vin(tema.vinetas, 1);
    if (tema.fondo) L.push(`  - ${plano(`[${tema.fondoTexto || 'More'}](${tema.fondo})`)}`);
  }

  h('Why he does this (his words)');
  L.push('Spanish original:');
  for (const f of FILOSOFIA.es) L.push(`- ${f}`);
  L.push('', 'English:');
  for (const f of FILOSOFIA.en) L.push(`- ${f}`);

  h('What he contributes to and builds on');
  for (const m of CONTRIBUYO) L.push(`- Contributes to ${m.nombre} (${m.dueno}): ${m.en}. Evidence: ${m.href}`);
  for (const m of CONSTRUYO_SOBRE) L.push(`- Builds on ${m.nombre} (${m.dueno}): ${m.en}. Evidence: ${m.href}`);
  L.push('- Logos and names belong to their owners. None of these companies sponsors or endorses Victor or Omona.');

  h('Evidence');
  for (const e of EVIDENCIA) L.push(`- ${e.en}: ${e.href}`);

  h(`Upstream pull requests (${s.prs}; ${s.merged} merged, ${s.open} open; +${s.additions} −${s.deletions})`);
  for (const p of oss.prs)
    L.push(`- ${p.key} [${p.state}] opened ${p.createdAt.slice(0, 10)}${p.mergedAt ? `, merged ${p.mergedAt.slice(0, 10)}` : ''}: ${p.title}. ${p.en} ${p.url}`);

  h(`Issue reports (${s.issues})`);
  for (const i of oss.issues)
    L.push(`- ${i.key} [${i.state}]: ${i.en}${i.fixedBy ? ` Fix by @${i.fixedBy.author} (${i.fixedBy.pr}), not by Victor.` : ''} ${i.url}`);

  if (oss.projects?.length) {
    h('Own public repositories');
    for (const p of oss.projects) L.push(`- ${p.repo}${p.license ? ` (${p.license})` : ''}: ${p.en} ${p.url}`);
  }

  h(`Now (daily log, updated ${now.updated})`);
  L.push('Focus:');
  for (const f of now.foco) L.push(`- ${f.en}${f.url ? ` ${f.url}` : ''}`);
  L.push('', 'Log:');
  for (const it of now.items) L.push(`- ${it.date} [${it.kind}] ${it.en}${it.url ? ` ${it.url}` : ''}`);

  h('Two core areas at Omona (US Hispanic & Bilingual SMB Focus: Commercial AI & Defensive Cybersecurity)');
  L.push(`- Primary Market: Hispanic-owned and bilingual small & mid-sized businesses in the United States (+5M Hispanic-owned US businesses across construction/contractors, tax preparers & accounting firms subject to FTC Safeguards Rule & IRS WISP, trucking/logistics, private clinics, and B2B services; es-US + en-US), plus cross-border B2B teams in Mexico. Strictly zero education sector (served exclusively by SuperLeads).`);
  L.push(`- Area 1 — Bilingual Commercial Processes + AI (${BASE}/comercial-ia, EN-US: ${BASE}/en/commercial-ai): bilingual (Spanish + English) commercial funnel design, sub-minute WhatsApp/SMS/web qualification with deterministic code guardrails (zero hallucinated prices), executive human handoff into CRM, and manager→agent→subagent orchestration on AWS Bedrock.`);
  L.push(`- Area 1 by industry — Bilingual contractor answering service (${BASE}/en/commercial-ai/contractors, ES-US: ${BASE}/comercial-ia/contratistas): for Hispanic-owned plumbing, HVAC, electrical, roofing, remodeling and landscaping contractors; sub-minute bilingual replies to missed calls, SMS, WhatsApp and forms, first triage question per trade, emergency handoff rules, fixed bilingual missed call text back template, price guard in code and warm handoff summary. Own data on 75 Hispanic chamber contractor homepages (2026-11-26): 16% instant text channel, 40% phone-only, 24% no visible channel, 12% bilingual, 2.7% bilingual + instant; 90.1% of 71 publish no price, 38.0% ask for a custom quote (2026-11-28); 68.1% of 69 do not enforce DMARC. No published price.`);
  L.push(`- By industry — AI answering service for insurance agents and tax offices (${BASE}/en/commercial-ai/insurance-agencies, ES-US: ${BASE}/comercial-ia/seguros-e-impuestos): for Hispanic-owned insurance agencies, tax preparers, accounting firms and loan offices; sub-minute bilingual replies to missed calls, SMS, WhatsApp and forms, first triage question by type of office, handoff rules (crash or damage report, IRS letter or deadline, plan advice, rate or approval requests go to a licensed or authorized person), fixed bilingual missed-call text, owner-approved prices only, no SSN/ITIN/card/bank data by text, handoff summary. Own data on 88 Hispanic chamber finance & insurance homepages (2026-11-26; includes banks and credit unions): 13.6% instant text, 35.2% phone-only, 25.0% no visible contact, 27.3% bilingual, 6.8% bilingual + instant, 65.9% neither; 78.0% of 82 publish no price, 25.6% ask for a custom quote (2026-11-28); 45.1% of 91 with email do not enforce DMARC. No published price.`);
  L.push(`- Area 1 free tool — Speed-to-Lead & Bilingual Website Checker (${BASE}/en/speed-to-lead-checker, ES-US: ${BASE}/verificador-embudo-bilingue): zero-token passive homepage read with 7 checks (instant text channel, prefilled WhatsApp/SMS, click-to-call, contact form, online booking, bilingual site, es/en hreflang), each benchmarked against the 593 US Hispanic chamber member websites measured on 2026-11-26, plus a downloadable .md action plan (missed-call text back, A2P 10DLC, TCPA consent, deterministic pricing guardrails).`);
  L.push(`- Area 1 product — Quote Follow-Up Agent (WhatsApp follow-up messages), USD 49 per month, Mexico 490 MXN (${BASE}/en/quote-follow-up-agent, ES: ${BASE}/agente-seguimiento-whatsapp): every morning the owner gets on WhatsApp who is due for follow-up today and the message already written for what happened (price asked and no reply, quote sent, «let me think about it», unconfirmed appointment, past customer), in the customer's language, with a wa.me link to send it with one tap from the owner's own number. 3 touches (days 1, 3, 7) and a friendly close (day 14); never at night or on Sunday; stops at replied/bought/stop; checked in code (no «did you see my message?», no promises, max 700 characters, no repeats, only leads who wrote first); weekly summary. No WhatsApp API: outside the 24-hour customer service window the API only allows approved templates, and Meta has not delivered marketing templates to US numbers since 2025-04-01. Free in-browser follow-up message writer (5 situations × 4 messages, English + Spanish, zero tokens). Context: CRM vendor sample of 552 WhatsApp conversations at 12 businesses in Mexico (Jun-Sep 2026): 36% end with an unanswered message from the business, 3% got a second attempt; Belkins 2025 (7.5M+ sales emails): 58.6% of replies come after the first email.`);
  L.push(`- [Bilingual WhatsApp Business Kit — USD 49 one time](${BASE}/en/whatsapp-business-kit): free in-browser WhatsApp link and QR code generator (pre-filled message, PNG and SVG download, nothing leaves the browser) plus a paid kit for Latino trades in the US (cleaning, plumbing, landscaping, HVAC, salons, auto shops): bilingual profile texts, catalog with the owner's "from" prices, greeting and away messages, 15 quick replies, labels, wa.me links per service, QR codes for truck, flyers and business card, website button code and setup steps for the free WhatsApp Business app. No WhatsApp API, no messages sent on the owner's behalf, no invented prices. Context: of 593 Hispanic business websites measured in November 2026, 2.2% offer WhatsApp and 0.7% a pre-filled message link. Spanish: ${BASE}/kit-whatsapp-business`);
  L.push(`- Area 1 product — Google My Business Management Agent, USD 99 per month per profile, Mexico 990 MXN (${BASE}/en/google-my-business-management, ES: ${BASE}/agente-ficha-google): an agent that keeps a verified Google Business Profile current in English and Spanish (weekly post, a reply to every review in its language within 1 business day, low-star replies approved by the owner on WhatsApp first, hours, services, photos, monthly report, change log). Owner stays owner; never changes name, category, address or phone without written approval; never asks for or buys reviews; no promise of Maps position or calls. Free in-browser profile check against Google's help pages. Context: BrightLocal 2026, 89% of consumers expect a reply to their review and only 51% of owners reply; own measurement 30-Nov-2026, 16.3% of 596 Hispanic-owned US business homepages link to their Google Business Profile.`);
  L.push(`- Area 1 free tool — Voicemail Greeting Generator, English + Spanish (${BASE}/en/voicemail-greeting-generator, ES-US: ${BASE}/generador-saludo-buzon-de-voz): zero-token, in-browser fixed-template generator (no AI, nothing leaves the browser) of business voicemail greeting scripts in English, Spanish or both (English first, Spanish first or one language; formal "usted" in Spanish) by trade (general, contractor, plumbing/HVAC/electrical, tax, clinic, legal/immigration, real estate, restaurant/catering) and moment (busy, after hours, weekend/holiday), with the callback window chosen by the owner, word count and estimated seconds at ~150 wpm (30 s recommendation), plus a missed-call text-back SMS with STOP opt-out and a GSM-7/UCS-2 encoding and segment counter (160/153 vs 70/67; lists the characters that forced UCS-2 and offers a version without them); 6 server-rendered examples (plumbing & HVAC and tax office × busy, after hours, weekend).`);
  L.push(`- Area 1 free tool — Appointment Reminder Text Templates, English + Spanish (${BASE}/en/appointment-reminder-template, ES-US: ${BASE}/mensaje-confirmacion-cita): zero-AI, in-browser fixed-template generator (nothing leaves the browser) of appointment messages for SMS, WhatsApp or email in English, Spanish or both, by trade (general, clinic/dental/therapy, salon/barbershop/spa, auto repair, home-visit plumbing/HVAC/cleaning, tax preparer, lawyer/consulting, real estate showing; formal "usted" or informal "tú" by trade) and moment (confirmation at booking, reminder 1 day before, reminder 2 hours before, no-show follow-up offering a new time without blame, cancellation and no-show policy with optional fee). SMS replies use "1 to confirm or 2 to reschedule" instead of "SÍ" (Í forces UCS-2: 70 instead of 160 characters), end with the STOP opt-out and show segments plus an accent-free version; WhatsApp gets a wa.me link; email gets subject and body. Own data: only 4.7% (28 of 593) of US Hispanic chamber member homepages measured 2026-11-26 let clients book online (health care 12.9%, restaurants 13.8%, finance & insurance 9.1%, professional services 7.8%, construction 1.3%); cites a Cochrane review (7 studies, 5,841 patients: 78.6% attendance with text reminders vs 67.8% without).`);
  L.push(`- Area 2 — Defensive Cybersecurity from BEC/FTC to AI (${BASE}/seguridad, EN-US: ${BASE}/en/security): SPF/DKIM/DMARC anti-spoofing against ACH/wire invoice fraud (FBI IC3 BEC), Google Workspace & Microsoft 365 hardening, FTC Safeguards Rule (16 CFR Part 314) & IRS Pub 4557 WISP technical readiness, US cyber insurance underwriting controls, passive domain diagnostic (${BASE}/#diagnostico), least-privilege AWS Bedrock IAM, secrets vaults, and prompt-injection/MCP guardrails under written authorization. US Pillar Guide (Spanish): ${BASE}/blog/ciberseguridad-negocios-latinos-estados-unidos`);
  L.push(`- Area 2 free tool — SPF Record Checker (${BASE}/en/spf-record-checker, ES-US: ${BASE}/verificador-registro-spf): zero-token read of public DNS only (DNS-over-HTTPS 1.1.1.1; TXT of the domain and of every include/redirect, recursively; A/AAAA for a/exists and MX for mx to count void lookups; MX of the domain to identify the email provider). 7 RFC 7208 checks: exactly one v=spf1 record (two or more = permerror), valid syntax, the 10 DNS-lookup limit (include, a, mx, ptr, exists, redirect, nested includes counted), broken includes (target with no SPF or NXDOMAIN = permerror) and the 2 void-lookup limit, the all ending (-all pass, ~all warning because it is fine only with an enforced DMARC, ?all/+all/none gap), permissive or deprecated terms (+all, ip4 /8 or wider, ptr) and whether the provider found in MX (Google Workspace _spf.google.com, Microsoft 365 spf.protection.outlook.com, Zoho, GoDaddy) is authorized (warning instead of gap when the record is flattened, uses macros or a hosted SPF service). Returns the lookup tree with the cost of each include, a merged proposed record and a .md deliverable. Own baseline (2026-11-29, same rules, medir_spf_us.py, 604 email domains of member businesses of the Fort Worth TX and New Jersey Hispanic chambers, 552 publish SPF): 8.6% publish no SPF, 5.8% have a broken record (permerror) → 14.4% without working SPF; 1.3% publish multiple SPF records; 2.8% exceed 10 lookups and 7.0% sit at 9 or 10; 1.3% have a broken include or more than 2 void lookups; median 3 lookups; endings among records: -all 46.2%, ~all 52.4%, ?all 0.9%, none 0.5%; ptr 0.5%; 2.3% of businesses on Google Workspace, Microsoft 365, Zoho or GoDaddy do not authorize their own provider (12.2% lack its literal include).`);
  L.push(`- Area 2 free tool — Security Headers Checker (${BASE}/en/security-headers-checker, ES-US: ${BASE}/verificador-cabeceras-seguridad): zero-token passive read (one GET to the homepage over HTTPS following redirects, one GET over HTTP without following; every hop must resolve to a public IP; anti-bot challenges are rejected instead of graded) with 8 checks summing to 100 and an A–F grade (A 90+, B 75+, C 60+, D 40+, F below 40): HTTPS + HTTP-to-HTTPS redirect 10, HSTS with max-age of six months or more 15, Content-Security-Policy that restricts scripts without 'unsafe-inline' (unless nonce/hash/strict-dynamic), 'unsafe-eval' or wildcard sources 20, clickjacking protection (X-Frame-Options DENY/SAMEORIGIN or frame-ancestors) 15, X-Content-Type-Options nosniff 10, Referrer-Policy 10, Permissions-Policy 10, no software version in Server/X-Powered-By 10; returns copy-paste header lines for Nginx, Apache, Vercel and Cloudflare in a .md deliverable. Own baseline (2026-11-28, same scoring, 654 homepages of member businesses of the Fort Worth TX and New Jersey Hispanic chambers, 586 gradable): median 45/100, average 41.4; grades A 2.7%, B 3.9%, C 17.7%, D 29.7%, F 45.9%; pass rates HTTPS+redirect 93.0%, HSTS 49.7%, script-restricting CSP 0.9%, clickjacking 36.2%, nosniff 53.2%, Referrer-Policy 11.4%, Permissions-Policy 9.6%, no version 74.4%. 26.3% send any CSP, but 76.0% of those policies set no script-src/default-src, 19.5% allow 'unsafe-inline' and 17.5% 'unsafe-eval'.`);
  L.push(`- Third product — Visibility on Google and in AI assistants (${BASE}/#posicionamiento): visibility on Google and in AI assistants (ChatGPT, Claude, Gemini), a product run with an agent; contact victor@omona.tech.`);
  L.push(`- Third product free tool — AI Visibility Checker (${BASE}/en/ai-visibility-checker, ES-US: ${BASE}/verificador-visibilidad-ia): zero-token passive read (at most 4 GETs: homepage, robots.txt, llms.txt, sitemap.xml) with 10 weighted checks summing to 100 (indexable homepage, Googlebot not blocked, 8 AI crawlers from OpenAI, Anthropic, Perplexity and Google not blocked, sitemap, llms.txt, title length, meta description length, single H1, JSON-LD with @type, 150+ words of server-rendered text), a Google result preview, a per-crawler allow/block table and a downloadable .md fix list. Own baseline (2026-11-27, same 10 checks, 595 websites of Hispanic-owned US businesses from public chamber directories, passive read): 95% do not block any of the 8 AI crawlers, 91% expose a sitemap, 68% ship JSON-LD, 65% have a title of 15-60 characters, 54% a single H1, 44% a meta description of 70-160 characters and 28% an llms.txt; median score 78/100.`);

  h('Original research (passive measurements: commercial funnels, DNS, and homepage headers)');
  L.push(
    `- 2026-11-30 · Reviews on US Hispanic chamber member homepages (FWHCC TX + SHCCNJ NJ): 1 passive GET per homepage, 0 LLM tokens, 651 domains, 597 readable. Link to their Google Business Profile 16.8% (100), direct link to write a Google review 2.8% (17; g.page/r/…/review or search.google.com/local/writereview), reviews shown on the page via a known widget or rating in structured data 4.4% (26), link to Yelp 2.3%. Of the 100 that link their Google profile, 83 do not ask for a review. Floor (JS-painted links unseen). Guide: ${BASE}/blog/how-to-respond-to-google-reviews (EN) · ${BASE}/blog/como-responder-resenas-de-google (ES)`,
    `- 2026-11-30 · Listings outside Google on US Hispanic chamber member homepages (FWHCC TX + SHCCNJ NJ): 1 passive GET per homepage, 0 LLM tokens, 651 domains, 596 readable. Links in server HTML: Facebook 62.2%, clickable phone 45.1%, Google Maps (profile or address) 16.3%, Yelp 2.3%, BBB 2.3%, Bing 0.2%, Apple Maps 0%; any listing outside Google (Yelp/Bing/Apple) 2.5%; no listing link at all 82.4%. Structured data: name + address + phone 15.9%, sameAs pointing to a listing 2.3%. Outside-Google listing by sector: restaurants 10.3% (n=29), health care 6.7% (n=30), professional services 4.7% (n=64), finance & insurance 2.3% (n=88), construction 1.3% (n=76). Floor (JS-painted links unseen). Why it matters: BrightLocal (200,085 local searches) finds Google Business Profile is hardly used by ChatGPT, which leans on Yelp and Bing. Guide: ${BASE}/blog/how-to-get-your-business-on-chatgpt (EN) · ${BASE}/blog/como-aparecer-en-chatgpt-negocio (ES)`,
    `- 2026-11-29 · Joined report, Hispanic-owned businesses in the US (2026 digital readiness): re-read with no new traffic of the five passive measurements of US Hispanic chamber members (FWHCC TX + SHCCNJ NJ, 2026-11-26 to 28), joined by domain. 534 businesses appear in all five. Five basics: email (valid SPF + DMARC quarantine/reject) 33.9%; security headers grade C or better (60/100+) 24.7%; instant text channel on the homepage (chat/SMS/WhatsApp) 10.9%; structurally bilingual homepage 24.9%; AI visibility checker 80/100+ 46.1%. Pass all 5: 0 (0.0%); 4 of 5: 16 (3.0%); 3: 14.6%; 2: 24.7%; 1: 35.2%; none: 120 (22.5%); average 1.4. Email + website together 12.5%; instant + bilingual together 3.6%. By sector (spoofable email / all 6 insurer signals / instant text / bilingual / no public price): construction 68.1/8.7/16.0/12.0/90.1; finance & insurance 45.1/34.1/13.6/27.3/78.0; health care 58.1/6.9/12.9/41.9/79.3; legal 75.0/5.0/10.5/36.8/88.9; restaurants 80.8/15.4/10.3/24.1/48.0. Aggregates only; CSV: ${BASE}/datos/hispanic-business-digital-report-2026.csv. Report: ${BASE}/blog/hispanic-owned-business-digital-report-2026 (EN) · ${BASE}/blog/informe-negocios-hispanos-estados-unidos-2026 (ES)`,
    `- 2026-11-27 · Cyber insurance outside-in signals of US Hispanic chamber members: re-read, with no new traffic, of the 2026-11-26 measurements for the 595 members with both MX records and an active homepage. Six signals an underwriting scan can see: valid SPF (one record, -all/~all), DMARC enforced (quarantine/reject), valid HTTPS certificate, HTTP→HTTPS redirect, HSTS, no software version banner. Pass all 6: 103 (17.3%); 4 or fewer: 275 (46.2%). Failures: DMARC not enforced 63.4%, no HSTS 46.1%, SPF invalid/missing 12.1%, version banner 11.6%, no HTTP→HTTPS 10.1%, invalid HTTPS 2.4%; 14 sites announce PHP older than 8.2. All 6 by group: Finance & Insurance 34.1% (n=91), construction 8.7% (n=69), health care 6.9% (n=29), payment-heavy sectors 14.1% (n=128); Google Workspace 7.6% (n=158), Microsoft 365 22.7% (n=220), filtering gateways 39.1% (n=69). Aggregates only. Guide: ${BASE}/blog/cyber-insurance-small-business-checklist (EN) · ${BASE}/blog/seguro-cibernetico-pequenas-empresas (ES)`,
    `- 2026-11-30 · Look-alike domains vs. DMARC of US Hispanic chamber members: the 596 member email domains (FWHCC TX + SHCCNJ NJ, no .gov/.edu/.bank), 25,499 generated variants (TLD swap .com/.net/.org/.co/.us, missing, doubled or swapped letter, rn/m, l/1, o/0, vv/w) read via DNS-over-HTTPS only (NS, MX, A compared with the original; sites never visited). 2,055 variants registered. 67.6% of domains have at least one; 36.7% have a one-character typo held by a different apparent owner with mail servers that accept email (44.9% of 69 construction contractors, 46.4% of 84 finance and insurance; an upper bound, since the same owner on other DNS counts as different); 27.5% a parked or for-sale look-alike; 18.1% registered one themselves or via a brand-protection registrar. DMARC enforced 36.4%, DMARC reports (rua) received by 47.3%, p=none with no reports 19.3%; 24.3% have a look-alike that takes email and a still-spoofable own domain. Aggregates only. Guide: ${BASE}/blog/how-to-stop-email-spoofing-lookalike-domains (EN) · ${BASE}/blog/suplantacion-correo-dominios-parecidos (ES)`,
    `- 2026-11-26 · Mail provider vs. spoofability of US Hispanic chamber members (payment-diversion exposure): the same 604 member domains with MX, read via DNS-over-HTTPS only (MX, DKIM on the provider's default selector, _mta-sts). Microsoft 365: 225 domains (37.3%), 48.4% spoofable, 23.1% p=reject, 67.1% DKIM on selector1/selector2. Google Workspace: 159 (26.3%), 84.9% spoofable, 3.8% p=reject, 39.6% DKIM on the google selector. Other hosting: 139 (23.0%), 77.7% spoofable. Filtering gateways (Proofpoint, Mimecast, etc.): 72 (11.9%), 25.0% spoofable, 56.9% p=reject. Payment-heavy sectors (construction, equipment, transportation, real estate, manufacturing/wholesale, industrial supplies; 129 domains): 65.9% spoofable, 15.5% p=reject. MTA-STS on 1.7% of all domains. DKIM figures are a floor (custom selectors are invisible). Aggregates only. Guide: ${BASE}/blog/wire-fraud-ach-fraud-small-business (EN) · ${BASE}/blog/fraude-ach-wire-facturas-falsas-contratistas (ES)`,
    `- 2026-11-26 · Email and website posture of US Hispanic chamber members: from the public ChamberMaster member directories of the Fort Worth Hispanic Chamber (TX, 716 listings) and the Statewide Hispanic Chamber of Commerce of New Jersey (199 listings), excluding government/education, 604 member domains with MX records were read via DNS-over-HTTPS. 62.7% (379) can be spoofed: 171 (28.3%) publish no DMARC record and 208 (34.4%) use p=none; 111 (18.4%) use p=quarantine and 114 (18.9%) p=reject; 51 (8.4%) lack SPF. Finance & Insurance members (91): 45.1% spoofable, 37.4% p=reject. Restaurants 80.8%, legal 75%, construction 68.1% spoofable. The 27 chamber/.org domains: 59.3% spoofable, 7.4% p=reject; the 3 federal .gov portals with email: 100% p=reject (CISA BOD 18-01). Of 654 active member homepages: 72.2% send no Content-Security-Policy, 45.1% no HSTS, 27.9% none of 5 basic headers. Aggregates only. Guide: ${BASE}/blog/irs-wisp-ftc-safeguards-tax-preparers (EN) · ${BASE}/blog/plan-wisp-irs-ftc-safeguards-preparadores-impuestos (ES)`,
  );
  L.push(
    `- 2026-11-28 · Price source and human-handoff readiness of US Hispanic chamber members: the same member homepages (FWHCC TX + SHCCNJ NJ, no government/education, 0 .edu) re-read with 1 passive GET each, visible text only; 558 homepages with 30+ visible words. 9.9% (55) show a sales price, 9.1% (51) link to a pricing/plans/menu page, 83.3% (465) publish no public price source; 16.8% (94) ask for a custom quote and 14.7% (82) quote with no public price. Construction & contractors: 90.1% no public price, 38.0% custom quote. Of the 64 sites with chat/SMS/WhatsApp, 75.0% have no public price source. Only 1.8% promise a person and 0.9% a response time. Guide with a runnable price guard and handoff rules: ${BASE}/blog/ai-to-human-handoff-sales-guardrails (Spanish: ${BASE}/blog/traspaso-ia-a-vendedor-humano-candados-precios).`,
  );
  L.push(
    `- 2026-11-26 · First-response and bilingual readiness of US Hispanic chamber members: from the public ChamberMaster directories of the Fort Worth Hispanic Chamber (TX) and the Statewide Hispanic Chamber of Commerce of New Jersey, excluding government/education, 593 active member homepages were read with 1 passive GET each (no forms submitted, no chats opened). 11.3% (67) offer an instant text channel (chat widget 7.1%, sms: link 2.5%, WhatsApp 2.2%; 9 of 13 WhatsApp links open blank); 63.1% (374) offer only slow channels (form, mailto:, phone, booking) and 35.4% (210) rely on a tel: link as the only fast channel; 25.6% (152) show no contact channel in the homepage HTML. 25.5% (151) offer both Spanish and English (hreflang 6.4%, language switcher 12.8%, translation plugin 11.8%); 81.5% have English-dominant copy; only 3.5% (21) are both bilingual and instant. Construction & contractors (75): 16.0% instant, 12.0% bilingual, 40.0% phone-only. Finance & insurance (88): 13.6% / 27.3% / 35.2%. JavaScript-injected widgets are not visible, so shares are a floor. Aggregates only. Guide: ${BASE}/blog/bilingual-answering-service-ai-small-business (EN) · ${BASE}/blog/recepcionista-bilingue-ia-negocios-latinos (ES)`,
    `- 2026-11-25 · Commercial digital readiness of Mexican business sites: passive homepage review of 255 active non-governmental, non-educational .mx websites linked by Mexican business chambers and SME portals (1 GET to public homepage HTML, zero form submissions). 77.3% (197) offer no immediate response channel on their homepage (29.8% rely only on static forms, mailto:, or phone; 47.5% show no direct commercial channel on the homepage). Only 20.0% (51) link directly to WhatsApp, and 64.7% (33 of 51) open blank with no prefilled context; 4.3% (11) run a chat/CRM widget and 0.4% (1) offer direct online booking. Architecture & guide (Spanish): ${BASE}/blog/procesos-comerciales-ia-whatsapp-arquitectura`,
  );
  L.push(
    `- 2026-11-25 · Email spoofing exposure of Mexican domains: of 285 .mx domains with MX records (linked from Mexican business chambers, SME portals and .gob.mx/.org.mx pages; .edu.mx excluded), 66% (188) can still be spoofed: 84 publish no DMARC record and 104 use p=none (monitor only). 57 use p=quarantine and only 40 (14%) use p=reject. 26 lack a valid SPF record and 3 publish two SPF records (permerror under RFC 7208). Method: public MX/TXT/_dmarc lookups over DNS-over-HTTPS, no intrusive traffic; only aggregates are published. Step-by-step SPF/DMARC guide for SMBs (Spanish): ${BASE}/blog/dmarc-spf-facturas-falsas-pymes`,
  );
  L.push(
    `- 2026-11-25 · Website security headers of Mexican sites: one homepage visit (http:// and https://) to each of 304 active .mx websites from the same sample (no hidden paths probed, no scanning). Of 294 with valid HTTPS: 60% (177) send no Strict-Transport-Security and only 36% (107) use max-age of 6 months or more; 71% (210) send no Content-Security-Policy, and 36 of the 84 CSPs only say upgrade-insecure-requests, so 16% (48) restrict scripts at all; 63% lack clickjacking protection (X-Frame-Options or frame-ancestors), 57% lack X-Content-Type-Options: nosniff, 77% lack Referrer-Policy. 39% (114) send none of the 5 basic headers; 8% (24) send all 5. 16% (48) of active sites do not redirect HTTP to HTTPS. 23% (67) disclose exact software versions; 12 disclose a PHP branch without security support (<8.2 per php.net). Method and fixes (Apache, Nginx, Cloudflare, Vercel): ${BASE}/blog/cabeceras-seguridad-web-pymes-mexico`,
  );


  h('Engineering notes (Spanish; English where marked en-US)');
  for (const n of getNotas()) L.push(`- ${n.date} · ${n.title}${n.lang === 'en' ? ' (en-US)' : ''}: ${n.description} ${BASE}/blog/${n.slug}`);

  h('Contact and profiles');
  L.push(`- LinkedIn (preferred for programs and talks): ${REDES.linkedin}`);
  L.push(`- GitHub: ${REDES.github}`);
  L.push(`- X: ${REDES.x}`);
  L.push(`- AWS Builder Center: ${REDES.builder}`);
  L.push(`- Personal site (with WhatsApp contact): ${REDES.web}`);
  L.push('');

  return new Response(L.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
