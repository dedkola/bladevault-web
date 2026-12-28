export type FaqLink = {
  label: string
  href: string
}

export type FaqItem = {
  id: string
  question: string
  /** One-sentence answer shown first. */
  lead: string
  paragraphs?: readonly string[]
  bullets?: readonly string[]
  links?: readonly FaqLink[]
}

export type FaqGroup = {
  id: string
  title: string
  blurb: string
  items: readonly FaqItem[]
}

// Answers stay within what the guides in dedkola/bladevault/docs say the app
// does. Each question links to the full guide instead of repeating every
// setting.
export const faqGroups: readonly FaqGroup[] = [
  {
    id: "about",
    title: "About BladeVault",
    blurb: "What the app is, where to get it, and which devices it runs on.",
    items: [
      {
        id: "what-is-bladevault",
        question: "What is BladeVault?",
        lead: "BladeVault is a free, open-source app for tracking your knife collection on Mac, Windows and Linux, with your data stored locally on your own computer.",
        paragraphs: [
          "You add knives by pasting a product link or by hand, then keep notes, photos, care reminders, and history for each one. The Wishlist and Price Drops watch store prices for knives you want, and Chat answers questions about your collection from your own records.",
          "BladeVault is MIT licensed and needs no account. The source code is public on GitHub.",
        ],
        links: [
          { label: "Features", href: "/features" },
          { label: "Quickstart", href: "/docs/get-started/quickstart" },
        ],
      },
      {
        id: "official-download",
        question: "Where do I download the official BladeVault?",
        lead: "From bladevault.pro or from the Releases page of the dedkola/bladevault repository on GitHub.",
        paragraphs: [
          "Both point to the same builds: a DMG for macOS, an installer for Windows, and an AppImage or Debian package for Linux. You can also run it with Docker or Helm on your own server.",
        ],
        links: [
          {
            label: "Desktop install guide",
            href: "/docs/installation/desktop",
          },
          {
            label: "Releases on GitHub",
            href: "https://github.com/dedkola/bladevault/releases/latest",
          },
        ],
      },
      {
        id: "iphone-ipad",
        question: "Is there an iPhone or iPad app?",
        lead: "There is no App Store app. You can use BladeVault on an iPhone or iPad in Safari through a self-hosted instance.",
        paragraphs: [
          "Run BladeVault with Docker or Helm on a computer or server at home, then open it in Safari on the iPhone or iPad. Turn on App lock when others share that network.",
        ],
        links: [
          { label: "Docker install", href: "/docs/installation/docker" },
          {
            label: "Docs FAQ",
            href: "/docs/reference/faq#can-i-use-bladevault-on-an-iphone-or-ipad",
          },
        ],
      },
    ],
  },
  {
    id: "price-monitoring",
    title: "Price monitoring",
    blurb: "How Price Drops checks stores, where it runs, and when AI helps.",
    items: [
      {
        id: "how-monitoring-works",
        question: "How does the monitoring system work?",
        lead: "Price Drops checks the stores that sell the knives you monitor, records every price and stock change, and alerts you only about moves that pass your thresholds.",
        paragraphs: [
          "A knife with a source URL is monitored automatically. Each store has its own queue and its own pace: BladeVault sends one request at a time, waits about a minute between requests by default, and respects the store’s robots.txt crawl delay. Each link is checked every 6 hours, every 12 hours, or once a day (the default).",
          "Every store is checked independently, so a slow store never holds up a fast one. Failed checks retry with increasing delays, and a store that answers slowly or shows a bot check is slowed down or paused instead of being hammered. Each store keeps its own history, so the price chart shows the real movement per store.",
        ],
        bullets: [
          "What gets checked is one setting: Wishlist only (the default), Everything with the Wishlist first, or the Wishlist plus selected knives.",
          "A change is counted once it passes your Minimum change, 5% by default, so currency conversions and tiny wobbles stay out of the way.",
          "A knife can have up to 10 store sources, including its original product link and other stores you add.",
        ],
        links: [
          {
            label: "Price Drops guide",
            href: "/docs/guides/price-drops",
          },
          { label: "Feature tour", href: "/features/price-drops" },
        ],
      },
      {
        id: "monitoring-local-or-remote",
        question: "Does price monitoring run remotely or on my own computer?",
        lead: "On your own computer or server — never on a BladeVault cloud.",
        paragraphs: [
          "Price monitoring runs inside the app: the desktop app for macOS, Windows, and Linux, a Docker or Helm self-hosted instance, or a source checkout. The static browser preview has no monitoring.",
          "Requests go from your machine to the stores you monitor. Nothing is handed to a BladeVault server. If you close the desktop app, scheduled checks stop unless you turn on Settings → Price monitoring → Desktop app → Keep running in the background. Otherwise, overdue pages are checked at the normal pace the next time the app starts.",
        ],
        links: [
          {
            label: "How checks are scheduled",
            href: "/docs/guides/price-drops#how-checks-are-scheduled",
          },
        ],
      },
      {
        id: "price-drops-vs-wishlist",
        question: "What’s the difference between Price Drops and the Wishlist?",
        lead: "Price Drops is the monitoring engine. The Wishlist is the shopping shortlist that sits on top of it.",
        paragraphs: [
          "Price Drops checks the stores, keeps each store’s price and stock history, draws the charts, and sends alerts. It answers: what changed, where, and what needs attention?",
          "The Wishlist is a curated list of knives you plan to buy, grouped by how good today’s price is. It uses the same monitored prices, and it is the default scope for scheduled checks, so a knife on the Wishlist is watched first. It answers: which knife I want is actually a deal right now?",
        ],
        bullets: [
          "A knife can be in your collection without being on the Wishlist. Monitoring can still cover it with Everything or Wishlist + selected knives.",
          "The Wishlist shows the best price against the regular price, the 90-day range, and a price chart since tracking began. The three best deals come first, then what changed since your last visit.",
          "Removing a knife from the Wishlist never deletes the knife or its price history.",
        ],
        links: [
          { label: "Wishlist guide", href: "/docs/guides/wishlist" },
          {
            label: "Price Drops guide",
            href: "/docs/guides/price-drops",
          },
        ],
      },
      {
        id: "monitor-whole-collection",
        question:
          "Can I monitor prices for my whole collection, not just my wishlist?",
        lead: "Yes. Set What to monitor to Everything, Wishlist first.",
        paragraphs: [
          "Wishlist only is the default, not a limit. With Everything, Wishlist first, Wishlist links are checked first at each store, then the rest of the collection at most once a day after them.",
          "The rest of the collection is quieter on purpose: it notifies you only about a super sale, 50% below the regular price by default, or a drop to that knife’s target price. Smaller drops, increases, and stock changes stay out of your Inbox. The super-sale threshold and other options are under Settings → Notifications → Knives off the Wishlist.",
        ],
        links: [
          {
            label: "Which knives are monitored",
            href: "/docs/guides/price-drops#which-knives-are-monitored",
          },
        ],
      },
      {
        id: "monitor-selected-knives",
        question:
          "Can I monitor prices for selected knives that aren’t on my wishlist?",
        lead: "Yes. Choose Wishlist + selected knives under What to monitor and pick the knives you want.",
        paragraphs: [
          "The Wishlist is always checked too, and chosen knives are checked as often as the Wishlist without being on it. Like the rest of the collection, chosen knives off the Wishlist notify only about a super sale or their target price. You can also control a single knife from its Market tab → Manage sources with Auto, Always monitor, or Never monitor.",
          "A monitored knife needs a product link, not a stored regular price. Without a regular price there is simply nothing to compare the store price against.",
        ],
        links: [
          {
            label: "Which knives are monitored",
            href: "/docs/guides/price-drops#which-knives-are-monitored",
          },
        ],
      },
      {
        id: "ai-for-monitoring",
        question: "Do I need to connect an AI for price monitoring?",
        lead: "No. Price monitoring works fully without AI.",
        paragraphs: [
          "BladeVault reads store pages with its own page parsers. AI is optional and off by default. It only steps in after you connect a provider and turn on Use AI, and it covers the cases the parsers cannot: a price they miss, a cookie banner or variant picker, a page that moved, or a change worth double-checking.",
          "With AI off, scheduled checks, price history, charts, and alerts all keep working exactly as before.",
        ],
        links: [
          {
            label: "AI setup guide",
            href: "/docs/guides/ai-setup",
          },
        ],
      },
      {
        id: "what-ai-does-for-monitoring",
        question: "What do I connect an AI to price monitoring for?",
        lead: "To cover the pages a parser cannot read and to supervise the checks — all optional.",
        bullets: [
          "Read prices the page parsers miss, including prices hidden behind a cookie banner, age prompt, pop-up, or variant picker.",
          "Resolve failing checks step by step and remember what worked, so later checks can replay it without AI.",
          "Confirm a price change against the page before it notifies you.",
          "Find pages that moved and search other stores, such as Blade HQ, SMKW, DLT Trading, KnifeJoy, and Northwest Knives.",
          "Supervise monitoring in Observe or Act mode: reorder checks, retry failing pages, watch a knife closely near its target price, and leave advice in the Inbox.",
          "Write the optional daily summary and review each store’s pacing.",
        ],
        paragraphs: [
          "Any OpenAI-compatible endpoint works: OpenAI, a gateway, or a local Ollama or LM Studio server. A local model keeps everything on your computer. AI can never buy, sign in, fill forms, leave the store’s site, or solve a bot check for you.",
        ],
        links: [
          {
            label: "Optional AI assistance",
            href: "/docs/guides/price-drops#optional-ai-assistance",
          },
          { label: "AI supervisor", href: "/features/ai-supervisor" },
        ],
      },
    ],
  },
  {
    id: "wishlist-ownership",
    title: "Wishlist & ownership",
    blurb: "What counts as yours, what you paid, and what you carry.",
    items: [
      {
        id: "wishlist-not-counted",
        question: "Why are wishlist items not counted in my collection?",
        lead: "Because adding a knife to the Wishlist marks it as a planned purchase, not something you own yet.",
        paragraphs: [
          "Planned purchases stay on the Wishlist and in Price Drops, with monitoring and store search as usual, but they are left out of collection totals, Insights, achievements, care reminders, and collection history until you mark them as bought. That keeps a wish from inflating your collection.",
          "When you buy it, select Bought it on its Wishlist row or page and enter the price and date. The knife moves into your collection on that date, leaves the Wishlist, and keeps its store links and price history.",
        ],
        bullets: [
          "Already own a knife but want to watch its price? Keep it on the Wishlist with Ownership set to In my collection.",
          "Settings → Appearance → Show wishlist items in Collection only lists them there. They still do not count toward totals, Insights, or achievements.",
          "A planned purchase cannot silently disappear: the × asks whether to mark it bought, choose Already own it, or delete it.",
        ],
        links: [
          {
            label: "Wishlist guide",
            href: "/docs/guides/wishlist#knives-you-dont-own-yet",
          },
        ],
      },
      {
        id: "cheaper-after-buying",
        question:
          "Will BladeVault tell me if a knife gets cheaper after I buy it?",
        lead: "Yes, for 30 days after you buy it, if you recorded what you paid.",
        paragraphs: [
          "Select Bought it on the knife’s Wishlist row or page and enter the price and date. The price paid is stored apart from the regular price, which stays as it was, so later discounts are still measured correctly.",
          "You get a message when a price drop or a restock puts the knife at least 3% below what you paid, in the same currency. It is one message per knife, and another only if the price goes lower still.",
        ],
        links: [
          {
            label: "Price Drops guide",
            href: "/docs/guides/price-drops#cheaper-than-you-paid",
          },
        ],
      },
      {
        id: "log-a-carry",
        question: "How do I log which knives I carried?",
        lead: "Open Carry and select every knife in your pocket.",
        paragraphs: [
          "Each tap is saved at once, and a second tap takes the knife off again. Use the arrows to open a past day. Once a day the Inbox also asks what you carry, and the question stays open until you select Done. A knife’s page and Knife of the day in Studio have a Carry today button.",
          "Carries are part of your vault and its backups. They don’t appear in History, and wishlist-only and sold knives can’t be logged.",
        ],
        links: [
          {
            label: "Carry guide",
            href: "/docs/guides/carry",
          },
          { label: "Feature tour", href: "/features/carry-log" },
        ],
      },
    ],
  },
  {
    id: "badges",
    title: "Badges & milestones",
    blurb: "What the trophy case rewards and how unlocks arrive.",
    items: [
      {
        id: "how-badges-are-awarded",
        question: "How does the system award badges?",
        lead: "Automatically, from what is already in your vault — there is no badge to claim or manual step.",
        paragraphs: [
          "BladeVault has 100 badges in four tiers. Each tier carries points — Bronze 10, Silver 25, Gold 50, Platinum 100 — and your total sets a collector rank from Rookie to Jedi Collector.",
          "Badges cover milestones such as your 100th knife, new makers, steels and countries, care habits, complete records, and lucky finds on Price Drops. Market badges need price monitoring, money badges count prices in USD, EUR, GBP, CHF, CAD, and AUD, and collection-wide badges need at least 10 knives.",
        ],
        bullets: [
          "When you turn achievements on, every badge your vault already qualifies for is added quietly.",
          "An unlock slides in with its tier and points. Gold and Platinum add a short confetti burst unless reduced motion is on.",
          "Badges are permanent: selling or deleting a knife later never takes one away.",
        ],
        links: [
          {
            label: "Achievements guide",
            href: "/docs/guides/achievements",
          },
          { label: "Feature tour", href: "/features/achievements" },
        ],
      },
    ],
  },
  {
    id: "care-and-history",
    title: "Care & history",
    blurb:
      "The difference between planned care and the record of what changed.",
    items: [
      {
        id: "maintenance-vs-history",
        question: "What’s the difference between Maintenance and History?",
        lead: "Maintenance plans care. History records what happened.",
        paragraphs: [
          "Maintenance is the care side: which knives are due or overdue for sharpening, cleaning, or lubrication, what is coming up, the reminders, and every logged session per knife. You can reschedule a job without logging care, or open a knife and add a dated entry with notes and sharpening details.",
          "History is the vault’s activity log. It records knife additions, metadata edits, deletions, and maintenance events. Search by knife, field, value, or source; filter by event type and date; expand an entry to see before-and-after values. History has no undo — to correct something, edit the knife itself.",
        ],
        links: [
          {
            label: "Maintenance guide",
            href: "/docs/guides/log-maintenance",
          },
          {
            label: "History guide",
            href: "/docs/guides/review-collection-activity",
          },
        ],
      },
      {
        id: "coming-up-chart",
        question:
          "What does the “Coming up” chart on the Maintenance page show?",
        lead: "It is a 30-day care timeline: overdue jobs on the left and every deadline in the next 30 days on the right, one pin per job.",
        paragraphs: [
          "Each pin is a knife’s upcoming sharpening, cleaning, or lubrication. Select a pin to push that job to Tomorrow, Next week, Next month, or a chosen day — the pin is then marked Rescheduled. Skip this time moves it one full interval ahead, and Go to knife page opens the knife.",
          "Logging the care resets the job as usual. The left side makes overdue work hard to miss; the right side shows what is coming, so you can plan around it.",
        ],
        links: [
          {
            label: "Maintenance guide",
            href: "/docs/guides/log-maintenance#review-care-across-the-collection",
          },
        ],
      },
    ],
  },
  {
    id: "chat",
    title: "Chat",
    blurb: "What the assistant can see, and what it cannot change.",
    items: [
      {
        id: "what-is-chat",
        question: "What is the Chat tab?",
        lead: "Chat is BladeVault’s built-in assistant for your own collection: ask in plain language and get an answer built from your records.",
        paragraphs: [
          "It uses the same AI connection as price monitoring, but runs separately. In Limited usage mode, Chat has its own daily request and token budgets, and it never uses the price-monitoring budget (or the other way around).",
          "A message can make up to six read-only lookups in your vault, and each answer shows the knife cards and price tables it was built from as steps you can open. Chat cannot change anything: ask it to edit a knife and it tells you where to do that in the app.",
        ],
        bullets: [
          "Chats are saved in the vault and included in backups. Search, rename, archive, or delete them from the chat list.",
          "Each chat has its own model and reasoning level: Off, Low, Medium, or High.",
          "Chat needs the desktop, Docker, or server runtime — not the static browser preview.",
          "The knife records it looks up are sent to your AI provider, but knife notes never are. A local model keeps everything on your computer.",
        ],
        links: [
          { label: "Chat guide", href: "/docs/guides/chat" },
          { label: "Feature tour", href: "/features/chat" },
        ],
      },
    ],
  },
  {
    id: "privacy-and-pricing",
    title: "Privacy & pricing",
    blurb: "What leaves your device, what it costs, and what stays yours.",
    items: [
      {
        id: "what-data-is-sent",
        question: "What data is sent, and where?",
        lead: "Nothing is sent to BladeVault servers. Your vault stays on your device, and data moves only between the app and the services a feature needs.",
        bullets: [
          "Collection, notes, photos, settings, and price history stay in your local BladeVault data folder and SQLite database.",
          "Google Drive or Dropbox backup: the archive travels directly between the app and your own Drive or Dropbox folder. It never passes through BladeVault servers.",
          "Price monitoring, on by default for knives with a product link, requests those product pages directly from the stores you monitor.",
          "Product import fetches the page you choose directly from that store.",
          "AI: the content each request needs goes to the OpenAI-compatible provider you configure. Notes, photos, and keys are never sent. A local model keeps everything on your computer.",
          "There are no crash reports or usage statistics since version 2.6.9, and no account is required.",
        ],
        links: [
          { label: "Privacy policy", href: "/privacy" },
          { label: "Your data", href: "/docs/reference/data" },
        ],
      },
      {
        id: "is-it-free",
        question: "Is the app free, and will it ever be paid?",
        lead: "Yes. BladeVault is free, MIT licensed, and needs no account.",
        paragraphs: [
          "There is no subscription, no paid tier, and no feature locked behind an account. The source is MIT licensed, so you can run, inspect, and modify the version you have. There are no plans to make it paid, and the release you download stays free to use and self-host.",
          "The only possible costs are third-party services you choose: a paid AI provider or the Google Drive or Dropbox storage you already have. A local AI model with Ollama or LM Studio has no API bill.",
        ],
        links: [
          { label: "Terms of Service", href: "/terms" },
          {
            label: "Source on GitHub",
            href: "https://github.com/dedkola/bladevault",
          },
        ],
      },
    ],
  },
]

export const faqCount = faqGroups.reduce(
  (total, group) => total + group.items.length,
  0
)

export function faqAnswerText(item: FaqItem) {
  const parts: string[] = [item.lead, ...(item.paragraphs ?? [])]
  if (item.bullets?.length) {
    parts.push(item.bullets.map((bullet) => `• ${bullet}`).join("\n"))
  }
  return parts.join("\n\n")
}

export const faqQuestions = faqGroups.flatMap((group) => group.items)
