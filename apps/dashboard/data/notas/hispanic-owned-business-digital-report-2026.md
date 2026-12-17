---
title: Hispanic-owned businesses: 2026 digital report
description: Original data on US Hispanic-owned businesses: email spoofing, website security, speed to lead, bilingual sites and AI search. 0 of 534 pass all 5 basics.
date: 2026-11-29
updated: 2026-11-29
tags: hispanic owned businesses, hispanic small business statistics, small business cybersecurity statistics, speed to lead statistics, dmarc statistics, ai search
image: /blog/hispanic-owned-business-digital-report-2026/cinco-basicos.svg
imageAlt: Share of 534 US Hispanic chamber member businesses that pass each of 5 digital basics; none pass all five
lang: en
alternate: informe-negocios-hispanos-estados-unidos-2026
dataset: /datos/hispanic-business-digital-report-2026.csv
cobertura: United States
---

# Hispanic-owned businesses in the US: 2026 digital readiness report (email, website, speed to lead, AI search)

**Short answer:** we read, passively and with 0 LLM tokens, the public email records and homepages of the member businesses of two US Hispanic chambers of commerce, and checked five digital basics a customer, an insurer or an AI assistant can see from outside. Of the **534 businesses** we could measure on all five, **none passed all five**, only **16 (3.0%) passed four**, and **120 (22.5%) passed none**. The weakest basic is the one closest to revenue: only **10.9%** offer an instant text channel (chat, SMS or WhatsApp) on their homepage. The most expensive gap is email: **62.7% of 604 domains can be spoofed**, which is how fake invoices and changed bank details reach your customers.

This page brings the five studies into one place, with the numbers, the method and a downloadable CSV of the aggregates. You are free to cite it with a link to this page.

![Share of 534 US Hispanic chamber member businesses that pass each of 5 digital basics; none pass all five](/blog/hispanic-owned-business-digital-report-2026/cinco-basicos.svg)

## Key findings

1. **0 of 534** Hispanic chamber member businesses pass all five digital basics; the average business passes **1.4**.
2. **62.7% of 604 email domains are spoofable** (28.3% publish no DMARC record, 34.4% publish `p=none`); only **18.9%** reject forged mail.
3. On **Google Workspace, 84.9%** of domains are spoofable, against **48.4% on Microsoft 365** and **25.0% behind a filtering gateway**.
4. The median website scores **45/100** on security headers; **45.9%** get an F and **0.9%** run a Content-Security-Policy that actually restricts scripts.
5. Only **17.3% of 595** pass all six signals an insurer's outside-in scan checks before reading a cyber insurance application.
6. Only **11.3% of 593** homepages offer an instant text channel; **35.4%** rely on the phone as the only fast channel and **25.6%** show no contact channel at all.
7. Only **25.5%** of homepages are structurally bilingual and **3.5%** are both bilingual and instant.
8. **83.3% of 558** homepages give no public source of price, the gap an AI sales agent fills by inventing a number unless it is locked in code.
9. The median homepage scores **78/100** on our AI visibility checker; **44%** have a usable meta description and **28%** publish a valid `/llms.txt`.

## The five basics, one business at a time

We joined the measurements by domain and kept the **534 businesses** that appear in all of them (members with email records, an active homepage that could be graded and readable text).

| Basic | What passes | Pass (of 534) |
|---|---|---|
| 1. Email can't be spoofed | Valid SPF (one record, `-all` or `~all`) **and** DMARC `p=quarantine` or `p=reject` | 181 · **33.9%** |
| 2. Website security headers | Grade **C or better** (60/100 or more) on our [security headers checker](/en/security-headers-checker) | 132 · **24.7%** |
| 3. Instant text channel | Chat widget, `sms:` link or WhatsApp link on the homepage | 58 · **10.9%** |
| 4. Bilingual website | `hreflang` es + en, a language selector, a translation plugin or mixed Spanish/English text | 133 · **24.9%** |
| 5. Ready for AI search | **80/100 or more** on our [AI visibility checker](/en/ai-visibility-checker) | 246 · **46.1%** |

| Basics passed | Businesses | Share |
|---|---|---|
| 5 of 5 | 0 | **0.0%** |
| 4 of 5 | 16 | 3.0% |
| 3 of 5 | 78 | 14.6% |
| 2 of 5 | 132 | 24.7% |
| 1 of 5 | 188 | 35.2% |
| None | 120 | **22.5%** |

Two pairs matter most. **Email + website** together (what keeps someone from impersonating you): **67 businesses, 12.5%**. **Instant + bilingual** together (what answers a Spanish-speaking customer at 9 p.m.): **19 businesses, 3.6%**.

## 1. Email: who can send invoices in your name

The FBI's **2025 Internet Crime Report** (IC3) counted **24,768 Business Email Compromise complaints** and **$3,046,598,558** in adjusted losses. A spoofable domain is the cheapest way in: a forged invoice "from" your company, with new bank details, lands in your customer's inbox.

| Email signal (604 domains with MX records) | Share |
|---|---|
| Spoofable (no DMARC or `p=none`) | **62.7%** |
| No DMARC record | 28.3% |
| DMARC `p=reject` | 18.9% |
| MTA-STS published | 1.7% |
| Spoofable on Google Workspace (n=159) | **84.9%** |
| Spoofable on Microsoft 365 (n=225) | 48.4% |
| Spoofable behind a filtering gateway (n=72) | 25.0% |

Deep dive: [wire fraud and ACH fraud for small business](/blog/wire-fraud-ach-fraud-small-business). Free check: [DMARC and SPF checker](/en/dmarc-spf-checker).

## 2. Website: what a browser and an insurer see

| Website signal (586 gradable homepages) | Share |
|---|---|
| Median security headers score | **45/100** |
| Grade A / B / C / D / F | 2.7% / 3.9% / 17.7% / 29.7% / **45.9%** |
| Content-Security-Policy that restricts scripts | **0.9%** |
| HSTS missing or under 6 months | 44.0% |
| Pass all 6 insurer outside-in signals (n=595) | **17.3%** |

Deep dive: [cyber insurance checklist](/blog/cyber-insurance-small-business-checklist). Free check: [security headers checker](/en/security-headers-checker).

## 3. Speed to lead: who answers first, and in which language

| Homepage signal (593 active homepages) | Share |
|---|---|
| Instant text channel (chat, SMS or WhatsApp) | **11.3%** |
| Phone is the only fast channel | 35.4% |
| No visible contact channel | 25.6% |
| Online booking link | 4.7% |
| Structurally bilingual | 25.5% |
| Bilingual **and** instant | **3.5%** |

Deep dive: [bilingual answering service with AI](/blog/bilingual-answering-service-ai-small-business). Free check: [speed to lead checker](/en/speed-to-lead-checker).

## 4. Pricing and handoff: what an AI agent would have to make up

**83.3% of 558** homepages publish no price and link to no pricing page; **16.8%** say they quote case by case and only **1.8%** promise that a person will reply. That is the context in which an AI assistant is tempted to invent a price. Deep dive: [AI-to-human handoff without made-up prices](/blog/ai-to-human-handoff-sales-guardrails).

## 5. AI search: can ChatGPT, Gemini and Google read you

| AI visibility signal (595 homepages) | Share |
|---|---|
| Median AI visibility checker score | **78/100** |
| Meta description of 70 to 160 characters | 44% |
| Exactly one H1 | 54% |
| Valid JSON-LD structured data | 68% |
| Valid `/llms.txt` | 28% |
| `robots.txt` blocks GPTBot | 4.4% |

Deep dive: [SEO for Hispanic businesses: what ChatGPT cites](/blog/seo-hispanic-businesses-what-chatgpt-cites). Free check: [AI visibility checker](/en/ai-visibility-checker).

## By sector

Sectors with at least 18 businesses in every measurement. Each cell has its own base (n in the CSV).

| Sector | Spoofable email | All 6 insurer signals | Instant text channel | Bilingual site | No public price |
|---|---|---|---|---|---|
| Construction & contractors | 68.1% | **8.7%** | 16.0% | 12.0% | **90.1%** |
| Finance & insurance | **45.1%** | **34.1%** | 13.6% | 27.3% | 78.0% |
| Health care | 58.1% | 6.9% | 12.9% | **41.9%** | 79.3% |
| Legal | 75.0% | 5.0% | 10.5% | 36.8% | 88.9% |
| Real estate | 65.4% | 19.2% | 16.0% | 16.0% | 82.6% |
| Restaurants & food | **80.8%** | 15.4% | 10.3% | 24.1% | 48.0% |
| Business & professional services | 59.0% | 18.3% | 12.5% | 25.0% | 87.1% |

Read it as a to-do list: **restaurants** publish menus and prices but leave their email open to forgery; **health care** is the most bilingual and among the least prepared for an insurer's scan; **construction** quotes by hand and almost never publishes a price, so an AI agent there needs a price lock before it answers anyone.

## What to fix first (in this order, all free)

1. **Publish DMARC at `p=none` with reports today, move to `p=quarantine` in two weeks.** It protects your customers from invoices in your name. [Check your domain](/en/dmarc-spf-checker).
2. **Add an instant text channel that answers in Spanish and English.** A WhatsApp or SMS link with a pre-filled message is enough to start. [Measure your site](/en/speed-to-lead-checker).
3. **Turn on HSTS and the four one-line headers** (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`). [Get them ready to paste](/en/security-headers-checker).
4. **Give AI assistants something to read:** one H1, a real meta description, JSON-LD and a `/llms.txt`. [Score your homepage](/en/ai-visibility-checker).

## Method and limits

- **Sample:** members listed with a website in the public ChamberMaster directories of the **Fort Worth Hispanic Chamber of Commerce (TX)** and the **Statewide Hispanic Chamber of Commerce of New Jersey**; government and education listings excluded; 0 `.edu`. It is not a random sample of every Hispanic-owned business in the US: chamber members may differ from businesses that belong to no chamber.
- **Reads:** DNS over HTTPS (MX, SPF, `_dmarc`, DKIM default selectors, `_mta-sts`) and at most four passive GET requests per site (homepage over HTTPS and HTTP, `robots.txt`, `llms.txt`, `sitemap.xml`), November 26 to 28, 2026. No forms submitted, no chats opened, no logins, no scanning beyond what a browser loads.
- **Floors, not ceilings:** chat widgets injected late by JavaScript and DKIM on custom selectors are invisible to these reads, so the instant-channel and DKIM figures are minimums. Sites behind an anti-bot challenge were not graded.
- **Privacy:** we publish aggregates only. No business is named here or in the CSV.
- **Cost:** 0 LLM tokens; the joined report re-reads the stored measurements with no new traffic.

## Cite this report

> Omona (2026). *Hispanic-owned businesses in the US: 2026 digital readiness report.* Passive measurement of US Hispanic chamber member businesses, November 26–28, 2026. https://omona.tech/blog/hispanic-owned-business-digital-report-2026

Aggregated data (CSV, 77 rows, no business names): [hispanic-business-digital-report-2026.csv](/datos/hispanic-business-digital-report-2026.csv). Chambers, journalists and nonprofits who want the breakdown for their own members can write to victor@omona.tech. Versión en español: [informe de negocios hispanos en EE. UU. 2026](/blog/informe-negocios-hispanos-estados-unidos-2026).

**Sources:** FBI IC3 *2025 Internet Crime Report* (April 2026); Omona's own passive measurements of November 26, 27 and 28, 2026.
