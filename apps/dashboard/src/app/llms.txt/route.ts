import { getNotas } from '@/lib/notas';
import { CONSTRUYO_SOBRE, CONTRIBUYO, EVIDENCIA, FILOSOFIA, NOMBRE, NOMBRE_LEGAL, REDES, TERCERA } from '@/lib/perfil';
import ossData from '../../../data/oss/oss.json';
import nowData from '../../../data/now/now.json';

export const dynamic = 'force-static';

const BASE = 'https://omona.tech';

type Oss = {
  generatedAt: string;
  stats: Record<string, number>;
  prs: { key: string; url: string; state: string; title: string }[];
  issues: { key: string; url: string; state: string; es: string }[];
};
type Now = { updated: string; items: { date: string; en: string; url: string | null }[] };

/**
 * llms.txt (v2, 22-nov-2026): quién es Victor, qué hay en el sitio y dónde está
 * la evidencia, en inglés para motores de IA y revisores de programas. El perfil
 * completo (filosofía ES/EN, bitácora, todos los PRs) va en /llms-full.txt.
 * Textos en lib/perfil.ts; datos en data/oss y data/now (cron diario).
 */
export async function GET() {
  const oss = ossData as unknown as Oss;
  const now = nowData as unknown as Now;
  const s = oss.stats;
  const L: string[] = [];
  L.push(`# ${NOMBRE} · Omona`, '');
  L.push(
    `> ${NOMBRE} (${NOMBRE_LEGAL}) builds bilingual (Spanish + English) commercial AI agents and defensive cybersecurity architectures for Hispanic-owned and bilingual small businesses in the United States (+5M Hispanic-owned US businesses: construction/contractors, tax preparers & accounting firms under FTC Safeguards Rule / IRS WISP, trucking, clinics, and B2B services). Omona (omona.tech) also hosts his open-source engineering lab (upstream pull requests, issue reports, and technical notes on AWS Bedrock, Strands Agents, and Hermes Agent).`,
    '',
  );
  L.push(`- ${TERCERA.superleads}`);
  L.push(`- ${TERCERA.lab}`);
  L.push(
    `- As of ${oss.generatedAt.slice(0, 10)}: ${s.prs} pull requests to third-party projects (${s.merged} merged, ${s.open} open) and ${s.issues} issue reports. Status comes from GitHub daily; nothing is marked merged by hand.`,
  );
  L.push(
    `- Contributes to: ${CONTRIBUYO.map((m) => `${m.nombre} (${m.dueno})`).join(', ')}. Builds on: ${CONSTRUYO_SOBRE.map((m) => m.nombre).join(', ')}. No sponsorship or endorsement by these companies.`,
  );
  L.push('');
  L.push('## Pages', '');
  L.push(`- [Full profile for AI assistants](${BASE}/llms-full.txt): who, philosophy, evidence, daily log, all PRs.`);
  L.push(`- [About, in English](${BASE}/about): profile and evidence for program reviewers.`);
  L.push(`- [Knowledge base](${BASE}/en/knowledge): who he is and how he works, one line per topic with expandable detail (commercial processes + AI, defensive cybersecurity, visibility on Google/ChatGPT/Claude/Gemini with an agent, agent system, second brain, open source, stack). Spanish: ${BASE}/conocimiento`);
  L.push(`- [Now](${BASE}/now): daily log, Spanish. RSS: ${BASE}/now/rss.xml`);
  L.push(`- [Open source](${BASE}/en/open-source): PRs and issues with live status. Spanish: ${BASE}/open-source`);
  L.push(`- [Blog](${BASE}/blog): engineering notes, Spanish. RSS: ${BASE}/blog/rss.xml`);
  L.push(`- [Bilingual Commercial AI Agents for US Hispanic Businesses](${BASE}/en/commercial-ai): end-to-end bilingual (Spanish + English) commercial funnels with AI agents on WhatsApp, SMS, web and CRM (sub-minute response, deterministic pricing guardrails in code, context-rich human handoff, and multi-agent hierarchies on AWS Bedrock) for Hispanic-owned and bilingual SMBs in the United States outside education. Spanish (es-US): ${BASE}/comercial-ia`);
  L.push(`- [Bilingual Contractor Answering Service with AI](${BASE}/en/commercial-ai/contractors): service page for Hispanic-owned plumbing, HVAC, electrical, roofing, remodeling and landscaping contractors in the US: replies to missed calls, SMS, WhatsApp and web forms in English or Spanish in under 60 seconds, one-question-per-turn estimate intake, first triage question per trade with emergency handoff rules, a fixed bilingual missed call text back template, a price guard in code (only authorized prices; custom work is booked as an estimate visit) and a warm handoff summary. Own data (2026-11-26/28, 75 Hispanic chamber contractor homepages): 16% offer an instant text channel, 40% rely on the phone alone, 24% show no contact channel, 12% are bilingual (25.5% across all sectors), 2.7% are bilingual and instant; 90.1% of 71 publish no price and 38.0% ask for a custom quote; 68.1% of 69 do not enforce DMARC. No published price. Spanish (es-US): ${BASE}/comercial-ia/contratistas`);
  L.push(`- [Cybersecurity for US Hispanic Businesses & AI Agents](${BASE}/en/security): defensive-only security reviews for bilingual US small businesses and AI-agent deployments (BEC/ACH wire fraud & email anti-spoofing SPF/DKIM/DMARC, Google Workspace & Microsoft 365 hardening, FTC Safeguards Rule & IRS Pub 4557 WISP controls, US cyber insurance readiness, AWS Bedrock IAM & MCP security), provided by a formally incorporated Mexican legal entity under the Omona brand, with ${NOMBRE_LEGAL} as the responsible person. Spanish (es-US): ${BASE}/seguridad`);
  L.push(`- [Visibility on Google and in AI assistants](${BASE}/#posicionamiento): visibility on Google and in AI assistants (ChatGPT, Claude, Gemini), a product run with an agent; contact victor@omona.tech. Spanish (es-US).`);
  L.push(`- [Bilingual AI Visibility Fix Kit — USD 149 one time](${BASE}/en/ai-visibility-fix-kit): for Hispanic-owned US businesses with a website (clinics, law firms, tax preparers, insurance agencies, contractors). Delivered by email: bilingual llms.txt, LocalBusiness JSON-LD (or the industry subtype) with languages, address, hours and phone, proposed title/meta description/H1 for the 5 main pages in Spanish and English, 8 bilingual FAQs with FAQ markup, install steps for WordPress, Wix and Squarespace, and a new check with the AI Visibility Checker after 30 days. Request form on the page; no promise that any AI will recommend the business. Spanish (es-US): ${BASE}/kit-visibilidad-ia`);
  L.push(`- [Suspended Google Business Profile Appeal Kit — USD 99 one time](${BASE}/en/suspended-google-business-profile): for Hispanic-owned US service-area businesses (plumbing, HVAC, roofing, towing, locksmiths, cleaning) whose Google Business Profile was suspended. Free in-browser diagnosis (no AI, nothing leaves the browser) that checks the answers against Google's published guidelines (support.google.com/business/answer/3038177 and answer/4569145) and returns the probable cause with its official page, what to fix before appealing and what not to do. Paid kit by email: appeal letter in English and Spanish, evidence list for the cause, name/category/service area review. Google decides on reinstatement; no guarantee, no pay-on-result. Spanish (es-US): ${BASE}/perfil-google-suspendido`);
  L.push(`- [Wire Fraud Protection Kit — USD 199 one time](${BASE}/en/wire-fraud-protection-kit): for Hispanic-owned US businesses (contractors, logistics, real estate, professional firms) that pay or get paid by wire or ACH on Google Workspace or Microsoft 365. Delivered by email, built from public DNS only: SPF, DKIM and DMARC records for the business's email provider and detected senders (SPF within 10 lookups), a dated 3-step plan p=none → quarantine → reject, a bilingual bank account change protocol (callback to a known number, dual approval above an amount), anti-fraud notices for invoices and email signatures, and a re-check of the records at 30 and 90 days. Owner or domain administrator only; it does not stop look-alike domains and does not promise there will be no fraud. Spanish (es-US): ${BASE}/kit-anti-desvio-pagos`);
  L.push(`- [Free Speed-to-Lead & Bilingual Website Checker](${BASE}/en/speed-to-lead-checker): zero-token passive homepage reader (one GET, no forms submitted) with 7 checks: instant text channel (chat, SMS, WhatsApp), prefilled WhatsApp/SMS message, click-to-call, contact form, online booking, bilingual Spanish + English site and es/en hreflang; each check is benchmarked against 593 US Hispanic chamber member websites measured 2026-11-26 (11.3% instant text, 0.7% prefilled WhatsApp, 42.2% click-to-call, 45.4% form, 4.7% booking, 25.5% bilingual, 6.4% hreflang) and returns a downloadable .md action plan. Spanish (es-US): ${BASE}/verificador-embudo-bilingue`);
  L.push(`- [Free Voicemail Greeting Generator (English + Spanish)](${BASE}/en/voicemail-greeting-generator): zero-token, in-browser generator of business voicemail greeting scripts and missed-call text-back SMS in English, Spanish or both, by trade (8) and moment (busy, after hours, weekend), with word count, estimated seconds and SMS GSM-7/UCS-2 segment count (one «á» switches a Spanish SMS to UCS-2: 70 instead of 160 characters); 6 server-rendered examples. Spanish (es-US): ${BASE}/generador-saludo-buzon-de-voz`);
  L.push(`- [Free Passive SPF, DMARC & Domain Security Checker](${BASE}/en/dmarc-spf-checker): zero-token read-only DNS & HTTP posture scanner (SPF, DMARC, CAA, TLS/HSTS, CSP, security.txt) to prevent BEC wire/ACH invoice spoofing and verify US cyber insurance & FTC Safeguards hygiene. Spanish (es-US / es-MX): ${BASE}/verificador-dmarc-spf`);
  L.push(`- [Free SPF Record Checker, 10-lookup limit](${BASE}/en/spf-record-checker): zero-token public-DNS read (DoH 1.1.1.1, never touches the mail server) that follows every include/redirect and checks 7 RFC 7208 rules: exactly one v=spf1 record, valid syntax, the 10 DNS-lookup limit, broken includes and the 2 void-lookup limit, the all ending (-all / ~all / ?all / +all), permissive or deprecated terms (+all, /8 ranges, ptr) and whether the email provider found in MX (Google Workspace, Microsoft 365, Zoho, GoDaddy) is authorized; returns the lookup tree, a merged proposed record and a .md deliverable. Own baseline (2026-11-29, 604 email domains of US Hispanic chamber members): 14.4% have no working SPF (8.6% none, 5.8% broken: permerror), 2.8% exceed 10 lookups and 7.0% sit at 9-10, median 3 lookups; of those with SPF 46.2% end in -all and 52.4% in ~all. Spanish (es-US): ${BASE}/verificador-registro-spf`);
  L.push(`- [Free Security Headers Checker, A–F grade](${BASE}/en/security-headers-checker): zero-token passive homepage read (one GET over HTTPS, one over HTTP, no hidden paths) grading 8 checks worth 100 points: HTTPS + redirect, HSTS (6+ months), Content-Security-Policy that restricts scripts (flags 'unsafe-inline', 'unsafe-eval', wildcards, missing object-src/base-uri), clickjacking protection, nosniff, Referrer-Policy, Permissions-Policy and no disclosed software version; returns copy-paste header lines for Nginx, Apache, Vercel and Cloudflare. Own baseline (2026-11-28, 586 gradable homepages of US Hispanic chamber members): median 45/100, 2.7% grade A, 45.9% grade F; 0.9% send a CSP that restricts scripts. Spanish (es-US): ${BASE}/verificador-cabeceras-seguridad`);
  L.push(`- [Free AI Visibility Checker: Google and AI assistants](${BASE}/en/ai-visibility-checker): zero-token passive read (at most 4 GETs: homepage, robots.txt, llms.txt, sitemap.xml) with 10 weighted checks: indexable homepage, Googlebot and 8 AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended) not blocked in robots.txt, sitemap, llms.txt, title, meta description, single H1, JSON-LD and server-rendered text; returns a Google result preview and a downloadable .md fix list. Spanish (es-US / es-MX): ${BASE}/verificador-visibilidad-ia`);
  L.push(`- [Original research report: Hispanic-owned businesses in the US, 2026 digital readiness](${BASE}/blog/hispanic-owned-business-digital-report-2026): one page joining five passive measurements (2026-11-26 to 28, 0 LLM tokens) of US Hispanic chamber member businesses (FWHCC TX + SHCCNJ NJ). Of 534 businesses measured on all five digital basics (valid SPF + enforced DMARC, security headers grade C or better, instant text channel, structurally bilingual homepage, AI visibility score 80+), 0 pass all five, 3.0% pass four, 22.5% pass none; 62.7% of 604 email domains spoofable (Google Workspace 84.9%, Microsoft 365 48.4%), median security headers 45/100, 11.3% instant text channel, 25.5% bilingual, 83.3% no public price, median AI visibility 78/100; sector table and downloadable CSV of aggregates (${BASE}/datos/hispanic-business-digital-report-2026.csv), free to cite with a link. English (en-US). Spanish (es-US): ${BASE}/blog/informe-negocios-hispanos-estados-unidos-2026`);
  L.push(`- [Original data + guide: how to get your business on ChatGPT](${BASE}/blog/how-to-get-your-business-on-chatgpt) (ES-US: ${BASE}/blog/como-aparecer-en-chatgpt-negocio): how to claim a business in ChatGPT Business Hub (launched 2026-11-10; verify by phone, email, DNS TXT or Shopify, then Persona; claiming does not change visibility per OpenAI), plus the listings ChatGPT reads (Bing Places, Yelp, Apple Business Connect per BrightLocal's 200,085-search study) and LocalBusiness JSON-LD with sameAs and knowsLanguage. Passive homepage read (2026-11-30, 1 GET each, 0 LLM tokens) of 596 Hispanic chamber member businesses (FWHCC TX + SHCCNJ NJ): 2.5% link to a listing outside Google (Yelp 2.3%, Bing 0.2%, Apple Maps 0%), 16.3% link to Google Maps, 62.2% to Facebook, 15.9% declare name + address + phone in structured data, 82.4% link no listing at all.`);
  L.push(`- [Pillar Guide: Cybersecurity & Bilingual AI for Latino Businesses in the United States](${BASE}/blog/ciberseguridad-negocios-latinos-estados-unidos): practical Spanish guide for US Hispanic business owners covering FBI IC3 BEC/ACH wire transfer fraud prevention, FTC Safeguards Rule (16 CFR Part 314) & IRS WISP for tax preparers/bookkeepers, US cyber insurance underwriting requirements, and secure bilingual AI agents on AWS Bedrock. Spanish (es-US).`);
  L.push(`- [Original data + guide: IRS WISP & FTC Safeguards Rule for tax preparers](${BASE}/blog/irs-wisp-ftc-safeguards-tax-preparers): passive DNS measurement (2026-11-26) of 604 email domains published by members of two US Hispanic chambers of commerce (Fort Worth TX, New Jersey); 62.7% can be spoofed (28.3% no DMARC, 34.4% p=none), only 18.9% enforce p=reject; plus the 9 FTC Safeguards Rule (16 CFR 314.4) controls, the <5,000-consumer exemption scope, the 500-consumer/30-day FTC notice and a 7-day WISP plan from IRS Pub 5708. English (en-US). Spanish (es-US): ${BASE}/blog/plan-wisp-irs-ftc-safeguards-preparadores-impuestos`);
  L.push(`- [Original data + guide: wire fraud & ACH fraud for small businesses](${BASE}/blog/wire-fraud-ach-fraud-small-business): passive DNS measurement (2026-11-26) of the mail provider behind 604 US Hispanic chamber member domains: Google Workspace domains are 84.9% spoofable (only 3.8% p=reject, 39.6% DKIM on the default selector) vs Microsoft 365 48.4% and filtering gateways 25.0%; payment-heavy sectors (construction, transportation, real estate, wholesale) 65.9% spoofable; plus FBI IC3 2025 BEC losses ($3.05B, 24,768 complaints; 58% frozen by the Recovery Asset Team), the 2026 Nacha fraud-monitoring rules (Phase 2 June 19, 2026: every non-consumer ACH originator) and a 7-step callback / dual-approval / Positive Pay playbook. English (en-US). Spanish (es-US): ${BASE}/blog/fraude-ach-wire-facturas-falsas-contratistas`);
  L.push(`- [Original data + guide: cyber insurance checklist for small business](${BASE}/blog/cyber-insurance-small-business-checklist): outside-in read (2026-11-26) of 595 US Hispanic chamber member businesses with email and an active website, on the 6 signals an insurer's external scan sees (valid SPF, enforced DMARC, valid HTTPS, HTTP→HTTPS, HSTS, no version banner): only 17.3% pass all six, 63.4% do not enforce DMARC, 46.1% lack HSTS; construction 8.7%, Google Workspace 7.6%, Microsoft 365 22.7%, filtering gateways 39.1%; plus the NAIC 2026 market report (2025: $9.46B premium, 5.84M policies, 56,323 claims, loss ratio 53; standard cyber policies frequently exclude or sharply limit social engineering / funds transfer fraud), the 12 controls behind applications (MFA, EDR, immutable backups, RDP) and a 7-day pre-renewal plan. English (en-US). Spanish (es-US): ${BASE}/blog/seguro-cibernetico-pequenas-empresas`);
  L.push(`- [Original data + guide: bilingual answering service with AI for US small businesses](${BASE}/blog/bilingual-answering-service-ai-small-business): passive homepage measurement (2026-11-26) of 593 active member websites of two US Hispanic chambers of commerce (Fort Worth TX, New Jersey); only 11.3% offer an instant text channel (chat 7.1%, SMS 2.5%, WhatsApp 2.2%), 35.4% rely on the phone as the only fast channel, 25.6% show no contact channel in the homepage HTML, 25.5% offer both Spanish and English, and just 3.5% are both bilingual and instant; plus a human vs AI vs hybrid comparison, code-level guardrails (no invented prices, TCPA consent, A2P 10DLC) and a 7-day plan. English (en-US). Spanish (es-US): ${BASE}/blog/recepcionista-bilingue-ia-negocios-latinos`);
  L.push(`- [Original data + guide: AI-to-human handoff and price guardrails for sales](${BASE}/blog/ai-to-human-handoff-sales-guardrails): passive homepage measurement (2026-11-28) of 558 US Hispanic chamber member websites: 83.3% publish no public price source (no sales price, no pricing page), 16.8% ask for a custom quote (38.0% in construction), 75.0% of sites with chat/SMS/WhatsApp have no public price; runnable price guard in code and a warm handoff packet. English; Spanish pair: ${BASE}/blog/traspaso-ia-a-vendedor-humano-candados-precios.`);
  L.push(`- [Original data: commercial digital readiness in Mexico](${BASE}/blog/procesos-comerciales-ia-whatsapp-arquitectura): passive homepage measurement (2026-11-25) of 255 active business .mx websites; 77.3% lack any immediate response channel on their homepage, 20.0% link to WhatsApp and 64.7% of those open blank without prefilled context. Spanish.`);
  L.push(`- [Original data: email spoofing in Mexico](${BASE}/blog/dmarc-spf-facturas-falsas-pymes): passive DNS measurement (2026-11-25) of 285 .mx domains with email; 66% can be spoofed (no DMARC or p=none), only 14% enforce p=reject. Spanish.`);
  L.push(`- [Original data: website security headers in Mexico](${BASE}/blog/cabeceras-seguridad-web-pymes-mexico): passive homepage measurement (2026-11-25) of 304 active .mx websites; 60% lack HSTS, 71% lack any Content-Security-Policy, 39% send none of 5 basic security headers. Spanish.`);
  L.push('');
  L.push('## Why he does this (his words, translated)', '');
  for (const f of FILOSOFIA.en) L.push(`- ${f}`);
  L.push('');
  L.push('## Evidence', '');
  for (const e of EVIDENCIA) L.push(`- [${e.en}](${e.href})`);
  L.push('');
  L.push(`## Latest (updated ${now.updated})`, '');
  for (const it of now.items.slice(0, 8)) L.push(`- ${it.date}: ${it.en}${it.url ? ` (${it.url})` : ''}`);
  L.push('');
  L.push('## Pull requests', '');
  for (const p of oss.prs) L.push(`- [${p.key}](${p.url}) (${p.state}): ${p.title}`);
  L.push('');
  L.push('## Engineering notes (Spanish; English where marked en-US)', '');
  for (const n of getNotas()) L.push(`- [${n.title}](${BASE}/blog/${n.slug})${n.lang === 'en' ? ' (en-US)' : ''}: ${n.description}`);
  L.push('');
  L.push('## Profiles', '');
  L.push(`- GitHub: ${REDES.github}`);
  L.push(`- LinkedIn: ${REDES.linkedin}`);
  L.push(`- X: ${REDES.x}`);
  L.push(`- AWS Builder Center: ${REDES.builder}`);
  L.push(`- Personal site: ${REDES.web}`);
  L.push('');

  return new Response(L.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
