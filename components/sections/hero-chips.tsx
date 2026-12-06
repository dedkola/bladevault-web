import Link from "next/link"
import type { CSSProperties } from "react"
import {
  BellRing,
  CloudCheck,
  Columns3,
  Link2,
  MessageSquareText,
  ShieldCheck,
  TrendingDown,
  Trophy,
  Wrench,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

import hero from "./homepage-hero.module.css"

// Floating feature banners around the hero screens. On wide screens each one
// sits in a slot beside the screens (four on the left, four on the right, one
// under the middle); below that they run as a marquee above the screens.

type ChipSlot = "l1" | "l2" | "l3" | "l4" | "r1" | "r2" | "r3" | "r4" | "bottom"

type HeroChip = {
  id: string
  slot: ChipSlot
  tone: string
  icon: LucideIcon
  label: string
  title: string
  /** Small badge after the title, e.g. a discount. */
  badge?: string
  detail: string
  href: string
  live?: boolean
  spark?: boolean
}

// Array order is the reading order and the marquee order.
const heroChips: HeroChip[] = [
  {
    id: "super-sale",
    slot: "r1",
    tone: hero.toneInbox,
    icon: BellRing,
    label: "Inbox · Super sale",
    title: "Benchmade Bugout",
    badge: "−55%",
    detail: "Found across the collection",
    href: "#feature-inbox",
    live: true,
  },
  {
    id: "price-drop",
    slot: "l1",
    tone: hero.toneDrop,
    icon: TrendingDown,
    label: "Price drop · Amazon",
    title: "Native Chief",
    badge: "$122",
    detail: "Regular $215",
    href: "#feature-price-drops",
    spark: true,
  },
  {
    id: "chat",
    slot: "r3",
    tone: hero.toneChat,
    icon: MessageSquareText,
    label: "Chat · Your records",
    title: "“Which knives need oil?”",
    detail: "Answered from your own vault",
    href: "#feature-chat",
  },
  {
    id: "compare",
    slot: "l2",
    tone: hero.toneCompare,
    icon: Columns3,
    label: "Compare · EDC list",
    title: "Side by side",
    detail: "Steel, blade, lock, weight",
    href: "/compare",
  },
  {
    id: "supervisor",
    slot: "r2",
    tone: hero.toneAi,
    icon: ShieldCheck,
    label: "AI supervisor",
    title: "Ignored a $2 wobble",
    detail: "Only real moves count",
    href: "#feature-ai-supervisor",
  },
  {
    id: "maintenance",
    slot: "l4",
    tone: hero.toneCare,
    icon: Wrench,
    label: "Maintenance log",
    title: "Every session, dated",
    detail: "Sharpen · clean · lube",
    href: "#feature-maintenance",
  },
  {
    id: "achievements",
    slot: "r4",
    tone: hero.toneAchievements,
    icon: Trophy,
    label: "Badge unlocked",
    title: "Your 100th knife",
    detail: "Rookie to Jedi Collector",
    href: "#feature-achievements",
  },
  {
    id: "backup",
    slot: "l3",
    tone: hero.toneDrive,
    icon: CloudCheck,
    label: "Backed up",
    title: "Google Drive · Dropbox",
    detail: "Plus ZIP archive download",
    href: "#backup",
  },
  {
    id: "import",
    slot: "bottom",
    tone: hero.toneImport,
    icon: Link2,
    label: "Import · Paste a link",
    title: "Record filled in",
    detail: "Specs from the product page",
    href: "#import",
  },
]

function Spark() {
  return (
    <svg className={hero.chipSpark} viewBox="0 0 48 22" aria-hidden="true">
      <path d="M1 4 L8 6 L15 5 L22 10 L29 8 L36 15 L47 18" />
      <circle cx="47" cy="18" r="2.5" />
    </svg>
  )
}

function ChipBody({ chip }: { chip: HeroChip }) {
  const Icon = chip.icon
  return (
    <>
      <span className={hero.chipIcon} aria-hidden="true">
        <Icon />
      </span>
      <span className={hero.chipText}>
        <small>
          {chip.live && <span className={hero.live} aria-hidden="true" />}
          {chip.label}
        </small>
        <strong>
          {chip.title}
          {chip.badge && <span className={hero.pct}>{chip.badge}</span>}
        </strong>
        <span>{chip.detail}</span>
      </span>
      {chip.spark && <Spark />}
    </>
  )
}

function ChipList({ copy = false }: { copy?: boolean }) {
  return (
    <ul
      className={cn(hero.chipTrack, copy && hero.chipTrackCopy)}
      aria-hidden={copy || undefined}
      inert={copy || undefined}
    >
      {heroChips.map((chip, i) => {
        const className = cn(hero.chip, chip.tone)
        // Each banner bobs at its own pace so they never move in step.
        const style = {
          "--float-duration": `${6 + ((i * 1.7) % 3.4)}s`,
          "--float-delay": `${(i * 0.9) % 4}s`,
          "--rise-delay": `${400 + i * 90}ms`,
        } as CSSProperties
        return (
          <li key={chip.id} className={hero.chipSlot} data-slot={chip.slot}>
            {chip.href.startsWith("#") ? (
              <a href={chip.href} className={className} style={style}>
                <ChipBody chip={chip} />
              </a>
            ) : (
              <Link href={chip.href} className={className} style={style}>
                <ChipBody chip={chip} />
              </Link>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export function HeroChips() {
  return (
    <div className={hero.chips} aria-label="What BladeVault keeps watching">
      <div className={hero.chipMarquee}>
        <ChipList />
        <ChipList copy />
      </div>
    </div>
  )
}
