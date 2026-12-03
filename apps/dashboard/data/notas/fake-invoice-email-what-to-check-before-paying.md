---
title: Fake invoice email: what to check before paying
description: An invoice scam email can look perfect. 7 checks before you pay, plus our data: 8 of 10 US Hispanic businesses leave a door open to fake invoices.
date: 2026-12-03
updated: 2026-12-03
tags: fake invoice email, invoice scam email, invoice fraud, invoice phishing, vendor email compromise, accounts payable
image: /blog/fake-invoice-email-what-to-check-before-paying/doors.svg
imageAlt: Of 596 US Hispanic businesses with email, 81.7% have at least one open door for a fake invoice in their name; 18.3% have both closed.
lang: en
alternate: facturas-falsas-como-saber-si-una-es-falsa
---

# Fake invoice email: 7 checks before you pay an invoice scam

**Short answer:** a fake invoice email looks like a normal bill from a supplier you know, with a new bank account. **In 8 of 10 US Hispanic businesses we measured (81.7% of 596, Nov 30, 2026), someone else can send an invoice that looks like theirs**. Same logo, same amount, same person. Your spam filter will not save you. What saves you is a habit, not a tool. **Before you pay a new account, call the supplier at a number you already had.** The 7 checks below take two minutes.

![How a fake invoice can reach you: 596 US Hispanic businesses with email](/blog/fake-invoice-email-what-to-check-before-paying/doors.svg)

## Why this matters now

The FBI (Federal Bureau of Investigation) counted **24,768 business email scam complaints in 2025**, with **$3.05 billion lost** ([IC3 2025 Internet Crime Report](https://www.ic3.gov/AnnualReport/Reports)). Most start with one email: "we changed banks, please pay this invoice to the new account". Invoices are easy to copy. A real one gets forwarded, scanned or seen in a hacked mailbox, and the scammer edits one line.

There are three doors a fake invoice can come through:

| Door | What you see | Does your email filter stop it? |
|---|---|---|
| 1. Their exact address, faked | `billing@yoursupplier.com` | Only if **the supplier** set up DMARC to block fakes |
| 2. A look-alike address | `billing@yoursuplier.com` (one letter off) | No. That domain is real and passes its own checks |
| 3. Their real mailbox, hacked | The real address, in the real thread | No. Everything checks out, because it is really them |

You cannot fix your suppliers' email. You can fix how your business pays.

## Our data: most suppliers leave a door open

We took the **596 email domains** of members of two US Hispanic chambers of commerce, in Fort Worth, Texas, and New Jersey. For each business, we checked whether doors 1 and 2 are open from the outside.

| Door (596 businesses) | Businesses | Share |
|---|---|---|
| Door 1: their exact address can be faked (no DMARC, or DMARC that only watches) | 379 | **63.6%** |
| Door 2: a one-letter look-alike of their name is registered by someone else and takes email | 219 | 36.7% |
| **At least one of the two doors open** | 487 | **81.7%** |
| Both doors closed | 109 | 18.3% |

By trade, at least one door was open in **88.4% of 69 construction contractors**. It was **88.5% of 26 real estate and moving businesses** and **79.8% of 84 finance and insurance firms**. In the trades that pay suppliers by wire or ACH bank transfer (128 businesses), it was **87.5%**.

And the **18.3% with both doors closed** can still be hit through door 3. Nobody can see a hacked mailbox from the outside.

## The 7 checks before you pay

1. **New bank account? Stop.** Any change of account, by email, PDF or phone call you did not start, is treated as suspect. No exceptions for "urgent".
2. **Call a number you already had.** Use the phone number from your records, an old invoice or the contract. Never the number in the email or the PDF.
3. **Read the sender's address letter by letter.** Look for a missing or doubled letter, `rn` instead of `m`, `l` instead of `1`, or `.co` instead of `.com`.
4. **Check the reply-to.** Hit reply and look at where it goes. A different address than the sender is a warning sign.
5. **Compare with the last real invoice.** Same invoice number format? Same purchase order? Same amount for the same job? A new "remit to" line is the classic edit.
6. **Two people approve new payees.** The person who gets the email is not the person who approves the new account.
7. **The first payment to a new account waits 24 hours.** Real suppliers can wait one day. Scammers push for today.

Put one line on your own invoices too: **"Our bank details never change by email. Call us to confirm."** It protects your customers from fakes sent in your name.

## Already paid a fake invoice?

1. **Call your bank right now** and ask for a recall of the wire or ACH. Minutes matter. In 2025 the FBI's Recovery Asset Team froze **58%** of the money in the cases it worked.
2. **File at [ic3.gov](https://www.ic3.gov)** with the amount, date, bank and account details.
3. **Warn the real supplier by phone**, not by replying to the fake. Their mailbox may be hacked (door 3).
4. Change the password of whoever received it and turn on two-step login.

## Close the doors on your own side

Doors 1 and 2 also exist for **your** business: someone can send invoices to your customers in your name.

- See in two seconds whether your address can be faked with our free [DMARC and SPF checker](/en/dmarc-spf-checker).
- Look-alike addresses and the settings that catch them: [how to stop email spoofing](/blog/how-to-stop-email-spoofing-lookalike-domains).
- The full wire and ACH playbook: [wire fraud and ACH fraud guide](/blog/wire-fraud-ach-fraud-small-business).

Want it done for you? The [Wire Fraud Protection Kit](/en/wire-fraud-protection-kit) costs USD 199, one time. It brings the exact email records for your provider and the plan to block fakes of your address. It also brings this callback rule, written in Spanish and English for your team. Questions first? Write to [victor@omona.tech](mailto:victor@omona.tech).

## Method and limits

- **Sample:** 596 member domains with mail servers from the public directories of the Fort Worth Hispanic Chamber (TX) and the Statewide Hispanic Chamber of Commerce of New Jersey; government, education and bank domains excluded. Chamber members with a website are not a random sample of all US Hispanic businesses.
- **Door 1:** DMARC absent or at `p=none`, read from the same sample's DNS measurement (Nov 26, 2026).
- **Door 2:** a variant one character away from the name (missing, doubled or swapped letter, look-alike characters), not counting a different ending, whose DNS is not the business's own and whose mail servers accept email. Different DNS does not prove a scammer: **36.7% is an upper bound.** Details in [our look-alike study](/blog/how-to-stop-email-spoofing-lookalike-domains).
- **Door 3** cannot be measured from outside and is not in the numbers.
- No new traffic: this is a re-reading of our Nov 30 DNS measurement. We publish aggregates only and name no business.
- Omona does **defensive-only** work, with written permission from the owner of the system.

**Sources:** FBI IC3 *2025 Internet Crime Report* (April 2026); RFC 7489 (DMARC); Omona's own measurement of Nov 30, 2026.
