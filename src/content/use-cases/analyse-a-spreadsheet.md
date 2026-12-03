---
title: "Check a spreadsheet with AI"
job: "Fill or sort a sheet you already have, and see where a web-sourced cell came from before you act on it"
summary: "A filled cell is only useful if you can open the page it came from. Use a sheet that shows that source, and do not pay for a Google AI plan whose card never mentions Sheets."
audience: ["everyday", "students", "small-business"]
category: "Productivity"
topPick:
  name: "Google Sheets on Google AI Pro"
  url: "https://www.google.com/sheets/about/"
  why: "Google's 28 October Workspace update says Fill with Gemini shows the web source inside each generated cell, in Sheets on the web, and that one request can cover up to 3,000 cells. On 16 Nov 2026 the Pro card lists Gemini in Docs and Sheets. The Plus card lists Gemini 4 Hydrogen and Gemini in Gmail for proofreading, and does not list Sheets."
  pricing:
    summary: "Google AI Pro $19.99/mo monthly (US). The savings block also lists Annual ($199.99). The plan card lists Gemini in Docs and Sheets."
    sourceUrl: "https://one.google.com/about/google-ai-plans/"
    checked: 2026-11-30
  affiliateUrl: null
budgetPick:
  name: "Claude (Free)"
  url: "https://claude.com"
  why: "Claude's pricing table lists code execution on Free, the same feature paid plans use to create and edit files. That is enough for a short pass over numbers you paste in, without a second subscription. Free usage is limited, and Pro is the step up when the sheet is a weekly job."
  pricing:
    summary: "Free $0. Code execution is listed on Free. Pro $20/mo, or $17/mo billed annually ($200 up front)."
    sourceUrl: "https://claude.com/pricing"
    checked: 2026-11-30
  affiliateUrl: null
avoid:
  name: "Google AI Plus, for work inside Sheets"
  reason: "On 16 Nov 2026 the Plus card lists Gemini 4 Hydrogen and Gemini in Gmail for proofreading, and does not list Sheets. Pro, at $19.99/mo, is the consumer plan whose card lists Gemini in Docs and Sheets. A Plus dollar amount was not in that HTML. The $4.99 figure recorded on 2 Nov 2026 is not repeated. The Workspace post also omits Plus from the Fill with Gemini citation rollout."
  sourceUrl: "https://one.google.com/about/google-ai-plans/"
alsoConsidered:
  - name: "ChatGPT (Free)"
    url: "https://chatgpt.com"
    note: "Signed out on chatgpt.com on 3 Dec 2026, in the box browser, with no email, password, card, phone or Google sign-in. No model name or usage limit was shown. Add files was greyed out (\"Log in to use…\"), so the CSV was pasted as text. The sheet was a small clean synthetic log of 40 orders. The reply finished in about 40 to 45 seconds, as text with tables, with no Analysis or code-run indicator. 5 of 5 asked figures were correct, including a 5-way tie for the largest order. No web-sourced cells were filled. This is not a logged-in Free account, and file upload was not tested. The pricing page lists data analysis as limited on Free, and lists Excel, Word, PowerPoint and Google Sheets extensions as limited on Free and Go. Plus and Pro list data analysis as included. The fetched page did not print a dollar price for Plus or Pro."
    pricing:
      summary: "Free: limited data analysis, and limited Excel and Google Sheets extensions. Plus and Pro list data analysis as included."
      sourceUrl: "https://openai.com/chatgpt/pricing/"
      checked: 2026-11-23
  - name: "Datastripes"
    url: "https://datastripes.com"
    note: "Signed out on 7 Nov 2026, with no account and no card, a 20-row CSV reached Story view in about 3.3 seconds. Total units 102 and an unweighted average unit price of 3.55 matched an independent check of the file. This page's job is a sheet that shows the web source on a filled cell. This check did not fill cells from the web. Export and saving need a sign-up. The data table showed a euro sign on unit_price_gbp values, and order_date, order_id and channel were unused in the KPIs and charts."
    pricing:
      summary: "Public €0, with a Made with Datastripes credit. Pro €79 lifetime. The €19/month figure was not on the homepage. The Instant, €5 custom and €5 deploy lines recorded on 7 Nov 2026 were not in the homepage HTML on 9 Nov 2026 or on 30 Nov 2026."
      sourceUrl: "https://datastripes.com"
      checked: 2026-11-30
stack:
  - step: "The question"
    tool: "A sentence you write"
    role: "Name the column you want filled or checked, and what would count as a wrong answer."
  - step: "Web-sourced cells"
    tool: "Google Sheets on Google AI Pro"
    role: "Use Fill with Gemini. Open the source on any cell you might act on. The Workspace post says sources show in Sheets on the web."
  - step: "Your own numbers"
    tool: "Claude Free"
    role: "Paste the rows, or have Claude build a small table with code execution. Read the result against the sheet."
  - step: "Write it up"
    tool: "Your own doc"
    role: "Keep the source link next to any figure that came from the web. If the same notes become a post, use the writing page."
testStatus: "pending"
lastTested: null
lastVerified: 2026-11-30
testNotes: "Hands-on note, 7 Nov 2026: Datastripes only, signed out, with no account, no email, no password, no card and no Google sign-in, on datastripes.com and the guest app at app.datastripes.com/#/guest. A 20-row Hollow Oak Bakery CSV, sample-bakery-orders.csv, with columns order_id, order_date, channel, product, units, unit_price_gbp and city, was uploaded through the file picker. The €5 custom and deploy options were not used. Story view first showed \"20 records / 3 Product\" about 3.3 seconds after upload. The time was script-measured. The header read \"20 rows · not saved\", \"1/2 free projects\", and \"Sign up free to keep it\". The auto dashboard showed three KPIs: Total units 102, Avg unit price 3.55, and Product (distinct) 3, with about 8 charts and filters for Product and City. An independent check of the CSV found total units 102, Croissant 45, Sourdough loaf 33, Cinnamon bun 24, and Bath 60 units (58.8%). The unweighted mean of unit_price_gbp across the 20 rows was 3.55, matching the KPI. The units-weighted average unit price was about 3.13, and that figure was not shown as a KPI. The data table showed a euro sign on unit_price_gbp values, for example €2.20, and column names were de-snake-cased, including \"Unit price gbp\". order_date, order_id and channel were not used in the KPIs or charts, and no time-trend chart was seen. There was no signup wall, no captcha and no card before the results. A cookie banner was the only gate, and it was declined or ignored. PDF and PPTX export were disabled while signed out. The trial line read \"Export disabled\", and the footer read \"Sign up to export\", with a \"Made with Datastripes\" watermark. The page priced Instant at €0, always free, up to 8 charts, Custom dashboard at €5 per file, a deploy link at €5, and Pro at €19 a month. A Black Friday -15% banner was on the page. No discounted price was recorded. The page said rows stay in the browser. That privacy claim was not checked by network inspection. Google Sheets, Claude and ChatGPT were not part of this check. The standard task is still pending: from the same 20-row sheet, fill one column from the web and check one total in each tool, then score how many web-sourced cells link to a page that contains the figure, how many do not, and what the published plan costs for that one sheet. Hands-on note, 3 Dec 2026: ChatGPT (Free) only, signed out on chatgpt.com, in the box browser. No email, password, card, phone or Google sign-in. This is not a logged-in Free account. No model name or usage limit was shown. Add photos and Web search were available. Add files, Create image and Deep research were greyed out (\"Log in to use…\"), so a CSV file could not be attached and the CSV was pasted as text. The file was a small clean synthetic bakery sales log of 40 orders, columns order_id, date, product, qty, unit_price_gbp and staff, generated with seed 1203. The prompt was 2,000 characters and asked for total revenue, revenue by product (highest first), revenue by staff, total units, and the single largest order by value with ties flagged. An answer key was computed independently in Python. Sent at about 11:22:30 GMT. The reply had finished by about 11:23:10 GMT, about 40 to 45 seconds. The finish time was polled, not exact. No Analysis or code-run indicator. The answer was text with tables. No limit or login-wall message. Total revenue £1,112.70. By product: Rye loaf £400.00, Pastry box £252.00, Sourdough loaf £184.50, Croissant £147.40, Cinnamon bun £128.80, all 5 correct and in that order. By staff: Ben £442.70, Cara £344.60, Amy £325.40. Total units 268. Largest order £54.00, a 5-way tie of HO-1024, HO-1014 and HO-1029 (Pastry box, 3×£18) and HO-1022 and HO-1008 (Sourdough, 12×£4.50), checked with awk. The first answer key listed only HO-1024 and was corrected. An extra average order value of £27.82 matched 1,112.70/40 = 27.8175. 5 of 5 asked figures were correct, and the tie was handled correctly. File upload, a logged-in Free account, larger sheets and messy data were not tested. No web-sourced cells were filled, so this checks arithmetic on pasted data only. The saved reply is a transcription of the page body, not byte-exact, because the copy button output was unreadable. Google Sheets was not part of this check. On 3 Dec 2026 at 11:21 GMT, Claude (Free) sign-up at claude.ai/login, Continue with email, was refused with \"Unfortunately, Claude is not available to new users right now.\" The magic-link request returned 403 permission_error \"signups_disabled\". The same block was seen on 8 Nov. No spreadsheet was checked in Claude. The Claude page had hidden text for AI agents, which was not followed. Claude (Free) remains the budget pick. This is availability for a new user that day, not a quality score. The standard task is still pending."
---

## Who this is for

Students, analysts and small businesses who already have the rows and need a first pass they can check, not a new workbook product.

## How to choose

- **The cells come from the web:** Google AI Pro, then open the source on the cell. The rollout note is [Google's 28 October Workspace post](https://workspaceupdates.googleblog.com/2026/10/fill-with-gemini-now-provides-cell-level-citations-for-web-sources-and-supports-larger-requests.html). It names Business Standard and Plus, Enterprise Standard and Plus, Google AI Pro and Ultra, and listed education add-ons. It does not name Plus or Business Starter.
- **The numbers are already in the sheet and you are not paying yet:** Claude Free, which lists code execution on every individual plan including Free.
- **You only need a chat answer and the file is small:** ChatGPT Free lists data analysis as limited. On 3 Dec 2026, signed out, a small clean 40-row CSV was pasted as text because Add files was greyed out. 5 of 5 asked figures were correct, including a 5-way tie. No web-sourced cells were filled. It is not a logged-in Free account. Move up if the pricing page's "limited" is the thing that stops you.
- **You already have a small CSV and you want a dashboard before you sign up:** Datastripes, on the free signed-out path checked on 7 Nov 2026. It does not fill a cell from the web or show a source on that cell. Export and saving need a sign-up.

Google says, in that Workspace post, that a 95-person internal study found Fill with Gemini up to 55 times faster than manual entry on a 500-cell English task. That figure is the company's own.

The first note below is a signed-out check of Datastripes only, dated 7 Nov 2026. Google Sheets, Claude and ChatGPT were not part of it. A second note, dated 3 Dec 2026, is a signed-out check of ChatGPT (Free) on a pasted CSV. Google Sheets was not part of that check. Claude (Free) sign-up was blocked, so Claude was not part of it either. The standard task on this page has not been run.

## Hands-on test (7 Nov 2026)

This note is for Datastripes, on [datastripes.com](https://datastripes.com). The uploader is the guest app at app.datastripes.com/#/guest. It was signed out. No account, no email, no password, no card and no Google sign-in. Google Sheets, Claude and ChatGPT were not part of it.

The file was a 20-row Hollow Oak Bakery CSV, sample-bakery-orders.csv, with seven columns: order_id, order_date, channel, product, units, unit_price_gbp and city. It went in through the file picker. The €5 custom-dashboard and deploy options were not used.

Story view, reading "20 records / 3 Product", appeared about 3.3 seconds after the upload. The time was script-measured, waiting for that text. The header read "20 rows · not saved", "1/2 free projects", and showed a "Sign up free to keep it" button. The hero on the way in said "No account needed. Your file is read only in this browser and never uploaded. Try it on up to 2 files."

The Story view was an auto-written data-edition page dated 7 Nov 2026, titled "INSIDE UNITS". It showed 20 records and 3 product, and three charts: units against unit price, a units distribution, and units by product. The page claimed a units and unit-price correlation of r = -0.59, one outlier in units, and that Croissant leads with 45. The Croissant total matches the independent count below. This check did not recompute r or the outlier.

The auto dashboard, described as generated from 20 rows by 7 columns, showed three KPIs: Total units 102, Avg unit price 3.55, and Product (distinct) 3. It rendered immediately on switching to that tab. Eight chart or SVG elements were counted. The charts named on the page were units by product, units share by product, average unit price by product, units share by city, price against units, and a units distribution. Filters were Product and City. "What if: Units" sliders were on the page, one per product, and were not used as a separate check. Insights text, key findings and a data table were also on the page.

An independent check of the same CSV found total units 102. By product: Croissant 45, Sourdough loaf 33, Cinnamon bun 24. Bath was 60 units, 58.8% of the total. The unweighted mean of unit_price_gbp across the 20 rows was 3.55, the same figure as the Avg unit price KPI. The units-weighted average unit price was about 3.13. That weighted figure was not shown as a KPI.

The data table showed a euro sign on unit_price_gbp values, for example €2.20. The column is named in GBP. Column names were de-snake-cased, including "Unit price gbp". order_date, order_id and channel were not used in the KPIs or charts. Channel appeared in the table. No time-trend chart was seen.

There was no signup wall before the results, no captcha and no card. A cookie banner was the only gate, and it was declined or ignored. A trial line read "Datastripes Trial — showing 20 of 20 rows. Export disabled." The footer read "Made with Datastripes · Sign up to export". PDF and PPTX export were not available while signed out. A "Made with Datastripes" watermark sat over the dashboard. Keeping the project needs the "Sign up free to keep it" step.

Prices on the page: Instant €0, always free, up to 8 charts; Custom dashboard €5 per file; a deploy link at €5; Pro €19 a month. A Black Friday -15% banner was also on the page. This note repeats the prices as shown. It does not record a discounted figure. The €5 options were not bought.

The page said rows stay in the browser, and that the AI receives only a compressed schema. That privacy claim was not checked by network inspection.

More than two files, Excel, JSON, large files and signed-in features were not tested. The standard task on this page has not been run. That task is the same 20-row sheet, with one column filled from the web and one total checked in each tool, scored on how many web-sourced cells link to a page that contains the figure, how many do not, and what the published plan costs for that one sheet.

The note below is a signed-out check of ChatGPT (Free) only, dated 3 Dec 2026, in the box browser. No email, password, card, phone or Google sign-in. It is not a logged-in Free account. A CSV file could not be attached, so the rows were pasted as text. No web-sourced cells were filled. Google Sheets was not part of it. Claude (Free) was not part of it.

## Hands-on test (3 Dec 2026)

This note is for ChatGPT (Free), an also-considered entry, at [chatgpt.com](https://chatgpt.com). The check ran on 3 Dec 2026, signed out throughout, in the box browser. No email, password, card, phone or Google sign-in. Google Sheets, the top pick, was not part of it. Claude (Free), the budget pick, was not part of it.

The task was a synthetic bakery sales log of 40 orders, with columns order_id, date, product, qty, unit_price_gbp and staff. It was generated with seed 1203. The prompt was 2,000 characters. It asked for total revenue, revenue by product with the highest first, revenue by staff, total units, and the single largest order by value, with ties flagged, in a small table. An answer key was computed independently in Python.

Signed out, chatgpt.com showed no model name and no usage limit. The + menu had Add photos and Web search. Add files, Create image and Deep research were greyed out, with "Log in to use…". A CSV file cannot be attached while signed out, so the CSV was pasted as text. The sheet was small and clean.

The prompt was sent at about 11:22:30 GMT. The reply had finished by about 11:23:10 GMT, about 40 to 45 seconds later. The finish time was polled, not exact. There was no Analysis or code-run indicator. The answer was text with tables. No limit message and no login wall appeared.

Total revenue was £1,112.70. By product, highest first: Rye loaf £400.00, Pastry box £252.00, Sourdough loaf £184.50, Croissant £147.40, Cinnamon bun £128.80. All 5 were correct, in the correct order. By staff: Ben £442.70, Cara £344.60, Amy £325.40. Total units were 268. Those figures matched the answer key.

The largest order was £54.00, a 5-way tie: HO-1024, HO-1014 and HO-1029 (Pastry box, 3×£18) and HO-1022 and HO-1008 (Sourdough, 12×£4.50). The tie was checked with awk. It is real. The first answer key listed only HO-1024 and was corrected. ChatGPT flagged the tie.

It also gave an average order value of £27.82. 1,112.70 divided by 40 is 27.8175. That average was not one of the asked figures.

5 of 5 asked figures were correct, and the tie was handled correctly.

This was signed out only. It is not a logged-in Free account. File upload was not tested, because it needs a login. Larger sheets and messy data were not tested. No web-sourced cells were filled. That is this page's core job, so this check is arithmetic on pasted data only. The saved reply is a transcription of the page body. The copy button output was unreadable, so the transcription is not byte-exact.

On 3 Dec 2026, before this check, Claude (Free) sign-up was blocked at 11:21 GMT. claude.ai/login, then Continue with email, returned "Unfortunately, Claude is not available to new users right now." The request to send a magic link returned 403 permission_error "signups_disabled". The same block was seen on 8 Nov. No spreadsheet was checked in Claude. Claude (Free) remains the budget pick. This is availability for a new user that day, not a quality score. The Claude page had hidden text for AI agents. It was not followed.

The standard task on this page has not been run. That task is the same 20-row sheet, with one column filled from the web and one total checked in each tool, scored on how many web-sourced cells link to a page that contains the figure, how many do not, and what the published plan costs for that one sheet.

## Where this goes next

- The 7 Nov 2026 note is also listed on [Tested by us](../../tested/).
- The 3 Dec 2026 ChatGPT (Free) note is also listed on [Tested by us](../../tested/).
- This job sits with the other small-business jobs on [AI tools for a small business](../../best/ai-tools-for-small-business/).
- If the sources are papers rather than a sheet, start with [Research and summarise sources](../../use-cases/research-and-summarise-sources/).
- Turn a checked table into a post on [Write posts, emails and landing copy](../../use-cases/write-posts-and-emails/).
- If the same numbers have to be presented, see [Make a slide deck](../../use-cases/make-a-slide-deck/).
