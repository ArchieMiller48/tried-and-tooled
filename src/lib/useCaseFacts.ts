import { formatDate, isoDate } from './formatDate';
import { clipMeta } from './metaText';

export interface PriceFact {
  summary: string;
  sourceUrl: string;
  checked: Date;
}

export interface NamedPick {
  name: string;
  url: string;
  why: string;
  pricing: PriceFact;
}

export interface ConsideredTool {
  name: string;
  url: string;
  note: string;
  pricing: PriceFact;
}

export interface UseCaseData {
  title: string;
  job: string;
  summary: string;
  category: string;
  audience: readonly string[];
  topPick: NamedPick;
  budgetPick: NamedPick;
  avoid: { name: string; reason: string; sourceUrl?: string };
  alsoConsidered: readonly ConsideredTool[];
  stack: readonly { step: string; tool: string; role: string }[];
  testStatus: 'pending' | 'tested';
  lastTested: Date | null;
  lastVerified: Date;
  testNotes: string;
}

export interface UseCaseEntry {
  id: string;
  data: UseCaseData;
}

export interface FaqLink {
  href: string;
  label: string;
  /** Extra words for the accessible name. The visible label stays short. */
  sr?: string;
}

export interface FaqPart {
  text: string;
  link?: FaqLink;
}

export interface FaqBlock {
  question: string;
  parts: FaqPart[];
}

export interface ShortAnswerPrice {
  name: string;
  summary: string;
  sourceUrl: string;
  checked: Date;
}

export interface ShortAnswer {
  lead: string;
  pricesChecked: string;
  statusNote: string;
  prices: ShortAnswerPrice[];
  avoidName: string;
  avoidReason: string;
  avoidSourceUrl?: string;
}

const BRAND_SUFFIX = ' · Tried & Tooled';
const TITLE_LIMIT = 65;

const MONEY = /(?:(USD|EUR|GBP|\$|€|£)\s?(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s?(USD|EUR|GBP))/g;

/** Search titles for the current use cases. The year comes from lastVerified, not a fixed claim. */
const SEARCH_TITLES: Record<string, (year: number) => string> = {
  'vibe-code-an-mvp': (year) => `Best AI tools to vibe-code an MVP (${year})`,
  'ai-voiceover': (year) => `Best AI voiceover tools for videos (${year})`,
  'ai-code-review': (year) => `Best AI code review tools for PRs (${year})`,
  'ai-music-for-videos': (year) => `Best AI music tools for videos (${year})`,
  'ai-thumbnails-and-images': (year) => `Best AI thumbnail tools for YouTube (${year})`,
  'ai-video-generation': (year) => `Best AI video tools for B-roll (${year})`,
  'automate-small-business-admin': (year) => `Best AI workflow tools for admin (${year})`,
  'clip-long-videos-into-shorts': (year) => `Best AI tools for Shorts and Reels (${year})`,
  'write-posts-and-emails': (year) => `Best AI tools for posts and email (${year})`,
  'make-a-slide-deck': (year) => `Best AI tools for a slide deck (${year})`,
  'transcribe-meetings-and-interviews': (year) => `Best AI tools to transcribe meetings (${year})`,
  'research-and-summarise-sources': (year) => `Best AI tools to summarise sources (${year})`,
  'run-marketing-campaigns': (year) => `Best AI tools to schedule social posts (${year})`,
  'design-logos-and-graphics': (year) => `Best AI logo and graphics tools (${year})`,
  'analyse-a-spreadsheet': (year) => `Best AI tools to check a spreadsheet (${year})`,
  'answer-customer-questions': (year) => `Best AI tools for a customer chat (${year})`,
  'translate-a-document': (year) => `Best AI tools to translate text (${year})`,
  'proofread-and-edit': (year) => `Best AI tools to proofread writing (${year})`,
  'check-if-an-image-is-ai': (year) => `Best tools to check an AI image (${year})`,
  'design-an-app-screen': (year) => `Best AI tools to design an app screen (${year})`,
  'cut-out-a-product-photo': (year) => `Best AI tools for a product photo (${year})`,
  'see-where-the-money-went': (year) => `Best AI tools to see where money went (${year})`,
  'turn-notes-into-flashcards': (year) => `Best AI flashcard tools for study (${year})`,
  'write-product-descriptions': (year) => `Best AI tools for product copy (${year})`,
  'keep-a-citation-library': (year) => `Best AI tools to store citations (${year})`,
  'build-a-resume': (year) => `Best AI tools for a resume (${year})`,
  'add-captions-to-a-video': (year) => `Best AI tools to caption a video (${year})`,
  'check-if-writing-is-ai': (year) => `Best AI tools to check AI writing (${year})`,
  'clean-up-a-noisy-recording': (year) => `Best AI tools to clean a voice note (${year})`,
  'upscale-a-low-resolution-image': (year) => `Best AI tools to upscale a photo (${year})`,
  'make-a-headshot': (year) => `Best AI tools for a headshot (${year})`,
  'dub-a-video': (year) => `Best AI tools to dub a video (${year})`,
  'remove-an-object-from-a-photo': (year) => `Best AI tools to erase an object (${year})`,
  'copy-text-from-a-photo': (year) => `Best AI tools to copy a page (${year})`,
  'turn-text-into-a-diagram': (year) => `Best AI tools for a diagram (${year})`,
  'make-a-presenter-video': (year) => `Best AI presenter-video tools (${year})`,
  'write-a-privacy-policy': (year) => `Best AI tools for a privacy policy (${year})`,
};

/** Fact sentences for the meta description. The checked date and test status are appended from frontmatter. */
export function hasHandwrittenSearchCopy(id: string): boolean {
  return Object.prototype.hasOwnProperty.call(SEARCH_TITLES, id) && Object.prototype.hasOwnProperty.call(SEARCH_BLURBS, id);
}

const SEARCH_BLURBS: Record<string, string> = {
  'vibe-code-an-mvp': 'Lovable to vibe-code an MVP; Bolt.new on a budget. Avoid launching on Lovable Free.',
  'ai-voiceover': 'ElevenLabs for video voiceovers; Descript if you already edit there. Avoid Free for monetised work.',
  'ai-code-review': 'CodeRabbit for PR review, free on public repos; Greptile Starter for a solo private repo.',
  'ai-music-for-videos': 'Suno Pro to publish tracks; ElevenLabs if you already pay for voice. Suno Free has no commercial rights.',
  'ai-thumbnails-and-images': 'Ideogram for thumbnail text; Midjourney Basic for the art. Avoid Ideogram Free for unreleased work.',
  'ai-video-generation': 'Runway for several video models on one plan; Google Flow to try clips on free daily credits.',
  'automate-small-business-admin': 'Zapier for no-code app coverage; n8n bills per workflow run rather than per step.',
  'clip-long-videos-into-shorts': 'OpusClip for vertical clips; Descript if you also edit the long video. OpusClip Free is watermarked.',
  'write-posts-and-emails': 'Claude Pro for client drafts; ChatGPT Free for daily chats. Skip Claude Free for a week of client work.',
  'make-a-slide-deck': 'Gamma Plus for exportable decks; Claude Slides on the free plan. ChatGPT Slides needs Pro or above.',
  'transcribe-meetings-and-interviews': 'Fireflies for live meetings; Descript Free for a recording. Avoid Fireflies Free as a transcript archive.',
  'research-and-summarise-sources': 'Consensus Pro for cited papers; Elicit Basic is free. Avoid Consensus Free for a long review.',
  'run-marketing-campaigns': 'Buffer Essentials schedules the campaign; Metricool Free covers 20 posts a month. Buffer Free queues 10.',
  'design-logos-and-graphics': 'Canva Pro for logos and graphics; Looka Brand Kit is $96/year. Skip Canva Business when you work solo.',
  'analyse-a-spreadsheet': 'Google AI Pro cites web cells in Sheets. Claude Free includes code execution. Plus does not list Sheets.',
  'answer-customer-questions': 'Tidio Starter with Lyro is $33/mo on the annual view. Free is $0. The 50 free Lyro chats do not refresh.',
  'translate-a-document': 'DeepL Individual is €7.49/mo yearly for documents. Free caps at 50,000 characters and one file.',
  'proofread-and-edit': 'Grammarly Pro lists full-sentence rewrites. LanguageTool Free checks 2,000 characters.',
  'check-if-an-image-is-ai': "Phrasly's image detector is free with no sign-up. Its over 99% figure is the vendor's claim.",
  'design-an-app-screen': 'Figma Professional for an app screen. Figma Starter is free. Avoid Organization for one person.',
  'cut-out-a-product-photo': 'Photoroom Pro for a product cutout. Pixelcut Free has no watermark. Avoid Free for a catalogue.',
  'see-where-the-money-went': 'Claude Personal Finance on a paid US plan. Datastripes Public is €0. Avoid a total you do not open.',
  'turn-notes-into-flashcards': 'Anki on a computer is free, with free AnkiWeb sync. Avoid the paid iOS app if you study at a desk.',
  'write-product-descriptions': 'Sidekick writes shop text on Shopify Basic. Claude Free drafts one. Do not publish it unread.',
  'keep-a-citation-library': 'Zotero keeps the citations. 300 MB of file sync is free. Unlimited storage is $120 a year.',
  'build-a-resume': 'Kickresume yearly is $8/mo for the AI writer. A basic download is free. Qualifying students are free.',
  'add-captions-to-a-video': 'Kapwing Pro is $16 on the annual view and drops the watermark. Free exports keep one.',
  'check-if-writing-is-ai': 'Grammarly Pro lists AI-text detection. GPTZero Free scans 10,000 words a month.',
  'clean-up-a-noisy-recording': 'Adobe Enhance Speech is free for one voice file. Auphonic Free covers 2 hours and adds a jingle.',
  'upscale-a-low-resolution-image': 'Magnific Premium is $14.50/mo billed annually ($174/year). Upscayl is free.',
  'make-a-headshot': 'HeadshotPro Professional is $39 once for 50 pictures. Basic is $29 once.',
  'dub-a-video': 'HeyGen Creator is $29/mo and drops the watermark. Free dubs are 1 minute.',
  'remove-an-object-from-a-photo': 'Cleanup.pictures Pro is $5/mo or $36/year. The free export is 720px wide.',
  'copy-text-from-a-photo': 'Mathpix Pro is $4.99/mo for equations and pages. Free covers 10 images a month.',
  'turn-text-into-a-diagram': 'Napkin Plus is $9 a person a month on the yearly view and drops the logo. Free is $0.',
  'make-a-presenter-video': 'Colossyan Professional is $59/mo yearly and drops the watermark. Starter is free.',
  'write-a-privacy-policy': 'Termly Starter is $10/mo billed annually for two policies. One basic policy is free.',
};

export function textMentionsFree(text: string): boolean {
  const stripped = text.replace(/\b(?:not|no|isn't|is not|aren't|are not)\s+(?:on\s+)?free\b/gi, '');
  return /\bfree\b|\$0\b|€0\b|£0\b|at no cost/i.test(stripped);
}

export interface MoneyAmount {
  amount: string;
  currency: 'USD' | 'EUR' | 'GBP';
}

function currencyOf(symbol: string): MoneyAmount['currency'] | null {
  switch (symbol) {
    case '$':
    case 'USD':
      return 'USD';
    case '€':
    case 'EUR':
      return 'EUR';
    case '£':
    case 'GBP':
      return 'GBP';
    default:
      return null;
  }
}

/** Currency amounts written in a pricing summary. Ignores token counts such as "1M". */
export function moneyAmounts(summary: string): MoneyAmount[] {
  const out: MoneyAmount[] = [];
  for (const match of summary.matchAll(MONEY)) {
    const symbol = match[1] || match[4];
    const amount = match[2] || match[3];
    const currency = symbol ? currencyOf(symbol) : null;
    if (currency && amount) out.push({ amount, currency });
  }
  return out;
}

/**
 * Offer for a tool whose price we already quote.
 * A numeric price is set only when the summary has one currency amount and does not also describe a free tier.
 * Mixed tiers stay in the description, which is the sourced sentence, so we don't pick one number and drop the rest.
 */
export function offerFromPrice(pricing: PriceFact): Record<string, unknown> {
  const offer: Record<string, unknown> = {
    '@type': 'Offer',
    url: pricing.sourceUrl,
    description: `${pricing.summary} Pricing checked ${formatDate(pricing.checked)}.`,
  };
  const amounts = moneyAmounts(pricing.summary);
  if (amounts.length === 1 && !textMentionsFree(pricing.summary)) {
    offer.price = amounts[0].amount;
    offer.priceCurrency = amounts[0].currency;
  }
  return offer;
}

export interface ListedPlanPrice {
  name: string;
  price: string;
  includes: string;
  sourceUrl: string;
  checked: Date;
}

/**
 * One Offer per plan already printed on a pricing page.
 * A numeric price is set only when that plan's price line is a single amount.
 * A range, a yearly-or-monthly pair, or "from" stays in the description so the schema does not pick one number.
 */
export function offersFromListedPrices(plans: ListedPlanPrice[]): Record<string, unknown>[] {
  return plans.map((plan) => {
    const description = `${plan.name}: ${plan.price}. ${plan.includes} Pricing checked ${formatDate(plan.checked)}.`;
    const offer: Record<string, unknown> = {
      '@type': 'Offer',
      name: plan.name,
      url: plan.sourceUrl,
      description,
    };
    const amounts = moneyAmounts(plan.price);
    const hedged = /\bfrom\b|\bcustom\b/i.test(plan.price);
    if (amounts.length === 1 && !hedged) {
      offer.price = amounts[0].amount;
      offer.priceCurrency = amounts[0].currency;
    }
    return offer;
  });
}

function fitsTitle(title: string): boolean {
  return (title + BRAND_SUFFIX).length <= TITLE_LIMIT;
}

function fallbackTitle(entry: UseCaseEntry): string {
  const year = entry.data.lastVerified.getUTCFullYear();
  const status = entry.data.testStatus === 'tested' ? `tested, ${year}` : String(year);
  const preferred = `Best AI tools for ${entry.data.title} (${status})`;
  if (fitsTitle(preferred)) return preferred;
  const shorter = `${entry.data.title} (${status})`;
  if (fitsTitle(shorter)) return shorter;
  const room = TITLE_LIMIT - BRAND_SUFFIX.length - 1;
  return `${shorter.slice(0, room).trimEnd()}…`;
}

function statusClause(entry: UseCaseEntry): string {
  if (entry.data.testStatus === 'tested' && entry.data.lastTested) {
    return `hands-on test ${formatDate(entry.data.lastTested)}`;
  }
  if (entry.data.testStatus === 'tested') return 'hands-on test recorded';
  return 'hands-on test pending';
}

/** Document title (without the brand suffix) and meta description for a use-case page. */
export function useCaseMeta(entry: UseCaseEntry): { title: string; description: string } {
  const year = entry.data.lastVerified.getUTCFullYear();
  const title = SEARCH_TITLES[entry.id]?.(year) ?? fallbackTitle(entry);
  const blurb = SEARCH_BLURBS[entry.id] ?? entry.data.summary;
  const description = clipMeta(
    `${blurb} Facts checked ${formatDate(entry.data.lastVerified)}; ${statusClause(entry)}.`,
  );
  return { title, description };
}

export function shortAnswer(entry: UseCaseEntry): ShortAnswer {
  const { data } = entry;
  const topDay = isoDate(data.topPick.pricing.checked);
  const budgetDay = isoDate(data.budgetPick.pricing.checked);
  const pricesChecked = topDay === budgetDay
    ? `Prices checked ${formatDate(data.topPick.pricing.checked)}.`
    : `Prices checked ${formatDate(data.topPick.pricing.checked)} (${data.topPick.name}) and ${formatDate(data.budgetPick.pricing.checked)} (${data.budgetPick.name}).`;
  let statusNote = 'Hands-on test still pending. This is not a test score.';
  if (data.testStatus === 'tested' && data.lastTested) {
    statusNote = `Hands-on test dated ${formatDate(data.lastTested)}.`;
  } else if (data.testStatus === 'tested') {
    statusNote = 'Hands-on test recorded on this page.';
  } else if (data.testNotes.startsWith('Hands-on note')) {
    statusNote = 'A dated hands-on note is on this page. The standard task is still pending. This is not a test score.';
  }
  return {
    lead: `Top pick ${data.topPick.name}, budget pick ${data.budgetPick.name}, avoid ${data.avoid.name}.`,
    pricesChecked,
    statusNote,
    prices: [data.topPick, data.budgetPick].map((pick) => ({
      name: pick.name,
      summary: pick.pricing.summary,
      sourceUrl: pick.pricing.sourceUrl,
      checked: pick.pricing.checked,
    })),
    avoidName: data.avoid.name,
    avoidReason: data.avoid.reason,
    avoidSourceUrl: data.avoid.sourceUrl,
  };
}

interface PricedMention {
  name: string;
  quote: string;
  sourceUrl: string;
  checked: Date;
}

function pricedFreeMentions(data: UseCaseData): PricedMention[] {
  const tools: { name: string; summary: string; extra: string; pricing: PriceFact }[] = [
    { name: data.topPick.name, summary: data.topPick.pricing.summary, extra: data.topPick.why, pricing: data.topPick.pricing },
    { name: data.budgetPick.name, summary: data.budgetPick.pricing.summary, extra: data.budgetPick.why, pricing: data.budgetPick.pricing },
    ...data.alsoConsidered.map((tool) => ({
      name: tool.name,
      summary: tool.pricing.summary,
      extra: tool.note,
      pricing: tool.pricing,
    })),
  ];
  const mentions: PricedMention[] = [];
  for (const tool of tools) {
    const quote = textMentionsFree(tool.summary) ? tool.summary : textMentionsFree(tool.extra) ? tool.extra : null;
    if (!quote) continue;
    mentions.push({ name: tool.name, quote, sourceUrl: tool.pricing.sourceUrl, checked: tool.pricing.checked });
  }
  return mentions;
}

function avoidMentionsFree(data: UseCaseData): boolean {
  return textMentionsFree(data.avoid.name) || textMentionsFree(data.avoid.reason);
}

export function buildFaqs(entry: UseCaseEntry): FaqBlock[] {
  const { data } = entry;
  const faqs: FaqBlock[] = [
    {
      question: 'What is the top pick?',
      parts: [{
        text: `${data.topPick.name} is the top pick for this job. ${data.topPick.why} Verified price: ${data.topPick.pricing.summary} Pricing checked ${formatDate(data.topPick.pricing.checked)}.`,
        link: { href: data.topPick.pricing.sourceUrl, label: 'source', sr: `for ${data.topPick.name}` },
      }],
    },
    {
      question: 'What is the budget pick?',
      parts: [{
        text: `${data.budgetPick.name} is the budget pick. ${data.budgetPick.why} Verified price: ${data.budgetPick.pricing.summary} Pricing checked ${formatDate(data.budgetPick.pricing.checked)}.`,
        link: { href: data.budgetPick.pricing.sourceUrl, label: 'source', sr: `for ${data.budgetPick.name}` },
      }],
    },
  ];

  const priced = pricedFreeMentions(data);
  const avoidFree = avoidMentionsFree(data);
  if (priced.length > 0 || avoidFree) {
    const parts: FaqPart[] = [];
    if (priced.length > 0) {
      parts.push({ text: "The page's sourced pricing mentions a free tier. " });
      priced.forEach((mention, index) => {
        parts.push({
          text: `${index > 0 ? ' ' : ''}${mention.name}: ${mention.quote} Pricing checked ${formatDate(mention.checked)}.`,
          link: { href: mention.sourceUrl, label: 'source', sr: `for ${mention.name}` },
        });
      });
      if (avoidFree) {
        parts.push({ text: ` The page also says to avoid ${data.avoid.name}.` });
      }
    } else {
      parts.push({
        text: `This page does not list a separate free-tier price. It says to avoid ${data.avoid.name}. ${data.avoid.reason}`,
        link: data.avoid.sourceUrl ? { href: data.avoid.sourceUrl, label: 'source', sr: `for ${data.avoid.name}` } : undefined,
      });
    }
    faqs.push({ question: 'Is there a free option?', parts });
  }

  faqs.push({
    question: 'What should you avoid, and why?',
    parts: [{
      text: `${data.avoid.name}. ${data.avoid.reason}`,
      link: data.avoid.sourceUrl ? { href: data.avoid.sourceUrl, label: 'source', sr: `for ${data.avoid.name}` } : undefined,
    }],
  });
  return faqs;
}

export function faqPlainText(faq: FaqBlock): string {
  return faq.parts.map((part) => part.text + (part.link ? ` (source: ${part.link.href})` : '')).join('');
}

export function siblingUseCases<T extends UseCaseEntry>(current: T, all: readonly T[], limit = 3): T[] {
  return all
    .filter((entry) => entry.id !== current.id)
    .map((entry) => {
      const shared = entry.data.audience.filter((tag) => current.data.audience.includes(tag)).length;
      const sameCategory = entry.data.category === current.data.category ? 2 : 0;
      return { entry, score: shared + sameCategory };
    })
    .sort((a, b) => b.score - a.score || a.entry.data.title.localeCompare(b.entry.data.title))
    .slice(0, limit)
    .map((item) => item.entry);
}

export const APPLICATION_CATEGORY: Record<string, string> = {
  'Build & code': 'DeveloperApplication',
  'Create content': 'MultimediaApplication',
  'Business & admin': 'BusinessApplication',
  Marketing: 'BusinessApplication',
  'Study & research': 'EducationalApplication',
  Design: 'DesignApplication',
  Productivity: 'BusinessApplication',
};

export function applicationCategory(category: string): string {
  const mapped = APPLICATION_CATEGORY[category];
  if (!mapped) throw new Error(`No schema.org applicationCategory for "${category}".`);
  return mapped;
}
