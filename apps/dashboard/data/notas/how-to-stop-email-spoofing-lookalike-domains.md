---
title: How to stop email spoofing and look-alikes
description: DMARC stops spoofing of your exact domain, not look-alikes. Steps for Google Workspace and Microsoft 365, plus data on 596 US Hispanic businesses.
date: 2026-11-30
updated: 2026-11-30
tags: how to stop email spoofing, domain spoofing, lookalike domain, typosquatting, dmarc quarantine vs reject, invoice scam email
image: /blog/how-to-stop-email-spoofing-lookalike-domains/lookalikes-vs-dmarc.svg
imageAlt: Look-alike domains and DMARC among 596 US Hispanic chamber member domains
lang: en
alternate: suplantacion-correo-dominios-parecidos
---

# How to stop email spoofing: DMARC for your domain, a payment rule for the look-alikes

**Short answer:** "email spoofing" is two different attacks, and each one has its own fix. **(1) Someone sends mail as your exact domain** (`billing@yourcompany.com`): you stop it with SPF, DKIM and **DMARC at `p=reject`**, so receiving servers throw the fake away. **(2) Someone registers a domain that looks like yours** (`yourcornpany.com`, `yourcompany.net`) and sends from it: DMARC **cannot** stop this, because that domain is not yours and passes its own checks. You stop it with the look-alike settings of your mail provider, an "External" tag on outside mail, and one rule in accounts payable: **no bank change is accepted by email; it is confirmed by phone to a number you already had.**

## 1. The two kinds of spoofing

| | Exact-domain spoofing | Look-alike domain (typosquatting) |
|---|---|---|
| What the victim sees | `ana@yourcompany.com` | `ana@yourcornpany.com` or `ana@yourcompany.net` |
| Does SPF/DKIM/DMARC on your domain stop it? | **Yes**, at `p=quarantine` or `p=reject` | **No**: the attacker controls that domain and can pass SPF, DKIM and DMARC |
| Who can fix it | You (DNS records) | You (mail settings + payment rule) and your customers' mail filters |
| Cost | $0, about an hour plus a few weeks of monitoring | $0 for settings; ~$10–20/year per variant you decide to own |

DMARC (RFC 7489) checks that the domain in the **From** line is aligned with SPF or DKIM. It protects one exact domain name. That is why a business can do everything right on its own domain and still lose a payment to `yourcompany-billing.com`.

## 2. Original data: look-alikes are already registered, and most owners would not even see the spoofing

On **November 30, 2026** we took the **596 email domains** of members of two US Hispanic chambers of commerce (Fort Worth Hispanic Chamber, Texas, and the Statewide Hispanic Chamber of Commerce of New Jersey; government, education and bank domains excluded; [method in our WISP guide](/blog/irs-wisp-ftc-safeguards-tax-preparers)) and generated **25,499 look-alike variants**: a different ending (.com/.net/.org/.co/.us), one missing letter, one doubled letter, two swapped letters, and visual swaps (`rn`↔`m`, `l`↔`1`, `o`↔`0`, `vv`↔`w`). For each one we asked **public DNS only** whether it exists and compared its name servers, mail servers and IP with the original. We never visited those sites.

![Look-alike domains and DMARC among 596 US Hispanic chamber member domains](/blog/how-to-stop-email-spoofing-lookalike-domains/lookalikes-vs-dmarc.svg)

| Signal (596 domains) | Domains | Share |
|---|---|---|
| At least one look-alike variant already registered | 403 | **67.6%** |
| A **one-character typo** registered to a different apparent owner **with mail servers that accept email** | 219 | **36.7%** |
| A look-alike parked or listed for sale | 164 | 27.5% |
| The business registered a look-alike itself (same DNS, or a brand-protection registrar) | 108 | 18.1% |
| Own domain enforces DMARC (`quarantine` or `reject`) | 217 | 36.4% |
| Own domain **receives DMARC reports** (`rua=`) | 282 | 47.3% |
| DMARC at `p=none` **and** no reports: a record that does nothing | 115 | 19.3% |
| A typo or ending variant that takes email **and** an own domain that can still be spoofed | 145 | 24.3% |

By sector (groups of 25+ domains), the share with a one-character typo that takes email was highest in **finance and insurance (46.4% of 84)**, **real estate (46.2% of 26)** and **construction contractors (44.9% of 69)**: the same sectors that move money by wire and ACH.

**Read this carefully.** "Different apparent owner" means different DNS, not "criminal". In a hand check of 16 random cases, roughly a third looked like deliberate typos of a brand (a doubled letter or an `l`→`1` with a working Google or Microsoft mailbox), and the rest were unrelated businesses with a similar name or, possibly, the same owner on another DNS host. The point is not that 36.7% are under attack today. The point is that **a domain one letter away from yours, able to send and receive email, usually exists already**, and a fraudster can buy another one in minutes.

Two takeaways for the owner:

- **You cannot buy your way out.** The average domain here has 43 one-step variants, and 2,055 of the 25,499 were already taken. Own the 3–5 that matter (your name in .com and .net, the most obvious typo) and protect the rest with process.
- **More than half (52.7%) receive no DMARC reports at all.** If someone spoofs them today, nobody in the company finds out. `rua=` costs nothing.

## 3. Stop exact-domain spoofing in four steps

1. **Fix SPF.** One `v=spf1` record, under 10 DNS lookups, ending in `~all` or `-all`, listing every service that sends as you (Google, Microsoft, your invoicing or newsletter tool). Check it free with our [SPF record checker](/en/spf-record-checker).
2. **Turn on DKIM** in your provider. Google Workspace does not sign mail with your domain until an admin generates the key (Admin console → Apps → Gmail → Authenticate email). In Microsoft 365, enable it in the Defender portal under Email authentication → DKIM.
3. **Publish DMARC with reports** first: `v=DMARC1; p=none; rua=mailto:dmarc@yourcompany.com`. Read the reports for two weeks to find any legitimate sender you forgot.
4. **Move to enforcement:** `p=quarantine` (fakes go to spam), then `p=reject` (fakes are refused). **Quarantine vs reject:** quarantine is the safe intermediate step; reject is the goal, because a spoofed invoice in a spam folder can still be opened and paid. Add `sp=reject` so subdomains are covered too.

**Domains you own but never send from** (old names, the look-alikes you bought) are spoofable unless you say so. Publish `v=spf1 -all`, `v=DMARC1; p=reject;` and a null MX (`MX 0 .`, RFC 7505). Our free [DMARC and SPF checker](/en/dmarc-spf-checker) reads all of this in about two seconds.

## 4. Stop look-alike domains: what DMARC can't do

**Google Workspace** (Admin console → Apps → Google Workspace → Gmail → Safety → Spoofing and authentication):

- **Protect against domain spoofing based on similar domain names**: set the action to *Move email to spam* or *Quarantine*. The default only shows a warning, which people click past.
- **Protect against spoofing of employee names**: catches `"Maria Lopez" <maria.lopez.office@gmail.com>`.
- **Protect against inbound emails spoofing your domain** and **Protect against any unauthenticated emails**.

**Microsoft 365:**

- Turn on the native **External** tag in Outlook with `Set-ExternalInOutlook -Enabled $true` (Exchange Online PowerShell). A supplier's "new bank" email from a look-alike then shows as external even though the name looks right.
- In **Defender for Office 365** (included in Microsoft 365 Business Premium), open the anti-phishing policy and turn on **impersonation protection** for your domain and for the people who approve payments, plus **mailbox intelligence**.

**For everyone:**

- **Watch for new look-alikes.** Certificate Transparency logs are public: a search for your name at `crt.sh` shows new HTTPS certificates issued for domains that contain it, usually days before a campaign.
- **Report and take down.** File an abuse report with the registrar of the look-alike (its name is in the public WHOIS/RDAP record). If it uses your trademark in bad faith, ICANN's UDRP is the formal path.
- **Tell your customers in writing** that your bank details never change by email. Put it on every invoice and in your signature.

## 5. "Someone is spoofing my email": what to do today

1. Open the fake message's headers and look at `Authentication-Results`: `spf=fail` / `dmarc=fail` with your domain in From is exact-domain spoofing (go to step 3 above); `dmarc=pass` for a domain that is not yours is a look-alike (go to step 4).
2. If you already publish `rua=`, the DMARC reports show from which IPs your domain is being abused.
3. Warn customers and suppliers who may have received it, by phone or from a known thread, not by replying to the fake.
4. If money moved, call your bank **immediately** to request a recall and file at **ic3.gov**. In 2025 the FBI's Recovery Asset Team froze 58% of the money in the cases it worked; speed decides it. Our [wire fraud and ACH fraud guide](/blog/wire-fraud-ach-fraud-small-business) has the full playbook.

## 6. The one rule that beats both attacks

A **fake invoice email** or "we changed banks" message only costs money if someone pays it. Write this down and make it the rule in accounts payable: **any new or changed bank account is confirmed by phone to a number from your records, never the one in the email; two people approve; the first payment to a new account waits 24 hours.** It works the same whether the email came from your exact domain, a look-alike or a hacked real mailbox.

Want this done for your own domain? The [Wire Fraud Protection Kit](/en/wire-fraud-protection-kit) (USD 199, one time) brings the exact SPF, DKIM and DMARC records for your email provider, the dated plan to `p=reject` and this callback protocol in Spanish and English. It does not stop look-alike domains on its own: that part is the settings above and the callback rule.

## 7. Method and limits

- **Sample:** 596 member domains with MX records from the public ChamberMaster directories of FWHCC (TX) and SHCCNJ (NJ), the same sample as our [2026 Hispanic-owned business digital report](/blog/hispanic-owned-business-digital-report-2026). Members include some large corporate sponsors; chamber members with a website are not a random sample of all US Hispanic businesses.
- **What we did:** DNS-over-HTTPS queries only (NS, MX, A) on 25,499 generated variants, about 61 seconds; DMARC readings from the same sample's DNS measurement. Variants that did not resolve cleanly (111) are not counted. Labels shorter than 5 characters only got ending swaps.
- **Owner classification:** "own" = shares name servers, mail servers or IP with the original, or sits at a brand-protection registrar; "parked" = parking or for-sale name or mail servers. Same owner on different DNS counts as "different apparent owner", so 36.7% is an upper bound for hostile look-alikes.
- **What we publish:** aggregates only; no business or look-alike is named.
- Omona performs **defensive-only** reviews with written authorization from the system owner; it does not run penetration tests.

**Sources:** RFC 7489 (DMARC), RFC 7208 (SPF), RFC 7505 (null MX); Google Workspace Admin Help, *Advanced phishing and malware protection*; Microsoft Learn, *Set-ExternalInOutlook* and Defender for Office 365 anti-phishing policies; FBI IC3 *2025 Internet Crime Report* (April 2026); Omona's own measurement of Nov 30, 2026.
