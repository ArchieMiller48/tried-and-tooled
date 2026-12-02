---
title: "Grammarly pricing (2026): is Grammarly free?"
summary: "Free is $0 USD/month. Pro shows $12 struck through and a 14-day trial at $0.00. Plan data lists $30, $60 and $144. Checked 2 Dec 2026. Not a hands-on test."
targetQuery: "is grammarly free"
secondaryQueries:
  - "grammarly pricing"
  - "grammarly pro price"
parent: "proofread-and-edit"
testStatus: "pending"
lastTested: null
lastVerified: 2026-12-02
tool:
  name: "Grammarly"
  url: "https://www.grammarly.com/plans"
  affiliateUrl: null
plans:
  - name: "Free"
    price: "$0 USD/month"
    includes: "The rendered card says Write without spelling and grammar mistakes, then $0 USD / month. The button says Create account. The card lists writing without mistakes, seeing your writing tone, and 100 AI prompts. The comparison table lists Detect AI generated text and plagiarism as unavailable on Free."
    sourceUrl: "https://www.grammarly.com/plans"
    checked: 2026-12-02
  - name: "Pro, as the card shows it"
    price: "$12 USD struck through, and a 14-day trial at $0.00"
    includes: "The rendered price uses a line-through. The tag says Try for free. The lines under it say Email reminder 2 days before trial ends and $0 payment today. The button says Try 14 days for $0.00, and its accessible name is Try Grammarly Pro free for 14 days. The card does not print per month or billed annually next to the $12. It lists plagiarism and AI-text detection, full-sentence rewrites, and 2,000 AI prompts."
    sourceUrl: "https://www.grammarly.com/plans"
    checked: 2026-12-02
  - name: "Monthly"
    price: "$30 USD for 1 month"
    includes: "Plan data in the page HTML. The object title is Monthly, the description is 1-month Grammarly Subscription, and price, regularPrice and renewalPrice are 30 USD. periodMonths is 1. hasTrial is false and trialDays is 0."
    sourceUrl: "https://www.grammarly.com/plans"
    checked: 2026-12-02
  - name: "Quarterly"
    price: "$60 USD for 3 months"
    includes: "Plan data in the same HTML. Title Quarterly, description 3-month Grammarly Subscription, price 60 USD, periodMonths 3. hasTrial is false and trialDays is 0."
    sourceUrl: "https://www.grammarly.com/plans"
    checked: 2026-12-02
  - name: "Annual"
    price: "$144 USD for 1 year"
    includes: "Plan data in the same HTML. Title Annual, description 1-year Grammarly Subscription, price 144 USD, periodMonths 12. hasTrial is false and trialDays is 0."
    sourceUrl: "https://www.grammarly.com/plans"
    checked: 2026-12-02
  - name: "Enterprise"
    price: "No dollar amount"
    includes: "The card says Contact Sales. The description says Grammarly is available through Superhuman Go. It lists proactive AI, dedicated support, BYOK encryption, custom roles and data loss prevention. No USD amount is printed."
    sourceUrl: "https://www.grammarly.com/plans"
    checked: 2026-12-02
verdicts:
  - situation: "You want to know if Grammarly is free."
    guidance: "The Free card is $0 USD/month. It does not list AI-text detection. The comparison table marks Detect AI generated text unavailable on Free and available on Pro. The 19 Nov 2026 note was a signed-out grammar check on Free, not a purchase and not a detector test."
  - situation: "You want the Pro price the card shows."
    guidance: "The rendered card shows $12 USD with a line through it, and a 14-day trial at $0.00, with $0 payment today. It does not print a billing period next to the $12. The button is the trial, not a printed subscription total."
  - situation: "You want the subscription amounts in the page data."
    guidance: "The plan data lists Monthly at $30 USD, Quarterly at $60 USD and Annual at $144 USD. Each of those objects says hasTrial false and trialDays 0. That disagrees with the 14-day button. This page quotes both and does not decide which one a checkout charges."
  - situation: "The job is a detector score, not a rewrite."
    guidance: "Use the writing-check page. Detection is listed on Pro, not on Free. Pro has not been scanned here. GPTZero Free is the text tool with a hands-on note, and that note did not include Grammarly."
faqs:
  - question: "Is Grammarly free?"
    answer: "Yes. On 2 Dec 2026 the rendered Free card on grammarly.com/plans says $0 USD / month. The button says Create account. AI-text detection and plagiarism are marked unavailable on Free and available on Pro. The 19 Nov note used the signed-out grammar check, not this plans page, and it did not buy Pro. This is not a hands-on test of the paid plans."
  - question: "What is Grammarly pricing?"
    answer: "On 2 Dec 2026 the rendered Pro card shows $12 USD with a line through it, a 14-day trial at $0.00, and $0 payment today. It does not print per month beside the $12. Plan data in the same HTML lists $30 USD for 1 month, $60 USD for 3 months and $144 USD for 1 year, with hasTrial false. Enterprise has no dollar amount. This page does not collapse those into one Pro price."
  - question: "Does Grammarly Pro include an AI detector?"
    answer: "The plans table lists Detect AI generated text as unavailable on Free and available on Pro and Enterprise. The Pro card also says Detect plagiarism and AI generated text. That is the vendor's feature list. This site has not run a draft through Grammarly's detector. The only Grammarly hands-on note is the 19 Nov signed-out grammar check."
  - question: "Has Grammarly's pricing been hands-on tested?"
    answer: "No. This page is pending a hands-on test of the plans. The 19 Nov 2026 note is Grammarly Free, signed out, on the grammar-check page. It showed only the first fix, silently cut a post to 709 characters, and offered no rewrite. A free account, the extension, the desktop app and Pro were not part of it. It was not a check of the $12 card or the $30 plan data."
---

Prices checked 2 Dec 2026. Prices are in US dollars, as the plans page prints them. Nothing here is converted to pounds. The rendered card and the plan data do not say the same thing about Pro. Both are quoted. This page does not decide which amount a checkout charges, and it does not divide $144 by 12 to explain the $12.

## The card and the plan data

Fetched from grammarly.com/plans on 2 Dec 2026. The page heading is "Try Pro for $0 today".

The Free card, after the page script runs, shows $0, USD, and / month. The button says Create account. The comparison table gives Free 100 prompts / month. Pro is 2,000 prompts / member / month. Enterprise is unlimited prompts / member / month.

The Pro card shows $12 with a line through it, then USD, then a Try for free tag. Under that, the text is "Email reminder 2 days before trial ends." and "$0 payment today". The button says "Try 14 days for $0.00". The card lists, among other lines, rewrite full sentences, detect plagiarism and AI generated text, and generate text with 2,000 AI prompts. It does not print "per month" or "billed annually" next to the $12.

The plan data in the HTML is a fallback list of three subscriptions:

- Monthly, $30 USD, periodMonths 1, hasTrial false, trialDays 0.
- Quarterly, $60 USD, periodMonths 3, hasTrial false, trialDays 0.
- Annual, $144 USD, periodMonths 12, hasTrial false, trialDays 0.

A 14-day button and a plan object with trialDays 0 are both on the page. This page does not drop either one.

Enterprise's button says Contact Sales. No USD figure is printed for it.

The plans page says it is trusted by over 40 million people and 50,000 organizations. That is Grammarly's own figure, not a result from this site.

## The 19 Nov note

The proofread page's Grammarly Free note, unchanged, is dated 19 Nov 2026. Signed out, with no account, on the grammar-check page. A 247-character email showed 9 underlines, and only the first fix could be read. A 618-word post was silently cut to 709 characters. No rewrite appeared. Pro was not part of it. That note does not confirm the $12, the $30, or the AI-text detection row.

Pending hands-on test of Pro. The parent page is [Proofread and edit a piece of writing](../../use-cases/proofread-and-edit/). The text-detector job is [Check if a piece of writing is AI](../../use-cases/check-if-writing-is-ai/), and the shortlist is [Best AI detectors](../../best/ai-detectors/). [Grammarly vs LanguageTool](../../compare/grammarly-vs-languagetool/) still quotes the 16 Nov 2026 read. It was not rewritten for this page.

Source, fetched 2 Dec 2026: [grammarly.com/plans](https://www.grammarly.com/plans).
