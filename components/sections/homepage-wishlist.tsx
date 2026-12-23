import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BadgePercent,
  Bell,
  ChevronDown,
  ShieldCheck,
  Store,
} from "lucide-react"

import { releaseAnchor } from "@/lib/navigation"
import { cn } from "@/lib/utils"

import { KnifePhoto, type KnifePhotoId } from "./knife-photo"
import styles from "./homepage-wishlist.module.css"
import { SuperSaleBlock } from "./super-sale-block"
import base from "./homepage-v3.module.css"

// The Wishlist of BladeVault 2.8, coded from the app's own layout: best deals,
// summary, what changed since the last visit, then the deal groups. Figures
// describe an example vault, not live data.

type PillTone = "sale" | "low" | "own" | "up" | "out"

const deals: {
  rank: string
  name: string
  photo: KnifePhotoId
  price: string
  regular: string
  off: string
  below: string
  seen: string
}[] = [
  {
    rank: "Best deal right now",
    name: "Vosteed Kroc 329",
    photo: "kroc",
    price: "$90.35",
    regular: "$139",
    off: "−35%",
    below: "$48.65 below regular price",
    seen: "vosteed.com · 2 h ago",
  },
  {
    rank: "2nd best deal",
    name: "Vosteed Raccoon TiSlim",
    photo: "raccoon",
    price: "$94.50",
    regular: "$135",
    off: "−30%",
    below: "$40.50 below regular price",
    seen: "Blade HQ · 6 h ago",
  },
  {
    rank: "3rd best deal",
    name: "Spyderco Native Chief Lightweight",
    photo: "nativeChief",
    price: "$161.25",
    regular: "$215",
    off: "−25%",
    below: "$53.75 below regular price",
    seen: "SMKW · 1 h ago",
  },
]

const summary = [
  {
    label: "All of it today",
    value: "$5,796",
    hint: "38 knives · 7 out of stock",
  },
  {
    label: "On sale now",
    value: "$639 off",
    hint: "12 of 38 below regular price",
    good: true,
  },
  {
    label: "Price Drops watches",
    value: "38 / 38",
    hint: "109 store pages",
  },
]

const news: {
  name: string
  photo: KnifePhotoId
  was?: string
  now?: string
  change: string
  tone: PillTone
  reason: string
}[] = [
  {
    name: "Kroc 329",
    photo: "kroc",
    was: "$139",
    now: "$90.35",
    change: "↓ 35%",
    tone: "sale",
    reason: "at vosteed.com",
  },
  {
    name: "Porcupine",
    photo: "porcupine",
    now: "$69",
    change: "Back in stock",
    tone: "own",
    reason: "at Blade HQ",
  },
  {
    name: "Mini Elementum",
    photo: "miniElementum",
    was: "$41.60",
    now: "$52",
    change: "↑ 25%",
    tone: "up",
    reason: "at Blade HQ",
  },
  {
    name: "Nymble",
    photo: "nymble",
    was: "$109",
    change: "Sold out",
    tone: "out",
    reason: "SMKW sold out",
  },
]

const brands = ["All 38", "Vosteed", "Spyderco", "Kizer"]

type StorePrice = {
  store: string
  price: string
  age?: string
  /** Older than three days: the app highlights the age. */
  old?: boolean
  /** The store stopped showing a price, so this one no longer counts. */
  lost?: boolean
}

const rows: {
  name: string
  specs: string
  photo: KnifePhotoId
  pills: { label: string; tone: PillTone }[]
  stores: StorePrice[]
  price: string
  regular: string
  save: string
  path: string
  move: string
}[] = [
  {
    name: "Native Chief Lightweight",
    specs: "Spyderco · C244PBK · CTS-BD1N · FRN",
    photo: "nativeChief",
    pills: [
      { label: "On sale −25%", tone: "sale" },
      { label: "90-day low", tone: "low" },
    ],
    stores: [
      { store: "SMKW", price: "$161.25", age: "1 h" },
      { store: "Blade HQ", price: "$161.25", age: "5 h" },
      { store: "DLT Trading", price: "$161.25", age: "4 d", old: true },
      { store: "Amazon", price: "$122", lost: true },
    ],
    price: "$161.25",
    regular: "$215",
    save: "save $53.75",
    path: "M0 8 L70 8 L74 30 L190 30",
    move: "Last move ↓ $53.75 · Dec 20",
  },
  {
    name: "Military 2",
    // The non-breaking hyphen keeps "G-10" on one line.
    specs: "Spyderco · C36GP2 · CPM S30V · G‑10",
    photo: "military",
    pills: [
      { label: "On sale −25%", tone: "sale" },
      { label: "You own 1", tone: "own" },
    ],
    stores: [
      { store: "SMKW", price: "$220.50", age: "1 h" },
      { store: "Blade HQ", price: "$264.60", age: "5 h" },
      { store: "DLT Trading", price: "$279.30", age: "9 h" },
    ],
    price: "$220.50",
    regular: "$294",
    save: "save $73.50",
    path: "M0 7 L60 7 L64 14 L120 14 L124 34 L190 34",
    move: "Last move ↓ $44.10 · Dec 18",
  },
]

const order: {
  title: string
  knives: { name: string; photo: KnifePhotoId; price: string; note: string }[]
}[] = [
  {
    title: "Best price here",
    knives: [
      {
        name: "Native Chief Lightweight",
        photo: "nativeChief",
        price: "$161.25",
        note: "At its best price",
      },
      {
        name: "Military 2",
        photo: "military",
        price: "$220.50",
        note: "At its best price",
      },
      {
        name: "Raccoon TiSlim",
        photo: "raccoon",
        price: "$94.50",
        note: "At its best price",
      },
    ],
  },
  {
    title: "Cheaper elsewhere",
    knives: [
      {
        name: "Kroc 329",
        photo: "kroc",
        price: "$98.10",
        note: "+$7.75 · cheapest at vosteed.com · 4 d",
      },
    ],
  },
]

const purchase = [
  { label: "Price paid", value: "$148.50" },
  { label: "Regular, kept", value: "$180" },
  { label: "You saved", value: "$31.50", good: true },
]

const storeRows = [
  { name: "Blade HQ", price: "$94.50", state: "low", note: "found by AI" },
  { name: "SMKW", price: "$94.50", state: "low", note: "lowest seen" },
  { name: "vosteed.com", price: "$135", state: "regular", note: "brand site" },
  { name: "DLT Trading", price: "$135", state: "out", note: "out of stock" },
] as const

const alsoSearched = ["KnifeJoy", "Northwest Knives", "Amazon"]

const storeStateClasses = {
  low: styles.storeLow,
  regular: styles.storeRegular,
  out: styles.storeOut,
} as const

const notes = [
  {
    icon: BadgePercent,
    title: "Best deals first",
    body: "The three biggest discounts open the page, each with its store and how long ago the price was seen.",
  },
  {
    icon: ShieldCheck,
    title: "Prices you can trust",
    body: "When a store stops showing a price for more than three days, it no longer counts as the best one.",
  },
  {
    icon: Bell,
    title: "Watched by default",
    body: "Price Drops watches the Wishlist, and each row charts the best price since tracking began.",
  },
] as const

const storesHref = `/whats-new#${releaseAnchor("v2.5.21")}`

const pillClasses: Record<PillTone, string> = {
  sale: styles.pillSale,
  low: styles.pillLow,
  own: styles.pillOwn,
  up: styles.pillUp,
  out: styles.pillOut,
}

function Pill({ tone, children }: { tone: PillTone; children: ReactNode }) {
  return <span className={cn(styles.pill, pillClasses[tone])}>{children}</span>
}

function AppWindow({ path, children }: { path: string; children: ReactNode }) {
  return (
    <div className={base.window}>
      <div className={base.windowBar}>
        <span className={base.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>BladeVault / {path}</span>
        <span className={styles.example}>Example vault</span>
      </div>
      {children}
    </div>
  )
}

function WishlistScreen() {
  return (
    <div className={styles.app}>
      <div className={styles.appHead}>
        <h3>Wishlist</h3>
        <span className={styles.control}>
          <Bell aria-hidden="true" /> 38 of 38 watched
        </span>
      </div>

      <ul className={styles.deals} aria-label="Best deals">
        {deals.map((deal) => (
          <li key={deal.name} className={styles.deal}>
            <KnifePhoto
              id={deal.photo}
              className={styles.dealPhoto}
              sizes="(min-width: 901px) 300px, 104px"
            />
            <div>
              <p className={styles.dealRank}>{deal.rank}</p>
              <h4>{deal.name}</h4>
              <p className={styles.dealPrice}>
                <b>{deal.price}</b>
                <s>{deal.regular}</s>
                <Pill tone="sale">{deal.off}</Pill>
              </p>
              <p className={styles.small}>{deal.below}</p>
              <p className={styles.small}>{deal.seen}</p>
            </div>
          </li>
        ))}
      </ul>

      <dl className={styles.summary}>
        {summary.map(({ label, value, hint, good }) => (
          <div key={label} className={styles.stat}>
            <dt>{label}</dt>
            <dd>
              <b className={good ? styles.good : undefined}>{value}</b>
              <span>{hint}</span>
            </dd>
          </div>
        ))}
      </dl>

      <section className={styles.news} aria-labelledby="wishlist-news">
        <div className={styles.newsHead}>
          <h4 id="wishlist-news">New since Monday, 9:40 AM</h4>
          <span className={styles.small}>4 knives changed</span>
        </div>
        <ul>
          {news.map((item) => (
            <li key={item.name}>
              <KnifePhoto
                id={item.photo}
                className={styles.newsPhoto}
                sizes="64px"
              />
              <div>
                <b>{item.name}</b>
                <p className={styles.newsPrice}>
                  {item.was && <s>{item.was}</s>}
                  {item.now && <b>{item.now}</b>}
                  <Pill tone={item.tone}>{item.change}</Pill>
                </p>
                <span className={styles.small}>{item.reason}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className={styles.filters} aria-hidden="true">
        {brands.map((brand, index) => (
          <span
            key={brand}
            className={styles.control}
            data-on={index === 0 || undefined}
          >
            {brand}
          </span>
        ))}
        <span className={cn(styles.control, styles.storeMenu)}>
          <Store /> Any store <ChevronDown />
        </span>
      </div>

      <section className={styles.group} aria-labelledby="wishlist-sale">
        <header className={styles.groupHead}>
          <h4 id="wishlist-sale">On sale now</h4>
          <span>Below regular price &middot; 12</span>
        </header>
        {rows.map((row) => (
          <div key={row.name} className={styles.row}>
            <KnifePhoto
              id={row.photo}
              className={styles.rowPhoto}
              sizes="72px"
            />
            <div className={styles.name}>
              <b>{row.name}</b>
              <span className={styles.small}>{row.specs}</span>
              <div className={styles.pills}>
                {row.pills.map((pill) => (
                  <Pill key={pill.label} tone={pill.tone}>
                    {pill.label}
                  </Pill>
                ))}
              </div>
            </div>
            <ul className={styles.rowStores}>
              {row.stores.map(({ store, price, age, old, lost }) => (
                <li key={store} data-lost={lost || undefined}>
                  <span>{store}</span>
                  <span>
                    {lost ? (
                      <>
                        <s>{price}</s> no price
                      </>
                    ) : (
                      price
                    )}
                  </span>
                  <span className={old ? styles.old : undefined}>{age}</span>
                </li>
              ))}
            </ul>
            <div className={styles.rowPrice}>
              <b>{row.price}</b>
              <s>{row.regular}</s>
              <span className={styles.good}>{row.save}</span>
            </div>
            <div className={styles.rowChart}>
              <svg
                viewBox="0 0 190 44"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d={`${row.path} L190 44 L0 44 Z`} />
                <path d={row.path} />
              </svg>
              <span>{row.move}</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}

function OrderScreen() {
  return (
    <div className={styles.order}>
      <div className={styles.orderHead}>
        <b>Order from one store</b>
        <span className={styles.control} aria-hidden="true">
          <Store /> SMKW <ChevronDown />
        </span>
      </div>
      {order.map((group) => (
        <div key={group.title}>
          <p className={styles.orderGroup}>
            {group.title} <span>&middot; {group.knives.length}</span>
          </p>
          <ul>
            {group.knives.map((knife) => (
              <li key={knife.name} className={styles.orderRow}>
                <i aria-hidden="true" />
                <KnifePhoto
                  id={knife.photo}
                  className={styles.orderPhoto}
                  sizes="56px"
                />
                <span>
                  <b>{knife.name}</b>
                  <span className={styles.small}>{knife.note}</span>
                </span>
                <strong>{knife.price}</strong>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className={styles.orderLeft}>
        <b>Not in this order:</b> Nymble, sold out &middot; Porcupine, only as
        another variant
      </p>
      <div className={styles.orderBar}>
        <p>
          <b>SMKW</b>
          <span>All 4 knives</span>
        </p>
        <strong>$574.35</strong>
        <p>
          <b>+$7.75 over best prices</b>
          <span>
            Before shipping and tax &middot; 1 price older than 3 days
          </span>
        </p>
      </div>
    </div>
  )
}

function PurchaseScreen() {
  return (
    <div className={styles.purchase}>
      <div className={styles.purchaseHead}>
        <KnifePhoto id="bugout" className={styles.purchasePhoto} sizes="84px" />
        <div>
          <b>Bugout</b>
          <span className={styles.small}>Benchmade &middot; bought Dec 12</span>
        </div>
      </div>
      <dl>
        {purchase.map(({ label, value, good }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className={good ? styles.good : undefined}>{value}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.cheaper}>
        <span aria-hidden="true">
          <Bell />
        </span>
        <div>
          <Pill tone="up">Cheaper than you paid</Pill>
          <b>Bugout is $135 at Blade HQ</b>
          <p className={styles.small}>
            $13.50 less than you paid. A return or price match may still be
            possible.
          </p>
        </div>
      </div>
    </div>
  )
}

export function HomepageWishlist() {
  return (
    <section id="wishlist" className={base.section}>
      <div className={base.sectionHead}>
        <p className={base.sectionKicker}>
          <span className={base.sectionNum} aria-hidden="true">
            02
          </span>
          Wishlist
          <span className={base.newBadge}>Updated in 2.8</span>
        </p>
        <h2>Know what&apos;s actually a deal.</h2>
        <p className={base.sectionIntro}>
          The Wishlist opens with your three best deals and what changed since
          your last visit. Every row shows the exact version, the cheapest
          stores and how fresh each price is.
        </p>
      </div>

      <div className={styles.stage}>
        <AppWindow path="Wishlist">
          <WishlistScreen />
        </AppWindow>
      </div>

      <div className={styles.storesRow}>
        <figure className={`${base.window} ${styles.chartWindow}`}>
          <div className={base.windowBar}>
            <span className={base.dots} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>BladeVault / Price Drops</span>
          </div>
          <Image
            src="/screenshots/live/price-drops-chart.jpg"
            alt="Price Drops details for a Vosteed Raccoon TiSlim: best price $94.50 at Blade HQ against a $135 regular price, a chart with one line per store, and Lowest seen $94.50 at SMKW"
            width={2250}
            height={1310}
            sizes="(min-width: 1100px) 62vw, 94vw"
            className={styles.chartImage}
          />
        </figure>

        <aside className={styles.storesCard} aria-labelledby="wishlist-stores">
          <p className={styles.eyebrow}>New in 2.5.18 &ndash; 2.5.21</p>
          <h3 id="wishlist-stores">Every store, one chart.</h3>
          <p className={styles.storesIntro}>
            Price Drops looks for each knife at more stores, draws one line per
            store, and names the one with the lowest price. Details open right
            under the knife&apos;s row.
          </p>
          <ul className={styles.storeList}>
            {storeRows.map((store) => (
              <li
                key={store.name}
                className={`${styles.storeItem} ${storeStateClasses[store.state]}`}
              >
                <i aria-hidden="true" />
                <span>
                  <b>{store.name}</b>
                  <small>{store.note}</small>
                </span>
                <strong>{store.price}</strong>
              </li>
            ))}
          </ul>
          <p className={styles.alsoSearched}>
            <Store aria-hidden="true" />
            Also searched: {alsoSearched.join(" · ")}
          </p>
          <Link href={storesHref} className={styles.bestLink}>
            See the release
            <ArrowRight aria-hidden="true" />
          </Link>
        </aside>
      </div>

      <div className={styles.promos}>
        <section aria-labelledby="wishlist-order">
          <p className={styles.eyebrow}>New in 2.8 &middot; One-store order</p>
          <h3 id="wishlist-order">One store, one order.</h3>
          <p className={styles.promoIntro}>
            Choose a store to see which of your knives it has in stock, what
            they cost together, and how much more that is than buying each one
            at its best price. Tick knives to count only those.
          </p>
          <AppWindow path="Wishlist / SMKW">
            <OrderScreen />
          </AppWindow>
        </section>
        <section aria-labelledby="wishlist-price-paid">
          <p className={styles.eyebrow}>New in 2.8 &middot; Price paid</p>
          <h3 id="wishlist-price-paid">Know if it got cheaper.</h3>
          <p className={styles.promoIntro}>
            Record what you paid and the regular price stays as it was. For 30
            days after you buy, BladeVault tells you when a store drops the
            knife at least 3% below your price.
          </p>
          <AppWindow path="Price paid">
            <PurchaseScreen />
          </AppWindow>
        </section>
      </div>

      <SuperSaleBlock />

      <div className={styles.notes}>
        {notes.map(({ icon: Icon, title, body }) => (
          <div key={title} className={styles.note}>
            <span className={styles.noteIcon} aria-hidden="true">
              <Icon />
            </span>
            <div>
              <b>{title}</b>
              <p>{body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
