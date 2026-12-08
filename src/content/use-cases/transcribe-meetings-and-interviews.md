---
title: "Transcribe meetings and interviews"
job: "Get a transcript and notes from a live call or a recording you already have, so you can edit, quote or clip it"
summary: "Typing up a call is the part nobody wants. Send a notetaker to the meeting, or drop the file into the editor you already use, and know what the free plan actually keeps."
audience: ["everyday", "students", "researchers", "founders"]
category: "Productivity"
topPick:
  name: "Fireflies"
  url: "https://fireflies.ai"
  why: "The Free card says it joins Zoom, Google Meet, Teams and more, with live notes and transcription in 100+ languages. Pro adds video recording, downloads of the transcript and recording, and 8,000 minutes of storage per seat."
  pricing:
    summary: "Free $0: unlimited transcription on the card (asterisk on the page), 400 minutes of storage per team, limited AI summaries. Pro $18/seat/month, or $10/seat/month billed annually."
    sourceUrl: "https://fireflies.ai/pricing"
    checked: 2026-11-30
  affiliateUrl: null
budgetPick:
  name: "Descript (Free)"
  url: "https://www.descript.com"
  why: "If the interview is a file, not a live call, Descript Free transcribes in 25 languages inside the editor this site already uses for voice and clips. You get 60 media minutes a month. Upgrade when you need more hours or a watermark-free export."
  pricing:
    summary: "Free: 60 media minutes/month, transcription in 25 languages. Hobbyist $16/mo billed annually ($24 monthly) if you need the paid editor."
    sourceUrl: "https://www.descript.com/pricing"
    checked: 2026-11-30
  affiliateUrl: null
avoid:
  name: "Fireflies Free, as a transcript archive"
  reason: "The Free card lists 400 minutes of storage per team and does not list transcript downloads. Downloads, video recording and 8,000 minutes of storage per seat are on Pro. Use Free to try a meeting, not to keep a season of interviews."
  sourceUrl: "https://fireflies.ai/pricing"
stack:
  - step: "Capture"
    tool: "Fireflies on the call, or your usual recorder"
    role: "For a live meeting, let the notetaker join. For an interview you already filmed, keep the file."
  - step: "Transcript"
    tool: "Fireflies, or Descript for a file"
    role: "Get the words, the speakers and a short summary. Read it before you quote anyone."
  - step: "Edit"
    tool: "Descript"
    role: "Fix names and tech terms, then cut the long version. See the voiceover page if you still need to patch a line."
  - step: "Clips"
    tool: "OpusClip or Descript"
    role: "Turn the cleaned recording into shorts. See the clipping page."
alsoConsidered:
  - name: "Otter"
    url: "https://otter.ai"
    note: "Also joins Zoom, Meet and Teams. The free Basic plan is a hard minute cap rather than a storage pool, which is easier to reason about and smaller."
    pricing:
      summary: "Basic free: 300 transcription minutes/month and 3 lifetime audio/video imports. Pro $16.99/user/month, or $8.49 on the annual card. The annual toggle says save 51%. A comparison strip lists $8.33. On 7 Dec 2026 a Black Friday banner and the codes BANBF26PROA50OFF and BANBF26BIZA50OFF were not in the text."
      sourceUrl: "https://otter.ai/pricing"
      checked: 2026-12-07
  - name: "Cohere Transcribe 2 Nano"
    url: "https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano"
    note: "Hands-on test 8 Dec 2026, local, about 11:24 to 11:30 UTC. Free and Apache 2.0, ungated on Hugging Face, with no account. It ran on an 8-vCPU box with no GPU. It needed transformers from GitHub main, about 2 GB of RAM, and a 912 MB weights file. With the model already loaded, an 83-second clean English reading was transcribed in about 2 seconds at 2.6% word error rate. One error changed the meaning: \"fitting and proper\" became \"fitting. Improper\". A 49-second French reading was 3.2%. The same English clip with heavy added noise, about 5 dB SNR, was 7.1% (about 7%), and \"all men are created equal\" became \"all men live in war\". The output is plain text with word timestamps. There are no speaker labels and no SRT or VTT export. Punctuation was patchy. A real two-speaker interview or meeting, the 2B model, long recordings and the hosted demo Space were not tested. It is a model you run yourself, or via Cohere's hosted API, not a meeting app. Fireflies and Descript were not part of this check. It is not a pick."
    pricing:
      summary: "Free open weights. Apache 2.0. Ungated on Hugging Face: no account, no token and no payment to download. The weights file is 912 MB. The hosted API was not priced in this check."
      sourceUrl: "https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano"
      checked: 2026-12-08
testStatus: "pending"
lastTested: null
lastVerified: 2026-11-30
testNotes: "Hands-on note, 8 Dec 2026: Cohere Transcribe 2 Nano only, an also-considered entry, run locally on an 8-vCPU box with no GPU, about 11:24 to 11:30 UTC. It is not a pick, and it is not the standard task. It is free and Apache 2.0, ungated on Hugging Face, with no account, no token and no payment. It needed transformers from GitHub main, because it is not in a released transformers yet. Peak memory was about 2 GB (2,016 MB on a run of 5 clips, and 1,428 MB on one 30-second clip). The weights file is 912 MB. With the model already loaded, an 83.0-second clean English reading, a trimmed LibriVox Gettysburg Address, took 1.94 seconds (a repeat run was 1.56 seconds, and the text was the same), about 2 seconds, at 2.6% word error rate against the Project Gutenberg text (5 substitutions and 2 deletions in 268 words). Against the Bliss copy the rate was 2.2%. The rate ignores case and punctuation. Words that differ between those two texts could not be pinned on the model with certainty. One error changed the meaning: \"fitting and proper\" became \"fitting. Improper\". The untrimmed run got that line right. A 49.0-second French reading was 3.2% (3 substitutions and 1 insertion in 126 words), and the text was the same with the language left on auto. The same English clip with added pink noise at about 5 dB SNR was 7.1% against the Gutenberg text and 6.7% against the Bliss copy, about 7%. \"all men are created equal\" became \"all men live in war\". The output is plain text with word timestamps. There are no speaker labels and no SRT or VTT export. Punctuation was patchy. This is a model you run yourself, or via Cohere's hosted API, not a meeting app. The check ran the open weights locally. Not tested: a real two-speaker interview or meeting, the 2B model, long recordings, and the hosted demo Space. Fireflies, Descript and Otter were not part of this check. The standard task is still pending: transcribe the same 20-minute two-speaker interview, once from a live-style upload and once as a file, then score speaker labels, tech-term accuracy (names, product names) and how long it takes to get a file you can edit."
---

## Who this is for

Creators who record interviews, and founders who want the notes from a call without assigning someone to type.

## How to choose

- **The meeting is live:** Fireflies. Move to Pro when you need the download or you will pass 400 minutes of stored audio.
- **You already have the file, and you edit in Descript:** stay on Descript. The [voiceover](../../use-cases/ai-voiceover/) and [clipping](../../use-cases/clip-long-videos-into-shorts/) pages use it for the steps after the transcript.
- **You want a small, obvious free cap:** Otter Basic is 300 minutes a month. It is not the pick here because Fireflies Free lists more transcription, with the storage limit above.
- **You can run an open model on a file you already have:** [Cohere Transcribe 2 Nano](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano). It is free and Apache 2.0, ungated on Hugging Face, with no account. On 8 Dec 2026 it ran locally on an 8-vCPU box with no GPU. An 83-second clean English reading took about 2 seconds, at 2.6% word error rate. It does not label speakers, and it does not export SRT or VTT. It is a model you run yourself, or via Cohere's hosted API, not a meeting app. It is listed under Also considered. It is not a pick.
- **The file is noisy and you need it cleaned before anyone reads a transcript:** [Clean up a noisy voice recording](../../use-cases/clean-up-a-noisy-recording/).

The note below is a local check of Cohere Transcribe 2 Nano only, dated 8 Dec 2026. It is listed under Also considered. It is not a pick. It is a model you run yourself, or via Cohere's hosted API, not a meeting app. Fireflies and Descript were not part of it. The standard task on this page has not been run.

## Hands-on test (8 Dec 2026)

This note is for Cohere Transcribe 2 Nano, an also-considered entry, on the [Hugging Face model card](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano). It is not a pick. Fireflies, the top pick, Descript, the budget pick, and Otter were not part of it. The check ran locally on 8 Dec 2026, about 11:24 to 11:30 UTC.

It is free. The licence is Apache 2.0. It is ungated on Hugging Face, and the download needed no account, no token and no payment. The card describes a 450-million-parameter model. This check used Nano. The 2B model was not run.

The box had 8 vCPUs and no GPU. The model is not in a released version of transformers yet, so the install used transformers from GitHub main (5.28.0.dev0). The weights file is 912 MB. Peak memory was about 2 GB: 2,016 MB on a run of 5 clips, and 1,428 MB on one 30-second clip. The first load, including the weight download, took 17.9 seconds. A cached load took 3.2 to 3.3 seconds. The times below are with the model already loaded. Decoding was greedy, with word timestamps on.

The clips were public-domain LibriVox readings, one speaker each. They were not a meeting.

An 83.0-second clean English reading, a trimmed [LibriVox Gettysburg Address](https://librivox.org/the-gettysburg-address-by-abraham-lincoln/), was transcribed in 1.94 seconds. A repeat run took 1.56 seconds, and the text was the same. That is about 2 seconds. The word error rate was 2.6% against the [Project Gutenberg text](https://www.gutenberg.org/cache/epub/4/pg4.txt): 5 substitutions and 2 deletions in 268 words. Against the [Bliss copy](https://en.wikisource.org/wiki/Gettysburg_Address_(Bliss_copy)) it was 2.2%. The rate ignores case and punctuation. The reader seems to have read a mix of the two versions, so the words where they differ could not be pinned on the model with certainty. One error changed the meaning: "fitting and proper" became "fitting. Improper". The untrimmed run got that line right. "Four score" came out as "Fourscore", a spelling split that counts as 2 errors.

A 49.0-second French reading, La Fontaine's "Le Corbeau et le Renard" from [LibriVox](https://librivox.org/fables_la_fontaine_01), was 3.2%: 3 substitutions and 1 insertion in 126 words. The text was the same when the language was set to French and when it was left on auto. Those runs took 1.61 seconds and 1.40 seconds.

The same English clip with heavy added pink noise, about 5 dB SNR, took 1.72 seconds. The word error rate was 7.1% against the Gutenberg text and 6.7% against the Bliss copy, about 7%. Wrong words could sound plausible. "all men are created equal" became "all men live in war".

The output is plain text, with word timestamps. There are no speaker labels, and there is no SRT or VTT export. Punctuation was patchy. The clean English clip had false sentence breaks, including "fitting. Improper" and "great task. remaining". The noisy clip lost punctuation and capitals for about a third of the text. The French reading came out with almost no punctuation or capitals.

Not tested: a real two-speaker interview or meeting, the 2B model, long recordings (30 minutes or more), and the hosted demo Space. Languages other than English and French were not tested. The model card says audio over 35 seconds is split at quiet points. From the Space source, that demo does not run the open weights. It forwards audio to Cohere's hosted API. The Space, and that API, were not used.

The standard task on this page has not been run. That task is the same 20-minute two-speaker interview, once from a live-style upload and once as a file, then a score of speaker labels, tech-term accuracy (names, product names) and how long it takes to get a file you can edit.

## Where this goes next

- The 8 Dec 2026 note is also listed on [Tested by us](../../tested/).
