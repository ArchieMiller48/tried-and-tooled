---
title: "Lovable vs Replit for an MVP (2026)"
summary: "Lovable Free is $0. Replit's pricing page has no $0 plan. Core is $18/month billed annually. Prices checked 1 Dec 2026. Pending a hands-on test."
targetQuery: "lovable vs replit"
secondaryQueries:
  - "replit agent vs lovable"
parent: "vibe-code-an-mvp"
testStatus: "pending"
lastTested: null
lastVerified: 2026-12-01
tools:
  - name: "Lovable"
    url: "https://lovable.dev"
    blurb: "A chat-to-app builder. The parent use case uses it to prompt the first version. On 1 Dec 2026 the pricing page lists Free at $0, Pro at $25 a month for 100 credits, and Business at $50 a month for 100 credits. The plans doc puts Git sync on every plan, including Free, and puts code editing, code download, custom domains and badge removal on Pro."
    pricing:
      summary: "Free $0: 5 build credits a day, up to 30 a month. Pro $25/month for 100 credits, or $250/year ($21/month) in the plans doc."
      sourceUrl: "https://docs.lovable.dev/introduction/subscription-plans"
      checked: 2026-12-01
    sources:
      - label: "Free, Pro and Business cards"
        url: "https://lovable.dev/pricing"
      - label: "Plan table, including the annual dollar amounts"
        url: "https://docs.lovable.dev/introduction/subscription-plans"
    affiliateUrl: null
  - name: "Replit"
    url: "https://replit.com"
    blurb: "An agent and cloud IDE. The parent use case lists it when you want a full dev environment rather than a chat-first builder. On 1 Dec 2026 the pricing page does not list a $0 plan. Core shows $20 struck through and $18 a month, billed annually. The starter doc, fetched the same day, says Starter is no longer available to new builders as of November 2026."
    pricing:
      summary: "No $0 plan on the pricing page. Core shows $20 struck through and $18/month, billed annually. Pro shows $100 struck through and $90/month, billed annually. The Pro card also lists $215, $425, $825 and $2,000 per month."
      sourceUrl: "https://replit.com/pricing"
      checked: 2026-12-01
    sources:
      - label: "Starter is closed to new builders; 3-day Core trial if eligible"
        url: "https://docs.replit.com/billing/plans/starter-plan"
      - label: "Core features, and the Starter, Core and Pro table"
        url: "https://docs.replit.com/billing/plans/replit-core"
      - label: "Pro Agent features and credit rollover"
        url: "https://docs.replit.com/billing/plans/replit-pro"
    affiliateUrl: null
rows:
  - label: "Role on an MVP"
    cells:
      - "Chat-to-app builder. The pricing FAQ says a credit pays for building, Cloud hosting and AI features. The parent page uses Lovable for the first version, with hosting and a backend."
      - "Agent and cloud environment. The Core doc says you chat with Replit to build, debug and iterate. The Pro doc calls Pro the most powerful Agent experience. The parent page lists Replit as also considered, for a full dev environment, not as the top pick."
    sources:
      - label: "Lovable pricing FAQ"
        url: "https://lovable.dev/pricing"
      - label: "Replit Core"
        url: "https://docs.replit.com/billing/plans/replit-core"
      - label: "Replit Pro"
        url: "https://docs.replit.com/billing/plans/replit-pro"
      - label: "Parent use case"
        url: "https://archiemiller48.github.io/tried-and-tooled/use-cases/vibe-code-an-mvp/"
  - label: "Starting without a paid plan"
    cells:
      - "Free is $0. The card says no credit card is needed. The pricing FAQ says 5 build credits a day, up to 30 a month, plus 20 Cloud credits a month, monthly credits for AI features, and 1 connector credit a month. The plans table states that AI grant as 4 credits a month. The FAQ names the 4 for Pro and Business, and does not repeat the 4 in the Free sentence. Git sync is included. Code editing, a zip download, a custom domain and badge removal are not."
      - "The pricing page fetched on 1 Dec 2026 has no $0 card. The starter doc says that as of November 2026, Starter is no longer available to new builders. If you are eligible, that doc says you can try a 3-day free trial of Core after signup. That trial length is not printed on the pricing page HTML. People still on Starter get one published app that goes down after 30 days, and a Made with Replit badge."
    sources:
      - label: "Lovable pricing"
        url: "https://lovable.dev/pricing"
      - label: "Lovable plans"
        url: "https://docs.lovable.dev/introduction/subscription-plans"
      - label: "Replit pricing"
        url: "https://replit.com/pricing"
      - label: "Replit Starter"
        url: "https://docs.replit.com/billing/plans/starter-plan"
  - label: "First paid plan"
    cells:
      - "Pro starts at 100 credits for $25 a month. The plans doc prints the annual charge as $250 a year ($21 a month). The pricing page's Yearly control says 2 months free and does not print $250 on the card. Business is $50 a month for the same 100 credits. The plans doc prints that annual charge as $500 a year ($42 a month)."
      - "Core is the first plan on the pricing page. The yearly card shows $20 struck through and $18 a month, billed annually. The Yearly control says up to 10% off. The card lists up to 30 hours of chat on Free Mode, up to 60 projects on Free Mode, and $20 towards more powerful models. A separate price with the Monthly control selected was not in the HTML. A footnote says prices are subject to tax."
    sources:
      - label: "Lovable pricing"
        url: "https://lovable.dev/pricing"
      - label: "Lovable plans"
        url: "https://docs.lovable.dev/introduction/subscription-plans"
      - label: "Replit pricing"
        url: "https://replit.com/pricing"
  - label: "Code you can take with you"
    cells:
      - "Git sync to GitHub, GitLab or Bitbucket is on every plan, including Free. Editing the code inside Lovable, and downloading it, start on Pro. The pricing FAQ says you own the projects and code you build there, subject to third-party rights in the underlying models. That is the vendor's statement. The parent page says not to launch on Free."
      - "Core is a cloud development environment. The Core doc says you publish from there, and it does not, on the pages read on 1 Dec 2026, state a Git export or a zip download. This page does not claim one. The starter doc says Full build, the more autonomous Agent mode, requires Core or Pro. Starter, for people still on it, is Lite build only."
    sources:
      - label: "Lovable plans"
        url: "https://docs.lovable.dev/introduction/subscription-plans"
      - label: "Lovable pricing FAQ"
        url: "https://lovable.dev/pricing"
      - label: "Replit Core"
        url: "https://docs.replit.com/billing/plans/replit-core"
      - label: "Replit Starter"
        url: "https://docs.replit.com/billing/plans/starter-plan"
  - label: "A live URL"
    cells:
      - "The Free card includes invite-only publishing for up to 10 people per project, and 5 lovable.app domains. Custom domains and removing the Edit with Lovable badge start on Pro. The pricing FAQ says smaller apps are usually covered by the included Cloud grant."
      - "The Core comparison table says Starter publishes 1 app, marked 30-day, and Core and Pro publish an unlimited number. The starter doc says that 30-day app is for people still on Starter, and that new builders are not offered Starter. The Core doc says Core can remove the Made with Replit badge. The pricing page lists up to 15 collaborators on Pro. The Core doc says Core invites up to 5 builders."
    sources:
      - label: "Lovable pricing"
        url: "https://lovable.dev/pricing"
      - label: "Lovable plans"
        url: "https://docs.lovable.dev/introduction/subscription-plans"
      - label: "Replit Core"
        url: "https://docs.replit.com/billing/plans/replit-core"
      - label: "Replit pricing"
        url: "https://replit.com/pricing"
  - label: "Hands-on test"
    cells:
      - "Pending. This directory has no hands-on note for Lovable. The 10 Nov 2026 note on the parent page is a Spacefast publish only, and that note says Lovable was not part of it."
      - "Pending. The same 10 Nov 2026 note says Replit was not part of it. The planned task on the parent page, a to-do app with email login, per-user data and a public URL, has not been run."
    sources:
      - label: "Tested by us"
        url: "https://archiemiller48.github.io/tried-and-tooled/tested/"
      - label: "Parent use case"
        url: "https://archiemiller48.github.io/tried-and-tooled/use-cases/vibe-code-an-mvp/"
verdicts:
  - situation: "You are prompting a first web app and you do not want to start in an IDE."
    guidance: "Use Lovable, which is the top pick on the parent page. Replit is the also-considered tool for a full dev environment. This page does not change that. Both are pending a hands-on test."
  - situation: "You want Replit Agent, and you can pay for a cloud environment."
    guidance: "Core is the first plan on the pricing page: $20 struck through, $18 a month, billed annually, with up to 30 hours of chat on Free Mode. The Pro doc says Pro adds parallel Agent tasks, up to 10 at once, and credit rollover for two months. The pricing page shows Pro at $100 struck through and $90 a month, billed annually, and also lists $215, $425, $825 and $2,000 a month. Pending a hands-on test."
  - situation: "You are spending $0 and you are not launching yet."
    guidance: "Lovable Free is the $0 plan on the vendor's pricing page. The parent page says not to launch on it: Free cannot edit or download code, use a custom domain, or remove the badge, and build credits stop at 30 a month. Replit's pricing page has no $0 plan. The starter doc says new builders are not offered Starter, and that an eligible account can try Core for 3 days. That is not an ongoing free plan."
  - situation: "You already have a repo and you want precise edits."
    guidance: "Neither tool is the editor step on the parent page. That page names Cursor for precise edits after a builder. Lovable vs Cursor lines up those two. This page does not change that split. Cursor's price was not re-read for this page."
faqs:
  - question: "Lovable vs Replit: which should you use for an MVP?"
    answer: "For the first version, the parent page picks Lovable, a chat builder with hosting. Replit is listed as also considered, when you want an agent inside a cloud IDE. This page is not a test result, and it does not change those picks. Both tools are pending a hands-on test. Prices checked 1 Dec 2026."
  - question: "Replit Agent vs Lovable: which one builds the app?"
    answer: "Both vendors describe building from a prompt. Lovable's pricing FAQ calls it an AI software engineer you chat with. Replit's pricing page says Replit Agent is powered by large language models and may make mistakes. The Core doc says Core includes chat, Free Mode, and paid Power and Max modes. The Pro doc says Pro can run up to 10 Agent tasks at once. This page did not run a prompt in either product, so it does not score which one finishes an app."
  - question: "Is Replit free?"
    answer: "Not as an ongoing plan on the pricing page fetched on 1 Dec 2026. That page starts at Core, $20 struck through and $18 a month billed annually. The starter doc says Starter is no longer available to new builders as of November 2026. It says an eligible new account can try a 3-day free trial of Core. People still on Starter can publish one app, and that link goes down after 30 days. This is not a hands-on test."
  - question: "Is Lovable free?"
    answer: "Yes. On 1 Dec 2026 Lovable's pricing page lists Free at $0, with no credit card. The FAQ caps build credits at 5 a day and 30 a month, and adds 20 Cloud credits a month and 1 connector credit a month. The plans table also lists 4 AI credits a month on Free. Git sync is included. Code editing, a zip download, a custom domain and badge removal are not. The parent page says not to launch on that plan."
  - question: "Has Lovable vs Replit been hands-on tested?"
    answer: "No. Both tools stay pending a hands-on test. The only hands-on note on the parent page is Spacefast, on 10 Nov 2026, which publishes files that already exist and does not build the app. That note says Lovable, Bolt.new and Replit were not part of it. The planned task, a to-do app with email login, per-user data and a public URL, has not been run."
---

Prices checked 1 Dec 2026, from the [Lovable pricing page](https://lovable.dev/pricing), the [Lovable subscription plans](https://docs.lovable.dev/introduction/subscription-plans), [replit.com/pricing](https://replit.com/pricing), the [Starter plan doc](https://docs.replit.com/billing/plans/starter-plan), [Replit Core](https://docs.replit.com/billing/plans/replit-core) and [Replit Pro](https://docs.replit.com/billing/plans/replit-pro). This comparison does not add a price, a discount, or a test result. The job split is the one on [Vibe-code an MVP](../../use-cases/vibe-code-an-mvp/). [Lovable pricing](../../pricing/lovable/) is the plan page for the builder. [Replit pricing](../../pricing/replit/) is the plan page re-read on 2 Dec 2026. [Lovable vs Cursor](../lovable-vs-cursor/) is the builder against the editor step. The Lovable and Cursor pages were not re-checked for this comparison.

Lovable's dollar figures are in US dollars, as its pricing page and subscription-plans doc print them. Replit's dollar figures are in US dollars, as replit.com/pricing prints them. Nothing here is converted to pounds. Where a plan has a struck-through price and a billed-annually price, both are quoted. A monthly checkout with Replit's Monthly control selected was not in the HTML fetched today.

A Lovable credit and a Replit credit are different units. Neither company publishes a conversion, so the allowances above are not a shared budget.

## What this page is not

It is not a ranking from a shared task. Lovable remains the top pick on the parent page. Bolt.new remains the budget pick there. Replit remains an also-considered tool. Cursor remains the editor in the stack.

The 10 Nov 2026 hands-on note is Spacefast only. Lovable was not part of it. Replit was not part of it. The standard task has not been run.

## Replit's other Pro prices

The Pro card's select, in the HTML fetched on 1 Dec 2026, has the option value 100 selected at $90 a month, next to the text "$100 credits" and "Save $10". The other options are value 250 at $215 a month, value 500 at $425 a month, value 1000 at $825 a month, and value 2500 at $2,000 a month. The option text is the monthly price. The page does not print a credit word beside the unselected values. The $100 credits label is the one next to the selected row. The Pro doc says the tiers are on the pricing page, and that unused credits roll over for two months. This page does not turn those option values into a credit count the page does not print.

Replit's pricing footnote says prices are subject to tax depending on location, and that Replit Agent is probabilistic and may make mistakes.
