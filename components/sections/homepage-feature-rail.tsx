import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { FeatureRail } from "@/components/features/feature-rail"
import { releaseAnchor } from "@/lib/navigation"
import { featuredRelease, shortVersion } from "@/lib/releases"

import hero from "./homepage-hero.module.css"
import styles from "./homepage-v3.module.css"

const featuredHref = featuredRelease
  ? `/whats-new#${releaseAnchor(featuredRelease.version)}`
  : "/whats-new"

export function HomepageFeatureRail() {
  return (
    <section className={hero.rail} aria-labelledby="feature-rail-title">
      <div className={hero.railHead}>
        <div>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            What it does for you
          </p>
          <h2 id="feature-rail-title">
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
  )
}
