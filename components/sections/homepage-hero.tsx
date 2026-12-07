import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { FeatureRail } from "@/components/features/feature-rail"
import { releaseAnchor } from "@/lib/navigation"
import { featuredRelease, shortVersion } from "@/lib/releases"
import { siteConfig } from "@/lib/site"
import { cn } from "@/lib/utils"

import { HeroChips } from "./hero-chips"
import { HeroDownload } from "./hero-download"
import { HeroShotFrame } from "./hero-shot-frame"
import { heroShots } from "./hero-shots"
import hero from "./homepage-hero.module.css"
import styles from "./homepage-v3.module.css"

const featuredHref = featuredRelease
  ? `/whats-new#${releaseAnchor(featuredRelease.version)}`
  : "/whats-new"

// Hero chips come from the featured release in data/releases.json.
const newsLinks = (featuredRelease?.highlights ?? []).slice(0, 3)

// Wishlist fills the big bento cell; the other four share a 2x2 grid. From
// 1400px the banners take a lane on each side, so the screens are narrower.
// Below 901px the bento is two columns, with Wishlist across both.
const shotSizes = {
  big: "(min-width: 1600px) 600px, (min-width: 1400px) 36vw, (min-width: 901px) 50vw, 100vw",
  small:
    "(min-width: 1600px) 290px, (min-width: 1400px) 18vw, (min-width: 901px) 25vw, 50vw",
}

export function HomepageHero() {
  return (
    <>
      <section id="overview" className={hero.hero}>
        <div className={hero.head}>
          <div>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              Local-first knife collection &middot; {siteConfig.releaseVersion}
            </p>
            <ul
              className={hero.ticker}
              aria-label={`New in BladeVault ${featuredRelease ? shortVersion(featuredRelease.version) : ""}`}
            >
              {newsLinks.map((label) => (
                <li key={label}>
                  <Link href={featuredHref} className={hero.tickerLink}>
                    <span className={styles.newBadge}>New</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <h1 className={cn(styles.heroTitle, hero.title)}>
              Your knife collection, <em>watched over.</em>
              <span className={hero.titleAsk}>Now just ask it.</span>
            </h1>
          </div>

          <div>
            {/* The first sentence names the product on its own, so search
                engines and AI answers can quote it as is. */}
            <p className={cn(styles.heroSub, hero.sub)}>
              {siteConfig.summary} Paste a link and it fills in the record, then
              keeps watching prices, care, and backups. In Chat, ask anything
              about your knives and get answers from your own records.
            </p>
            <HeroDownload />
            <div
              className={cn(styles.heroTrust, hero.trust)}
              aria-label="Product principles"
            >
              <span>Free</span>
              <span>MIT licensed</span>
              <span>No account</span>
              <span>Local SQLite</span>
              <span>Your AI, your keys</span>
            </div>
          </div>
        </div>

        <div className={hero.stage}>
          <HeroChips />

          <div className={hero.bento} aria-label="BladeVault screens">
            {heroShots.map((shot, i) => (
              <HeroShotFrame
                key={shot.id}
                shot={shot}
                eager={i === 0}
                sizes={i === 0 ? shotSizes.big : shotSizes.small}
                className={hero.bentoTile}
                style={{ animationDelay: `${120 + i * 90}ms` }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className={hero.rail} aria-labelledby="hero-rail-title">
        <div className={hero.railHead}>
          <div>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              What it does for you
            </p>
            <h2 id="hero-rail-title">
              Ask it anything. It keeps watching the rest.
            </h2>
          </div>
          <Link href={featuredHref} className={hero.railMore}>
            What&apos;s new
            {featuredRelease && ` in ${shortVersion(featuredRelease.version)}`}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <FeatureRail />
      </section>
    </>
  )
}
