import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Heart,
  Info,
  LifeBuoy,
  Mail,
  MessageSquare,
  ShieldCheck,
  TrendingDown,
  Trophy,
  Wrench,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"

import { faqCount, faqGroups, type FaqGroup, type FaqItem } from "@/lib/faq"

const groupIcons: Record<string, LucideIcon> = {
  about: Info,
  "price-monitoring": TrendingDown,
  "wishlist-ownership": Heart,
  badges: Trophy,
  "care-and-history": Wrench,
  chat: MessageSquare,
  "privacy-and-pricing": ShieldCheck,
}

const docsFaqHref = "/docs/reference/faq"

function isExternal(href: string) {
  return href.startsWith("http") || href.startsWith("mailto:")
}

function FaqEntry({ item }: { item: FaqItem }) {
  return (
    <details
      id={item.id}
      className="group vault-panel scroll-mt-24 overflow-hidden transition-colors open:border-[var(--bladevault-gold)]/70 open:bg-[var(--bladevault-gold)]/[0.035]"
    >
      <summary className="flex cursor-pointer list-none items-start gap-3 px-4 py-4 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none sm:px-5 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1 text-[15px] leading-6 font-semibold text-foreground">
          {item.question}
        </span>
        <span className="vault-icon-box mt-0.5 size-7 shrink-0 transition-colors group-open:border-[var(--bladevault-gold)]/70 group-open:bg-[var(--bladevault-gold)]/10">
          <ChevronDown
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-open:rotate-180"
          />
        </span>
      </summary>

      <div className="border-t border-border/60 px-4 pt-4 pb-5 sm:px-5">
        <p className="text-sm leading-6 font-medium text-foreground/90">
          {item.lead}
        </p>

        {item.paragraphs?.map((paragraph) => (
          <p
            key={paragraph}
            className="mt-3 text-sm leading-6 text-muted-foreground"
          >
            {paragraph}
          </p>
        ))}

        {item.bullets?.length ? (
          <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-sm leading-6 text-muted-foreground marker:text-[var(--bladevault-gold)]">
            {item.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        ) : null}

        {item.links?.length ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {item.links.map((link) =>
              isExternal(link.href) ? (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-[var(--bladevault-gold)] hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-[var(--bladevault-gold)] hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                >
                  {link.label}
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              )
            )}
          </div>
        ) : null}
      </div>
    </details>
  )
}

function FaqGroupSection({ group }: { group: FaqGroup }) {
  const Icon = groupIcons[group.id] ?? ShieldCheck

  return (
    <section
      id={group.id}
      aria-labelledby={`${group.id}-title`}
      className="scroll-mt-24"
    >
      <div className="flex items-start gap-3">
        <span className="vault-icon-box mt-0.5 size-9 border-[var(--bladevault-gold)]/40 bg-[var(--bladevault-gold)]/10">
          <Icon aria-hidden="true" className="size-4" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <h2
              id={`${group.id}-title`}
              className="text-lg font-semibold tracking-tight text-[var(--bladevault-title)]"
            >
              {group.title}
            </h2>
            <span className="vault-chip">
              {group.items.length}{" "}
              {group.items.length === 1 ? "answer" : "answers"}
            </span>
          </div>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {group.blurb}
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-2.5">
        {group.items.map((item) => (
          <FaqEntry key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}

export function FaqPage() {
  return (
    <main id="main" className="mx-auto w-full max-w-[1600px] px-4 py-4 sm:px-6">
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="hidden lg:sticky lg:top-20 lg:block">
          <nav
            aria-label="FAQ sections"
            className="vault-panel px-4 py-4 sm:px-5"
          >
            <p className="vault-label">On this page</p>
            <ul className="mt-3 grid gap-1">
              {faqGroups.map((group) => {
                const Icon = groupIcons[group.id] ?? ShieldCheck
                return (
                  <li key={group.id}>
                    <Link
                      href={`#${group.id}`}
                      className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                    >
                      <Icon
                        aria-hidden="true"
                        className="size-4 shrink-0 text-[var(--bladevault-title)]"
                      />
                      <span className="min-w-0 flex-1">{group.title}</span>
                      <span className="font-mono text-[11px] text-muted-foreground/70 tabular-nums">
                        {group.items.length}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
            <div className="mt-4 grid gap-3 border-t border-border/60 pt-4">
              <Link
                href={docsFaqHref}
                className="flex items-center gap-2 text-xs font-medium text-[var(--bladevault-title)] transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
              >
                <LifeBuoy aria-hidden="true" className="size-4" />
                Troubleshooting FAQ
              </Link>
              <Link
                href="/docs"
                className="flex items-center gap-2 text-xs font-medium text-[var(--bladevault-title)] transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
              >
                <BookOpen aria-hidden="true" className="size-4" />
                Browse the full documentation
              </Link>
            </div>
          </nav>
        </aside>

        <div className="vault-shell min-w-0 overflow-hidden">
          <header className="vault-grid border-b border-border/70 px-6 py-10 sm:px-8 sm:py-12 xl:px-10">
            <p className="vault-label">Support / FAQ</p>
            <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-[-0.035em] text-[var(--bladevault-title)] sm:text-4xl">
              Questions, answered.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
              Short, plain answers about badges, price monitoring, the Wishlist,
              care, Chat, your data, and what BladeVault costs. Open a question
              to read the answer, then follow the link into the full guide when
              you need the exact setting.
            </p>
            <ul
              className="mt-6 flex list-none flex-wrap gap-2"
              aria-label="At a glance"
            >
              <li className="vault-chip">{faqCount} answers</li>
              <li className="vault-chip">AI is optional</li>
              <li className="vault-chip">Local-first</li>
              <li className="vault-chip">Free · MIT</li>
            </ul>
            <nav aria-label="FAQ sections" className="mt-6 lg:hidden">
              <ul className="flex flex-wrap gap-2">
                {faqGroups.map((group) => {
                  const Icon = groupIcons[group.id] ?? ShieldCheck
                  return (
                    <li key={group.id}>
                      <Link
                        href={`#${group.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-[var(--bladevault-gold)] hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                      >
                        <Icon
                          aria-hidden="true"
                          className="size-3.5 text-[var(--bladevault-title)]"
                        />
                        {group.title}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </header>

          <div className="grid gap-9 p-4 sm:p-6 xl:p-8">
            {faqGroups.map((group) => (
              <FaqGroupSection key={group.id} group={group} />
            ))}
          </div>

          <div className="border-t border-border/70 bg-[var(--bladevault-gold)]/[0.04] px-4 py-6 sm:px-6 xl:px-8">
            <div className="vault-panel flex flex-col gap-4 p-5 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex items-start gap-3">
                <span className="vault-icon-box size-9 border-[var(--bladevault-gold)]/40 bg-[var(--bladevault-gold)]/10">
                  <Mail aria-hidden="true" className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Still have a question?
                  </p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Send it to support, check the troubleshooting FAQ in the
                    docs, or search the guides for the exact setting.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 xl:shrink-0 xl:flex-nowrap">
                <a
                  href="mailto:support@bladevault.pro"
                  className="vault-action"
                >
                  <Mail aria-hidden="true" className="size-4" />
                  Email support
                </a>
                <Link href={docsFaqHref} className="vault-action">
                  <LifeBuoy aria-hidden="true" className="size-4" />
                  Troubleshooting FAQ
                </Link>
                <Link href="/docs" className="vault-action">
                  <BookOpen aria-hidden="true" className="size-4" />
                  Open the docs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
