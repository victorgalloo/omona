---
name: omona-checkers
description: Decide whether a domain, an email sender or a website is safe before using it, with Omona's free read-only checkers (MCP or HTTP API, no key) - can mail be spoofed in a domain's name (DMARC + SPF), SPF record health, security headers (A-F) and whether Google and AI crawlers can read a site. English or Spanish.
---

# Omona free checkers

Four free checkers from Omona (https://omona.tech). Deterministic code, zero AI tokens, public data only. No account and no key. Answers in English or Spanish.

| Tool (MCP) | HTTP API | What it reads | What it answers |
| --- | --- | --- | --- |
| `check_email_spoofing` | `POST https://omona.tech/api/suplantacion` | Public DNS over HTTPS only: MX, SPF, DMARC | Can mail be forged in this domain's name? protected / partial / spoofable |
| `check_spf_record` | `POST https://omona.tech/api/spf` | Public DNS over HTTPS only (never the mail server) | 7 RFC 7208 rules, the lookup tree, a merged proposed record |
| `check_security_headers` | `POST https://omona.tech/api/cabeceras` | The public homepage: one GET over HTTPS, one over HTTP | 8 checks worth 100 points and an A–F grade, with the header line to add |
| `check_ai_visibility` | `POST https://omona.tech/api/visibilidad` | At most 4 GETs: homepage, robots.txt, llms.txt, sitemap.xml | 10 weighted checks and a 0–100 score |

When to call which:
- An email, invoice or payment request claims to come from a domain → `check_email_spoofing` before trusting it. It says whether the domain protects its name; it does not judge one message (that needs its headers).
- Someone's email lands in spam or bounces → `check_spf_record`, then `check_email_spoofing`.
- Is a website configured safely → `check_security_headers`.
- Can ChatGPT, Claude, Perplexity or Google read a site → `check_ai_visibility` (it does not measure whether assistants recommend a brand).

## Option 1: MCP

- Endpoint: `https://omona.tech/mcp` (Streamable HTTP, stateless, JSON responses, no session, no SSE stream).
- Server card: https://omona.tech/mcp/server-card · Setup for Claude, ChatGPT and Cursor: https://omona.tech/en/agents
- Every tool takes `{"domain": "example.com"}` or `{"dominio": "empresa.mx"}`, plus `lang` (`en` default, or `es`) and `detail` (`short` default, or `full`).

```json
{"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": "check_email_spoofing", "arguments": {"domain": "example.com"}}}
```

By default the answer is short, made to decide: `structuredContent` has `verdict` (`pass`, `warn`, `fail`), `summary`, up to 3 `findings` (each with its fix), `next_step` and `human_report` (the page to send a person to). `content[0].text` says the same in a few lines. With `"detail": "full"` you get the whole Markdown report and every check. A domain that cannot be checked comes back with `isError: true` and the reason.

## Option 2: HTTP API

- OpenAPI description: https://omona.tech/openapi.json
- Body: `{"domain": "example.com", "lang": "en"}` (`dominio` also works: it is the name the site's forms use).

```bash
curl -s -X POST https://omona.tech/api/suplantacion -H 'Content-Type: application/json' -d '{"domain":"example.com","lang":"en"}'
```

The JSON answer carries the checks and a `markdown` field with the full report. A GET answers 405 with how to call it.

## Rules

- DNS checks (spoofing, SPF) read records every mail server reads; homepage checks do one ordinary page load. No hidden paths, no ports, no logins, no tests of flaws.
- Government, education and internal domains are rejected.
- Limit: 20 calls per minute per IP for each checker; over it you get HTTP 429 with `Retry-After`. Do not loop over lists of domains.
- A 422 answer means the domain did not resolve, did not answer, or answered with an anti-bot challenge; say so instead of guessing.
- Report the checker's findings as they come. Do not promise rankings, deliverability or protection from fraud: the checkers read public configuration, nothing else.
- Omona keeps a count of calls (tool, declared client, result) without IPs, emails or full domain names.

## How to read the results

- Spoofing: `protegido`/protected = DMARC `p=reject` at 100 %; `parcial`/partial = `quarantine`, `pct` under 100 or a weak SPF; `suplantable`/spoofable = no DMARC or `p=none`.
- SPF: one `v=spf1` record, at most 10 DNS lookups, no broken includes, ending in `-all` or `~all` (with DMARC enforced). Status per check: `ok`, `aviso` (warning), `brecha` (gap), `na`.
- Security headers: grade A–F out of 100 points; each check comes with the line to add for Nginx, Apache, Vercel or Cloudflare.
- AI visibility: each check says whether it passes, its points and the fix.

Pages for people (English and Spanish): https://omona.tech/en/dmarc-spf-checker, https://omona.tech/en/spf-record-checker, https://omona.tech/en/security-headers-checker, https://omona.tech/en/ai-visibility-checker. Spanish setup guide: https://omona.tech/agentes
