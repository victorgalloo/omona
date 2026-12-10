---
title: How to Get Your Business on ChatGPT (2026)
description: Claim your business in ChatGPT Business Hub, then fix the listings ChatGPT reads (Yelp, Bing) and your website. Data from 596 Hispanic-owned US businesses.
date: 2026-11-30
updated: 2026-11-30
tags: how to get my business on chatgpt, seo for chatgpt, how to rank on chatgpt, chatgpt business hub, local business schema, hispanic-owned small business
image: /blog/how-to-get-your-business-on-chatgpt/listings-linked-from-homepage.svg
imageAlt: Of 596 Hispanic-owned US business homepages, 62.2% link to Facebook, 16.3% to Google Maps, 15.9% declare name, address and phone in structured data, 2.3% link to Yelp, 0.2% to Bing and none to Apple Maps
lang: en
alternate: como-aparecer-en-chatgpt-negocio
---

# How to get your business on ChatGPT: claim it in Business Hub, then fix what ChatGPT actually reads

**Short answer:** since November 10, 2026 you can claim your business inside ChatGPT through **Business Hub** (sidebar → Business Hub → search your name → verify by phone, business email, website domain or Shopify). Claiming alone does not make ChatGPT recommend you: OpenAI says so in writing. What decides it is what ChatGPT reads about you, and for local businesses that is mostly **your website, Yelp and Bing**, not your Google Business Profile. We checked the homepages of **596 Hispanic-owned businesses in the US**: only **2.5%** link to a listing outside Google (Yelp, Bing or Apple Maps), and **15.9%** declare name, address and phone in structured data.

![What 596 Hispanic-owned US business homepages link to](/blog/how-to-get-your-business-on-chatgpt/listings-linked-from-homepage.svg)

## 1. Why your Google Business Profile is not enough for ChatGPT

BrightLocal analyzed **200,085 local searches** and **1.9 million AI citations** across ChatGPT, Google AI Mode and AI Overviews ([study](https://www.brightlocal.com/research/local-ai-visibility-study/)). Three findings matter for a small business:

- Google Business Profile is the top source for Google's own AI, but it is **"hardly used by ChatGPT"**. ChatGPT's relationships with **Yelp and Bing** make it surface different businesses: it overlaps only **19–20%** with Google's AI answers.
- **Yelp** showed up as a source for **84.65%** of the tracked business locations.
- Your own site still counts: **93%** of the domains cited were business websites, and they made up **42%** of all citations.

So the order is: claim the ChatGPT profile, then make the listings ChatGPT reads and your website say the same thing.

## 2. Step by step: claim your business in ChatGPT Business Hub

From OpenAI's [announcement](https://openai.com/index/introducing-businesses-chatgpt/) and its [help article](https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt):

1. **Sign in to ChatGPT and open Business Hub** from the sidebar. Search your business by name and pick the listing that matches.
2. **Verify your connection** with one of the methods shown: business phone (text or automated call), business email, **website domain** (a TXT record in your DNS, useful if the public phone goes to a front desk) or Shopify.
3. **Wait for approval.** OpenAI reviews the claim and emails you.
4. **Verify your identity with Persona.** Without it you cannot publish changes, see insights or get the blue check. Have a government ID and your business registration at hand.
5. **Fix your details**: the name customers know you by, legal name in its own field, address, phone, hours, website.

What you get: mentions and website clicks. For a local business, OpenAI counts a mention when ChatGPT shows a result for your location, even if nobody opens it.

Three things to know before you start:

- **Local stores and restaurants can currently claim only an existing US listing.** If ChatGPT does not have you, you cannot add yourself yet (online businesses can). That is one more reason to be on Yelp and Bing: that is where the listing comes from.
- **"Claiming a profile or disputing ownership doesn't change its visibility in ChatGPT."** It is OpenAI's sentence. Claiming is for accuracy and data, not ranking.
- **Business Agents** (the chat inside your profile) are only for eligible ecommerce and online service businesses in the US for now.

## 3. The listings ChatGPT reads: Bing, Yelp, Apple

| Listing | Where | Why |
|---|---|---|
| Bing Places | [bingplaces.com](https://www.bingplaces.com/) | One of the two sources BrightLocal ties to ChatGPT. You can import your Google Business Profile instead of typing it again |
| Yelp for Business | [biz.yelp.com](https://biz.yelp.com/) | Source for 84.65% of the locations in the BrightLocal study. Claiming the page is free |
| Apple Business Connect | [businessconnect.apple.com](https://businessconnect.apple.com/) | Apple Maps and Siri. Free |
| Bing Webmaster Tools | [bing.com/webmasters](https://www.bing.com/webmasters/) | Submit your sitemap so Bing, and through it ChatGPT, finds your pages |

Use the **exact same name, address and phone** in all of them, written the same way. If one says "Suite 200" and another "Ste. 200", fix it now: assistants cross-check sources to decide that two records are the same business.

## 4. What we measured: 596 homepages, 1 GET each

On November 30, 2026 we read the homepage of every active member site in two public Hispanic chamber directories (Fort Worth, TX and New Jersey): **651 domains, 596 readable**. One passive request per site, no forms, no hidden paths, 0 AI tokens. We looked at the links in the server HTML and at the structured data.

| What the homepage has | Sites | Share |
|---|---|---|
| Link to Facebook | 371 | 62.2% |
| Clickable phone (`tel:`) | 269 | 45.1% |
| Link to Google Maps (profile or address) | 97 | 16.3% |
| Name + address + phone in structured data | 95 | 15.9% |
| Link to Yelp | 14 | 2.3% |
| Link to BBB | 14 | 2.3% |
| Structured data `sameAs` pointing to a listing | 14 | 2.3% |
| Link to Bing | 1 | 0.2% |
| Link to Apple Maps | 0 | 0% |
| **No link to any listing** | 491 | **82.4%** |

By industry, links to a listing outside Google stay under 11% everywhere: restaurants 10.3% (n = 29), health care 6.7% (n = 30), professional services 4.7% (n = 64), finance and insurance 2.3% (n = 88), construction 1.3% (n = 76).

Reading: the profile owners care about (Facebook) is the one Google's AI leans on; the ones ChatGPT reads are almost invisible from their own sites.

## 5. Tie it together on your website (copy this)

Put the listings in your footer and declare them in structured data, so any assistant that reads your site can confirm the listings are you. One block, in your site's `<head>`:

```json
{
  "@context": "https://schema.org",
  "@type": "Plumber",
  "name": "Ruiz Plumbing",
  "url": "https://example.com/",
  "telephone": "+1-817-555-0100",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "100 Main St, Suite 200",
    "addressLocality": "Fort Worth",
    "addressRegion": "TX",
    "postalCode": "76102",
    "addressCountry": "US"
  },
  "areaServed": "Fort Worth, TX",
  "knowsLanguage": ["es", "en"],
  "openingHours": "Mo-Fr 08:00-18:00",
  "sameAs": [
    "https://www.yelp.com/biz/ruiz-plumbing-fort-worth",
    "https://maps.app.goo.gl/your-profile",
    "https://www.facebook.com/ruizplumbing"
  ]
}
```

Use your industry's type (`Dentist`, `Attorney`, `AccountingService`, `InsuranceAgency`, `HomeAndConstructionBusiness`…) or `LocalBusiness` if none fits. `knowsLanguage` is how you say "we serve in Spanish and English" in a way a machine reads.

Then check the rest of your site with the [free AI visibility checker](/en/ai-visibility-checker): 10 controls (robots.txt, titles, structured data, text without JavaScript) in about 2 seconds.

## 6. Then check what ChatGPT says about you

Ask ChatGPT, with search on, the two or three questions a customer would ask, in Spanish and in English ("bilingual plumber in Fort Worth open Saturday"). Write down who it names and which pages it links. Repeat monthly with the same questions: BrightLocal found the list changes between runs, but a business that appears once comes back about half the time. Measure frequency, not a fixed rank.

If you would rather receive the files written for your business, the [Bilingual AI Visibility Fix Kit](/en/ai-visibility-fix-kit) (AI search optimization, USD 149 one time) brings the structured data, titles, FAQs and llms.txt in Spanish and English. To see the whole service, step by step and with prices, see our [AI SEO agency for Hispanic-owned businesses](/en/ai-seo-agency) page.

## 7. Limits of this measurement

- It is a **floor**: links painted with JavaScript are not in the server HTML and we do not see them.
- It reads **homepages only**. A business can link Yelp from its contact page.
- The sample is **chamber members in two regions** (Texas and New Jersey), not every Hispanic-owned business in the US.
- "Google Maps" counts links to the profile and to a map of the address; we did not tell them apart.
- We publish aggregates only. The per-business detail stays private.

## Frequently asked questions

**How do I get my business on ChatGPT?** Claim it in Business Hub (ChatGPT sidebar), verify by phone, email, domain or Shopify, and complete identity verification with Persona. Then make sure Bing Places, Yelp and your website show the same name, address and phone.

**Is ChatGPT Business Hub free?** OpenAI says you do not need an ads account or a ChatGPT Enterprise plan to claim an eligible business. Sponsored placements are a separate, paid option.

**Will claiming my business make ChatGPT recommend it?** No. OpenAI: claiming "doesn't change its visibility in ChatGPT". It makes your data accurate and gives you mentions and clicks.

**Does ChatGPT use my Google Business Profile?** Barely, per BrightLocal's study of 200,085 local searches. It leans on Yelp and Bing. Google's own AI does use the profile, so keep it too.

**Can my local business be added if ChatGPT does not have it?** Not yet: local stores and restaurants can only claim an existing US listing. Getting on Bing Places and Yelp is the practical way to be in the pool.

**What is SEO for ChatGPT?** The same basics as Google, plus being consistent in the places ChatGPT reads. SEO is Google; GEO is the AI assistants. Related: [which pages ChatGPT cites when an owner asks who can rank them](/blog/seo-hispanic-businesses-what-chatgpt-cites).

More on [SEO + GEO positioning at Omona](/#posicionamiento). Contact: [victor@omona.tech](mailto:victor@omona.tech). Spanish version: [Cómo aparecer en ChatGPT con tu negocio](/blog/como-aparecer-en-chatgpt-negocio).
