import {
  Footprints,
  Heart,
  Inbox,
  MessageSquare,
  Sparkles,
  TrendingDown,
  Trophy,
  Wrench,
  type LucideIcon,
} from "lucide-react"

import { releaseAnchor } from "@/lib/navigation"

// The features on the homepage rail: Chat, Carry, and the six that run
// in the background. Each one opens a tour popup on the homepage and has its own page
// at /features/<slug>. Copy stays within what the release notes and docs say
// the app does.

export type FeatureTone =
  | "chat"
  | "wishlist"
  | "drop"
  | "carry"
  | "ai"
  | "inbox"
  | "care"
  | "achievements"

export type FeatureStep = {
  title: string
  body: string
}

export type FeatureDetail = {
  value: string
  label: string
}

export type Feature = {
  slug: string
  tone: FeatureTone
  icon: LucideIcon
  tag: string
  /** Set for the current release only: "new" also marks the tour. */
  status?: "new" | "updated"
  title: string
  /** Short copy on the homepage card. */
  detail: string
  cta: string
  stats?: [label: string, value: string][]
  visual?: "spark" | "bars" | "squares"
  /** Short line above the tour title. */
  kicker?: string
  /** One-line promise at the top of the tour. */
  promise: string
  /** Search-result title, before " | BladeVault". Keep it under 48 characters. */
  metaTitle: string
  /** Longer intro paragraph for the tour and the page description. */
  intro: string
  /** Release that introduced or last reshaped the feature. */
  since: string
  /** Path shown in the mock window bar. */
  windowPath: string
  steps: FeatureStep[]
  details: FeatureDetail[]
  docsHref?: string
}

/** The carry guide, linked from the tour, the homepage and the FAQ. */
export const carryDocsHref = "/docs/guides/carry"

export const features: readonly Feature[] = [
  {
    slug: "chat",
    tone: "chat",
    icon: MessageSquare,
    tag: "2.6",
    title: "Chat",
    detail:
      "Ask about your knives, prices and care in plain words. Answers come with the knife cards and price tables behind them.",
    cta: "Ask your vault",
    stats: [
      ["Read tools", "12"],
      ["Reasoning", "4 levels"],
    ],
    kicker: "Ask when you need it",
    promise: "Ask your collection a question, get an answer you can check.",
    metaTitle: "AI Chat for your knife collection",
    intro:
      "Chat answers questions about your collection, prices, price watches and maintenance with the AI connection you already set up for Price Drops: OpenCode Go, OpenAI, a gateway, or Ollama and LM Studio on your own computer. Every answer shows the knife cards and price tables it was built from, and chats are saved in your vault. This first version only reads; it never changes a record.",
    since: "v2.6.0",
    windowPath: "Chat",
    steps: [
      {
        title: "Ask in plain words",
        body: "Type a question or pick a suggestion: price drops this week, knives missing a steel, a short summary of the collection.",
      },
      {
        title: "It looks things up",
        body: "The model runs up to six read-only lookups in your vault per message, each shown as a step you can open.",
      },
      {
        title: "Answers show their records",
        body: "Knife cards link to the knife and price tables show the change, store and date. Stop keeps the part already written.",
      },
      {
        title: "Pick the model per chat",
        body: "Choose the model and how much it reasons, Off, Low, Medium or High, for each chat. A new chat starts with your last pick.",
      },
    ],
    details: [
      { value: "12", label: "Read-only lookups it can use" },
      { value: "6", label: "Lookups per message at most" },
      { value: "4", label: "Reasoning levels per chat" },
      { value: "100", label: "Chat requests a day by default" },
    ],
    docsHref: "/docs/guides/chat",
  },
  {
    slug: "wishlist",
    tone: "wishlist",
    icon: Heart,
    tag: "Updated in 2.8",
    status: "updated",
    title: "Wishlist",
    detail:
      "Opens with your best deals and what changed since your last visit. Pick one store to plan a single order.",
    cta: "See the deals",
    stats: [
      ["Watching", "38"],
      ["On sale", "12"],
      ["Off today", "$639"],
    ],
    promise: "Know which knife on your list is actually a deal today.",
    metaTitle: "Knife Wishlist with deal tracking",
    intro:
      "The Wishlist is the list of knives you plan to buy, sorted by how good the price is right now. It opens with your three best deals and what changed since your last visit. Every row shows the exact version, today's best price against the regular price, the cheapest stores with the age of each price, and a price chart since tracking began. Choose one store to see what a single order would cost. Price Drops watches the list by default.",
    since: "v2.5.20",
    windowPath: "Wishlist",
    steps: [
      {
        title: "Add what you want",
        body: "One Add to wishlist button in the header, or select knives in the Collection and send them over in one step.",
      },
      {
        title: "Best deals first",
        body: "Up to three best deals open the page, then what changed since your last visit. The rest is grouped: On sale now, Regular price, Above regular and Out of stock.",
      },
      {
        title: "Price in context",
        body: "Each row shows price vs regular, the 90-day range, the three cheapest stores with the age of each price, and a price chart since tracking began.",
      },
      {
        title: "Order from one store",
        body: "Choose a store to see what it has in stock, what the knives cost together, and how much that is over buying each one at its best price.",
      },
    ],
    details: [
      { value: "90 days", label: "Price range per knife" },
      { value: "Since day one", label: "Price chart per knife" },
      { value: "1 store", label: "Plan a single order" },
      { value: "Start page", label: "Open BladeVault on the Wishlist" },
    ],
    docsHref: "/docs/guides/wishlist",
  },
  {
    slug: "price-drops",
    tone: "drop",
    icon: TrendingDown,
    tag: "Updated in 2.8",
    status: "updated",
    title: "Price Drops",
    detail:
      "One line per store, super-sale alerts for the rest of the collection, and a heads-up if a knife gets cheaper than you paid.",
    cta: "Watch a knife",
    visual: "spark",
    promise: "Every store that sells your knife, on one chart.",
    metaTitle: "Knife price drop tracker across stores",
    intro:
      "Price Drops checks the stores that sell the knives you monitor and records every price and stock change. It checks gently, one product at a time per store, and other stores are searched for listings you did not add yourself. What to monitor is one choice: “Wishlist only” (the default), “Everything, Wishlist first”, or “Wishlist + selected knives”. With Everything, the rest of your collection is checked after the Wishlist, at most once a day; with Wishlist + selected, the knives you choose are checked as often as the Wishlist. Either way, knives off the Wishlist speak up only for a super sale or a target price. A knife you just bought is watched for 30 more days: if its price paid is recorded and a price drop or restock puts it at least 3% below that, BladeVault tells you. The price monitoring button in the footer pauses or resumes checks, switches between the Wishlist and the whole collection, and starts Check all.",
    since: "v2.6.0",
    windowPath: "Price Drops",
    steps: [
      {
        title: "Monitor a knife",
        body: "Knives with a product link are checked in the background on a schedule you choose. Each store gets its own pace.",
      },
      {
        title: "Other stores join in",
        body: "Blade HQ, SMKW, DLT Trading, KnifeJoy and Northwest Knives are searched for the same knife, again after 1, 2 and 4 days, then once a week until found.",
      },
      {
        title: "One line per store",
        body: "The price chart draws a line for each store and names the cheapest one in stock right now.",
      },
      {
        title: "Only real moves count",
        body: "A change counts once it passes your Minimum change (5% by default). With “Everything, Wishlist first”, knives outside the Wishlist alert only on a super sale (50% below regular by default) or at their target price.",
      },
    ],
    details: [
      { value: "5+", label: "Retail stores searched" },
      { value: "5%", label: "Default minimum change" },
      { value: "1 at a time", label: "Products checked per store" },
      { value: "50%", label: "Default super-sale line" },
    ],
    docsHref: "/docs/guides/price-drops",
  },
  {
    // The slug keeps its 2.8 name so existing links and search results work.
    slug: "carry-log",
    tone: "carry",
    icon: Footprints,
    tag: "New in 2.9",
    status: "new",
    title: "Carry",
    detail:
      "A page for the knives in your pocket. Log several a day, open any past day, and see six months at a glance.",
    cta: "See what you carry",
    visual: "squares",
    kicker: "Every knife, every day",
    promise: "Know which knives you actually carry.",
    metaTitle: "Knife carry log and EDC tracker",
    intro:
      "BladeVault knows what you own. Carry shows what you use: a page with the knives in your pocket today, every day before it, and a lane for each knife with its sharpening, lubrication and cleaning on the same line. Carries stay in your vault and its backups.",
    since: "v2.8.0",
    windowPath: "Carry",
    steps: [
      {
        title: "Pick today's knives",
        body: "Select as many as you carry, or a pair you often carry together. The daily question in the Inbox works the same way.",
      },
      {
        title: "Open any day",
        body: "Use the arrows or select a square to add or remove knives on a past day. Same as yesterday fills an empty one.",
      },
      {
        title: "Read the lanes",
        body: "Each knife gets a lane over 5 weeks, 6 months or a year. Care sits on the lane, with the carries since sharpening beside it.",
      },
      {
        title: "Look back six months",
        body: "Every day is a square in the colors of its knives. Select a knife to see only the days you carried it.",
      },
    ],
    details: [
      { value: "Several", label: "Knives logged per day" },
      { value: "Any day", label: "Add past carries later" },
      { value: "1 year", label: "Longest history view" },
      { value: "Backed up", label: "Included with your vault" },
    ],
    docsHref: carryDocsHref,
  },
  {
    slug: "ai-supervisor",
    tone: "ai",
    icon: Sparkles,
    tag: "2.5",
    title: "AI supervisor",
    detail:
      "A price-aware shopping assistant: schedules the checks, retries pages and writes the daily summary.",
    cta: "Observe or act",
    visual: "bars",
    promise: "An assistant that looks over price monitoring for you.",
    metaTitle: "AI supervisor for knife price monitoring",
    intro:
      "With AI connected, the supervisor looks over all of price monitoring when something changes and decides what needs attention. In Observe it only records its plan. In Act it moves checks forward, retries failing pages, cross-checks stores and leaves advice in the Inbox, always within fixed limits.",
    since: "v2.5.10",
    windowPath: "Price Drops / Supervisor",
    steps: [
      {
        title: "Something changes",
        body: "A drop, a restock, a page failing a few checks in a row or a bot check starts a run. Bursts are batched into one.",
      },
      {
        title: "It reads the market",
        body: "Regular and target prices, the best price now, 90-day lows and every store's pace. It never sees links, notes or keys.",
      },
      {
        title: "It acts within limits",
        body: "Check a knife first, retry a page with AI, watch a knife closely for up to 72 hours, or cross-check other stores.",
      },
      {
        title: "It tells you why",
        body: "Deal and restock advice or a quick yes/no question lands in the Inbox, plus an optional daily summary.",
      },
    ],
    details: [
      { value: "Observe · Act", label: "Two modes, off by default" },
      { value: "≤ 6", label: "Advice notes a day" },
      { value: "72 h", label: "Longest close watch" },
      { value: "30", label: "Short notes it remembers" },
    ],
    docsHref: "/docs/guides/ai-setup#let-ai-supervise-price-monitoring",
  },
  {
    slug: "inbox",
    tone: "inbox",
    icon: Inbox,
    tag: "2.5",
    title: "Inbox & alerts",
    detail:
      "Price, care and system messages in one list, with a minimum change so small moves stay quiet.",
    cta: "Open the Inbox",
    stats: [
      ["Price", "2"],
      ["Maintenance", "1"],
      ["System", "1"],
    ],
    promise: "One place for everything that needs you.",
    metaTitle: "Inbox for knife price and care alerts",
    intro:
      "Price drops and restocks, care that is due, failed backups and the supervisor's notes all arrive in one Inbox behind the bell in the header. Tabs split it by kind, and alert thresholds keep small price moves from making noise. For 30 days after you buy a knife, a message marked Cheaper than you paid tells you when a store drops at least 3% below your price.",
    since: "v2.5.1",
    windowPath: "Inbox",
    steps: [
      {
        title: "Messages arrive",
        body: "Each price message shows the knife, the store, old and new price and the change in money and percent.",
      },
      {
        title: "Sort by kind",
        body: "All, Prices, Maintenance and System tabs, with Mark all read and Dismiss all for price messages.",
      },
      {
        title: "Small moves stay quiet",
        body: "A change notifies only past your Minimum change and Minimum amount, or when it hits your target price.",
      },
      {
        title: "Act from the message",
        body: "Open the knife in Market, log the care that is due, or pass a store's bot check with Solve in browser.",
      },
    ],
    details: [
      { value: "4 tabs", label: "All · Prices · Maintenance · System" },
      { value: "5%", label: "Default minimum change" },
      { value: "Target", label: "Notify at your price" },
      { value: "Desktop", label: "Optional system notifications" },
    ],
    docsHref: "/docs/guides/inbox-and-notifications",
  },
  {
    slug: "maintenance",
    tone: "care",
    icon: Wrench,
    tag: "2.5",
    title: "Maintenance",
    detail:
      "Care reminders per knife, a Coming up timeline you can reschedule, and a care history.",
    cta: "Plan care",
    stats: [
      ["Overdue", "1"],
      ["Due soon", "2"],
      ["Up to date", "21"],
    ],
    promise: "Sharpen, clean and lube on time, without a spreadsheet.",
    metaTitle: "Knife maintenance and care reminders",
    intro:
      "Maintenance has its own page in the sidebar. It shows which knives are due for sharpening, cleaning or lubrication, a Coming up timeline you can reschedule, and a Care history of every session per knife.",
    since: "v2.5.0",
    windowPath: "Maintenance",
    steps: [
      {
        title: "Set a care rhythm",
        body: "Reminders per knife for sharpening, cleaning and lubrication. Knives that need care are flagged in the collection.",
      },
      {
        title: "See what is coming",
        body: "The Coming up timeline names every knife that is due or overdue, with a color legend.",
      },
      {
        title: "Reschedule in a click",
        body: "Push care to tomorrow, next week or next month, pick an exact date, or skip it.",
      },
      {
        title: "Keep the history",
        body: "Log a quick entry or full sharpening details. Care history shows every session per knife.",
      },
    ],
    details: [
      { value: "3 kinds", label: "Sharpen · Clean · Lube" },
      { value: "Inbox", label: "Tells you when care is due" },
      { value: "Care log", label: "Searchable, per session" },
      { value: "Insights", label: "Care status dashboard" },
    ],
    docsHref: "/docs/guides/log-maintenance",
  },
  {
    slug: "achievements",
    tone: "achievements",
    icon: Trophy,
    tag: "2.5",
    title: "Achievements",
    detail:
      "100 badges in four tiers, a trophy case on Insights, and a rank from Rookie to Jedi Collector.",
    cta: "Open the trophy case",
    stats: [
      ["Gold", "12"],
      ["Platinum", "3"],
      ["Rank", "Collector"],
    ],
    promise: "Your collection, scored. Quietly, if you like.",
    metaTitle: "Knife collection achievements and badges",
    intro:
      "BladeVault awards badges as the collection grows: your 100th knife, new makers, steels and countries, care habits, complete records and lucky finds on Price Drops. Points from each tier add up to a collector rank.",
    since: "v2.5.10",
    windowPath: "Insights / Trophy case",
    steps: [
      {
        title: "Collect as usual",
        body: "Milestones, makers, steels, countries, care habits and complete records all count. Badges already met are added quietly.",
      },
      {
        title: "Unlock a badge",
        body: "A message slides in with the tier and points. Gold and Platinum add a short burst of confetti.",
      },
      {
        title: "Climb the ranks",
        body: "Bronze 10, Silver 25, Gold 50, Platinum 100 points. Your score sets a rank from Rookie to Jedi Collector.",
      },
      {
        title: "Share the card",
        body: "The Trophy case on Insights shows the closest badges. Share card saves your rank with no knives or prices.",
      },
    ],
    details: [
      { value: "100", label: "Badges in four tiers" },
      { value: "7", label: "Secret badges" },
      { value: "Permanent", label: "Selling a knife keeps them" },
      { value: "MCP", label: "get_achievements for AI" },
    ],
    docsHref: "/docs/guides/achievements",
  },
]

export const featureSlugs = features.map((feature) => feature.slug)

export function getFeature(slug: string) {
  return features.find((feature) => feature.slug === slug) ?? null
}

export function featureHref(slug: string) {
  return `/features/${slug}`
}

export function featureReleaseHref(feature: Feature) {
  return `/whats-new#${releaseAnchor(feature.since)}`
}

export const featureHashPrefix = "feature-"
