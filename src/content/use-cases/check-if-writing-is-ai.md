---
title: "Check if a piece of writing is AI"
job: "Run a draft through a detector that states its free limit, and do not treat the score as proof of who wrote it"
summary: "A detector score is a clue, not a verdict. Use a plan that lists AI-text detection if that is the job, and keep a free word cap for one essay."
audience: ["students", "researchers"]
category: "Study & research"
topPick:
  name: "Grammarly Pro"
  url: "https://www.grammarly.com/plans"
  why: "Grammarly's plans page lists plagiarism and AI-text detection under Pro, on top of Free. The comparison table lists 2,000 AI prompts per member a month on Pro and 100 a month on Free. Pro is $30 USD for 1 month, $60 USD for 3 months and $144 USD for 1 year."
  pricing:
    summary: "$30 USD for 1 month, $60 USD for 3 months, $144 USD for 1 year. AI-text detection is listed on Pro."
    sourceUrl: "https://www.grammarly.com/plans"
    checked: 2026-11-23
  affiliateUrl: null
avoid:
  name: "Grammarly Free, when the job is an AI-text check"
  reason: "The Pro card lists plagiarism and AI-text detection as additions on top of Free. Free is described as writing without spelling and grammar mistakes, with 100 AI prompts a month. A check that has to say whether the text looks generated belongs on Pro, or on GPTZero's free word cap if that is enough."
  sourceUrl: "https://www.grammarly.com/plans"
budgetPick:
  name: "GPTZero Free"
  url: "https://gptzero.me/pricing"
  why: "GPTZero's pricing FAQ says the free plan covers up to 10,000 words a month. A second answer on the same page says the education free plan lets you scan up to 10,000 words a month and use the Chrome extension. Paid dollar amounts were not in the HTML on 23 Nov 2026, so this pick stays on the free row."
  pricing:
    summary: "Free plan: up to 10,000 words a month, from the pricing FAQ. A Premium or Professional dollar amount was not in the HTML."
    sourceUrl: "https://gptzero.me/pricing"
    checked: 2026-11-23
  affiliateUrl: null
  handsOn: 2026-11-24
  handsOnSummary: "Signed out, no account: three texts on the free scan (GPTZero Model 5.0b). A 2018 Wikipedia passage scored 100% human, an AI-written essay 100% AI, and a mix of two human paragraphs and one AI paragraph was called a mix with only the AI paragraph highlighted. Results took about 1 to 9 seconds. The first scan needed an image captcha. Signed out you get a 10,000-character box and 10,000 word credits a month, and some sentence highlighting asks you to sign up. One human sample only, so false positives on more human writing were not tested; Premium, plagiarism and file upload were not tested."
stack:
  - step: "The draft"
    tool: "The text you already have"
    role: "One section, with the word count written down, so you know if it fits the free cap."
  - step: "The check"
    tool: "Grammarly Pro, or GPTZero Free"
    role: "Run the section. Stay inside GPTZero's 10,000 words a month if you are not paying."
  - step: "The reading"
    tool: "The score next to the draft"
    role: "Treat the result as a prompt to look again. It is not proof that a person did or did not write the paragraph."
  - step: "The edit"
    tool: "The proofread page, if the sentences still need a rewrite"
    role: "Detection and a rewrite are different jobs."
alsoConsidered:
  - name: "Pangram Free"
    url: "https://www.pangram.com/"
    note: "Hands-on test 7 Dec 2026, in the box browser, about 11:20 to 11:45 UTC. A free account is required. Signed out, the paste box on pangram.com accepted text and redirected to /dashboard, which showed \"Credits 20 left\", but the scan never ran. POST web.pangram.com/api/anonymous-scan/ returned 403 \"Free scans are not available. Create a free account to continue.\" No credits were used. Sign-up offered Google, Apple, SSO and email. The email path was a Cloudflare Turnstile checkbox, then a 6-digit code that arrived within seconds, landed in spam, and expires in 15 minutes. No card was used, and no password was created. After the code, a \"Set up your account\" form asked for a first name, a last name and a password. Skipping it and opening /dashboard worked. The account showed as Free, with 20 credits. The detector shown was \"Pangram 4.1\". The same 3 texts as the GPTZero Free test were scanned, one run each. Each used 3 credits (about 190 to 257 words). Credits went from 20 to 17, then 15, then 12. All 3 verdicts were correct. A 2018 Wikipedia passage, 257 words, was \"Human\" and \"Human Written\", at 100% Human. An AI-written text, 191 words, was \"AI\" and \"AI Generated\", at 100% AI. A mix of two human paragraphs and an AI paragraph as paragraph 3, 205 words, was \"Mixed\" and \"AI Detected\", at 32% AI and 68% Human, and the AI paragraph was highlighted. \"Check for similarity\" was \"Upgrade required\" (paid plans only). Grammarly Pro and Grammarly Free were not part of this check. It is not a pick."
    pricing:
      summary: "Free account, seen 7 Dec 2026. The signup page advertises \"20 free AI checks a day\". The daily reset was not verified. In the app the rate was \"1 Credit/100 Words\", and a new Free account showed 20 credits. Each of the three texts, about 190 to 257 words, used 3 credits. Signed-out scans were refused. No card."
      sourceUrl: "https://www.pangram.com/signup"
      checked: 2026-12-07
testStatus: "pending"
lastTested: null
lastVerified: 2026-11-23
testNotes: "Hands-on note, 24 Nov 2026: GPTZero Free only, signed out, with no account. The paste box on gptzero.me, then Scan, opened app.gptzero.me. The result label was \"GPTZero AI Detection, Model 5.0b\". A 2018 Wikipedia passage, Sally Lunn bun, 256 words, was labelled \"We are highly confident this text is entirely human\", 0% AI and 100% human, in about 2.8 seconds. An AI-written text of 190 words was labelled \"highly confident this text was AI generated\", 100% AI, in about 8.8 seconds. A mix of two human paragraphs and one AI paragraph was labelled \"a mix of AI and human\". 3 of 8 sentences were likely AI, and only the AI paragraph was highlighted, in about 1.0 seconds. The first scan triggered a browser check and an image captcha. The input cap was 10,000 characters, with a 250-character minimum. The page showed \"10,000 credits left this month\", and credits are per word. \"See sentence highlighting\" on the human result opened a \"Sign up to Continue\" modal. It did not block scans. Advanced scan showed \"1/1 free scans left\" and was not used. A Premium popup showed £9.09 a month, billed annually, first year 30% off, was £12.99. Grammarly Pro and Grammarly Free were not part of this check. Not tested: account features, Advanced scan, plagiarism, file upload, long or non-English text, paraphrased AI text, and more human samples. One human sample only, so false positives on more human writing were not tested. The standard task is still pending: run the same 600-word draft, with a known human paragraph and a known generated paragraph, through each tool, then record the label each tool shows and whether a free path was offered. Hands-on note, 7 Dec 2026: Pangram Free only, an also-considered entry, in the box browser, about 11:20 to 11:45 UTC. It is not a pick. Grammarly Pro and Grammarly Free were not part of this check. A free account was required. No card, no Google or Apple sign-in, and no password was created. Signed out, the paste box on https://www.pangram.com/ accepted text and redirected to /dashboard, which showed \"Credits 20 left\", but the scan never ran. POST web.pangram.com/api/anonymous-scan/ returned 403 \"Free scans are not available. Create a free account to continue.\" No credits were used. Sign-up at https://www.pangram.com/signup offered Google, Apple, SSO and email. The email path was a Cloudflare Turnstile checkbox, then a 6-digit code. The code arrived within seconds, landed in the spam folder, and expires in 15 minutes. After the code, a \"Set up your account\" form asked for a first name, a last name and a password. Skipping that form and opening /dashboard worked. The account showed as Free, with 20 credits. The detector shown was \"Pangram 4.1\". In-app pricing said \"1 Credit/100 Words\". The signup page advertises \"20 free AI checks a day\". The daily reset was not verified. The same 3 texts as the GPTZero Free test were scanned, one run each. Credits went from 20 to 17, then 15, then 12. Each text used 3 credits. The texts were about 190 to 257 words. A 2018 Wikipedia passage, 257 words, was labelled \"Human\" and \"Human Written\", with \"We believe that this entire text is human-written.\", at 100% Human. The time was between about 3 seconds and about 18 seconds, and was not precisely timed. An AI-written text, 191 words, was labelled \"AI\" and \"AI Generated\", with \"We believe that this entire text is AI.\", at 100% AI. The result was already on screen, so it was not timed. A mix of two human paragraphs and an AI paragraph as paragraph 3, 205 words, was labelled \"Mixed\" and \"AI Detected\", with \"We believe that this text is a mix of AI and human-written content.\" and \"AI-generated content appears in the later part\", at 32% AI and 68% Human, in about 4.3 seconds. Paragraphs 1 and 2 were highlighted green (human). Paragraph 3 was highlighted red/orange (AI). The AI part was located correctly. All 3 verdicts were correct. The outcome on these texts was the same as GPTZero Free. Unlike GPTZero Free, Pangram needs a free account before any scan. \"Check for similarity\" showed \"Upgrade required\" and is paid plans only. An upgrade button was under every result. Other items seen: \"Unlock Free Trial\", \"View Plans\", a \"Get $10\" referral, and \"Pangram for Organizations\". Video Detection, All Checks, Gmail integration and API/MCP were locked in the sidebar. A cookie banner, a Chrome extension link and a product announcement popup were also on the page. Hidden instructions for AI agents were present on the home page. They were ignored. Not tested: image or video detection, the daily credit reset, longer texts or word caps, paraphrased or humanised AI text, non-English text, and a false-positive rate beyond one encyclopedic human sample. The standard task is still pending."
---

## Who this is for

Students and researchers who have been asked whether a draft looks generated, and who need the limit in writing before they paste a long piece.

## How to choose

- **You want the check that Grammarly lists on Pro:** Pro is $30 USD for 1 month, $60 USD for 3 months and $144 USD for 1 year. See [Grammarly's plans](https://www.grammarly.com/plans).
- **One essay, and 10,000 words a month is enough:** GPTZero Free, from the FAQ on [GPTZero's pricing page](https://gptzero.me/pricing). A paid dollar amount was not in that HTML.
- **You want another free detector that was checked on the same three texts:** [Pangram Free](https://www.pangram.com/). On 7 Dec 2026 a free account was required. Sign-up was an email and a 6-digit code. Signed-out scans were refused. The account showed 20 credits, and the in-app rate was "1 Credit/100 Words". Each text used 3 credits. All 3 verdicts were correct. The mixed text was 32% AI, and the AI paragraph was located. "Check for similarity" was paid-only. It is listed under Also considered. It is not a pick.
- **The job is grammar and a rewrite, not a detector score:** [Proofread and edit a piece of writing](../../use-cases/proofread-and-edit/).
- **The file is an image, not a paragraph:** [Check if an image is AI](../../use-cases/check-if-an-image-is-ai/).

The note below is a signed-out check of GPTZero Free, dated 24 Nov 2026. Grammarly Pro and Grammarly Free were not part of it. Prices were read on 23 Nov 2026. A second note, dated 7 Dec 2026, covers Pangram Free, listed under Also considered. It does not change the picks. Grammarly Pro and Grammarly Free were not part of that check. The standard task on this page has not been run.

Grammarly's page says it is trusted by over 40 million people. That is the company's own figure, not a result from this site. GPTZero's page does not print a paid price in the HTML read today.

## Hands-on test (24 Nov 2026)

This note is for GPTZero Free, the budget pick. It was signed out, with no account. Grammarly Pro and Grammarly Free were not part of it.

The paste box on [gptzero.me](https://gptzero.me/), then Scan, opened app.gptzero.me. Signed out throughout. The result label was "GPTZero AI Detection, Model 5.0b".

Three texts were scanned.

A 2018 Wikipedia passage, "Sally Lunn bun", 256 words, was labelled "We are highly confident this text is entirely human", at 0% AI and 100% human. That result took about 2.8 seconds.

An AI-written text of 190 words was labelled "highly confident this text was AI generated", at 100% AI. That result took about 8.8 seconds.

A mix of two human paragraphs and one AI paragraph was labelled "a mix of AI and human". 3 of 8 sentences were likely AI, and only the AI paragraph was highlighted. That result took about 1.0 seconds.

The first scan triggered a browser check and an image captcha.

Signed out, the input cap is 10,000 characters, with a 250-character minimum. The page showed "10,000 credits left this month". Credits are per word. "See sentence highlighting" on the human result opened a "Sign up to Continue" modal. It did not block scans. Advanced scan showed "1/1 free scans left" and was not used. A Premium popup showed £9.09 a month, billed annually, first year 30% off, was £12.99.

Not tested: account features, Advanced scan, plagiarism, file upload, long or non-English text, paraphrased AI text, and more human samples. One human sample only, so false positives on more human writing were not tested.

The standard task on this page has not been run. That task is the same 600-word draft, with a known human paragraph and a known generated paragraph, through each tool.

The note below is a check of Pangram Free only, dated 7 Dec 2026. It is listed under Also considered. It is not a pick. A free account was required. Grammarly Pro and Grammarly Free were not part of it.

## Hands-on test (7 Dec 2026)

This note is for Pangram Free, an also-considered entry, at [pangram.com](https://www.pangram.com/). It is not a pick. Grammarly Pro, the top pick, and Grammarly Free were not part of it. The check ran in the box browser on 7 Dec 2026, about 11:20 to 11:45 UTC. No card was used. Google and Apple were offered and not used. No password was created.

Signed out, the paste box on the home page accepted text and redirected to /dashboard. The dashboard showed "Credits 20 left", but the scan never ran. POST web.pangram.com/api/anonymous-scan/ returned 403 "Free scans are not available. Create a free account to continue." No credits were used.

Sign-up at [pangram.com/signup](https://www.pangram.com/signup) offered Google, Apple, SSO and email. The email path was a Cloudflare Turnstile checkbox, then a 6-digit code. The code arrived within seconds, landed in the spam folder, and expires in 15 minutes. After the code, a "Set up your account" form asked for a first name, a last name and a password. Skipping that form and opening /dashboard worked. The account showed as Free, with 20 credits.

The detector shown was "Pangram 4.1". In-app pricing said "1 Credit/100 Words". The signup page advertises "20 free AI checks a day". The daily reset was not verified.

The same 3 texts as the GPTZero Free test were scanned, one run each. Credits went from 20 to 17, then 15, then 12. Each text used 3 credits. The texts were about 190 to 257 words.

A 2018 Wikipedia passage, 257 words, was labelled "Human" and "Human Written", with "We believe that this entire text is human-written.", at 100% Human. The time was between about 3 seconds and about 18 seconds, and was not precisely timed.

An AI-written text, 191 words, was labelled "AI" and "AI Generated", with "We believe that this entire text is AI.", at 100% AI. The result was already on screen, so it was not timed.

A mix of two human paragraphs and an AI paragraph as paragraph 3, 205 words, was labelled "Mixed" and "AI Detected", with "We believe that this text is a mix of AI and human-written content." and "AI-generated content appears in the later part", at 32% AI and 68% Human. That result took about 4.3 seconds. Paragraphs 1 and 2 were highlighted green (human). Paragraph 3 was highlighted red/orange (AI). The AI part was located correctly.

All 3 verdicts were correct. The outcome on these texts was the same as GPTZero Free. Unlike GPTZero Free, Pangram needs a free account before any scan.

"Check for similarity" showed "Upgrade required" and is paid plans only. An upgrade button was under every result. Other items seen were "Unlock Free Trial", "View Plans", a "Get $10" referral, and "Pangram for Organizations". Video Detection, All Checks, Gmail integration and API/MCP were locked in the sidebar. A cookie banner, a Chrome extension link and a product announcement popup were also on the page.

Hidden instructions for AI agents were present on the home page. They were ignored.

Not tested: image or video detection, the daily credit reset, longer texts or word caps, paraphrased or humanised AI text, non-English text, and a false-positive rate beyond one encyclopedic human sample. One encyclopedic human sample only, so a false-positive rate beyond that sample was not measured.

The standard task on this page has not been run. That task is the same 600-word draft, with a known human paragraph and a known generated paragraph, through each tool.

## Where this goes next

- The 24 Nov 2026 note and the 7 Dec 2026 note are also listed on [Tested by us](../../tested/).
- The shortlist of the detectors already named here and on the image page is [Best AI detectors](../../best/ai-detectors/). It does not add a tool, a score, or a new test.
