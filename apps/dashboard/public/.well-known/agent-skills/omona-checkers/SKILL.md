---
name: omona-checkers
description: Check a domain's SPF record, a website's security headers (A–F grade) or whether Google and AI crawlers can read a website, with Omona's free read-only checkers (MCP or HTTP API, no key). Use when someone asks to audit SPF, HSTS/CSP headers, robots.txt, llms.txt or AI crawler access for a domain.
---

# Omona free checkers

Three free checkers from Omona (https://omona.tech). Deterministic code, zero AI tokens, public data only. No account and no key.

| Tool (MCP) | HTTP API | What it reads | What it returns |
| --- | --- | --- | --- |
| `check_spf_record` | `POST https://omona.tech/api/spf` | Public DNS over HTTPS only (never the mail server) | 7 RFC 7208 rules, the lookup tree, a merged proposed record |
| `check_security_headers` | `POST https://omona.tech/api/cabeceras` | The public homepage: one GET over HTTPS, one over HTTP | 8 checks worth 100 points and an A–F grade, with the header line to add |
| `check_ai_visibility` | `POST https://omona.tech/api/visibilidad` | At most 4 GETs: homepage, robots.txt, llms.txt, sitemap.xml | 10 weighted checks and a 0–100 score |

The AI visibility checker tells whether Google and AI crawlers can read a site. It does not measure whether AI assistants mention or recommend a brand.

## Option 1: MCP

- Endpoint: `https://omona.tech/mcp` (Streamable HTTP, stateless, JSON responses, no session, no SSE stream).
- Server card: https://omona.tech/mcp/server-card
- Every tool takes `{"domain": "example.com", "lang": "en"}`; `lang` is `en` (default) or `es`.

```json
{"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": "check_spf_record", "arguments": {"domain": "example.com"}}}
```

The result has the full report as Markdown in `content[0].text` and the same data as JSON in `structuredContent`. A domain that cannot be checked comes back with `isError: true` and the reason.

## Option 2: HTTP API

- OpenAPI description: https://omona.tech/openapi.json
- Body: `{"dominio": "example.com", "lang": "en"}` (the field is `dominio`, the name the site's forms use).

```bash
curl -s -X POST https://omona.tech/api/spf -H 'Content-Type: application/json' -d '{"dominio":"example.com","lang":"en"}'
```

The JSON answer carries the checks and a `markdown` field with the full report.

## Rules

- Only check domains the user owns or is entitled to review. Government, education and internal domains are rejected.
- Limit: 20 calls per minute per IP for each checker; over it you get HTTP 429 with `Retry-After`. Do not loop over lists of domains.
- A 422 answer means the domain did not resolve, did not answer, or answered with an anti-bot challenge; say so instead of guessing.
- Report the checker's findings as they come. Do not promise rankings, deliverability or protection from fraud: the checkers read public configuration, nothing else.

## How to read the results

- SPF: one `v=spf1` record, at most 10 DNS lookups, no broken includes, ending in `-all` or `~all` (with DMARC enforced). Status per check: `ok`, `aviso` (warning), `brecha` (gap), `na`.
- Security headers: grade A–F out of 100 points; each check comes with the line to add for Nginx, Apache, Vercel or Cloudflare.
- AI visibility: each check says whether it passes, its points and the fix.

Pages for people (English and Spanish): https://omona.tech/en/spf-record-checker, https://omona.tech/en/security-headers-checker, https://omona.tech/en/ai-visibility-checker.
