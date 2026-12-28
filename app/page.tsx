import type { Metadata } from "next"

import { HomepageAi } from "@/components/sections/homepage-ai"
import { HomepageCarry } from "@/components/sections/homepage-carry"
import { HomepageCollection } from "@/components/sections/homepage-collection"
import { HomepageEverywhere } from "@/components/sections/homepage-everywhere"
import { HomepageFeatureRail } from "@/components/sections/homepage-feature-rail"
import { HomepageFeatures } from "@/components/sections/homepage-features"
import { HomepageHero } from "@/components/sections/homepage-hero"
import { HomepageImport } from "@/components/sections/homepage-import"
import { HomepageWishlist } from "@/components/sections/homepage-wishlist"
import { InstallCta } from "@/components/sections/install-cta"
import styles from "@/components/sections/homepage-v3.module.css"
import { BackToTop } from "@/components/site/back-to-top"
import { absoluteUrl, siteConfig } from "@/lib/site"

export const dynamic = "force-static"

// The title starts with the name and the description opens with a plain
// "BladeVault is…" sentence, so search results and AI answers can quote them.
const pageTitle =
  "BladeVault: free knife collection app for Mac, Windows & Linux"
const pageDescription = siteConfig.description

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/",
  },
  twitter: {
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: "/opengraph-image",
        alt: "BladeVault preview card for AI Chat, automatic product-page scraping, and a local-first knife collection manager",
      },
    ],
  },
}

export default function Page() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${absoluteUrl("/")}#website`,
        url: absoluteUrl("/"),
        // Google picks the site name shown in results from these two fields.
        name: siteConfig.name,
        alternateName: [siteConfig.alternateName],
        description: pageDescription,
        inLanguage: "en-US",
      },
      {
        "@type": "Organization",
        "@id": `${absoluteUrl("/")}#organization`,
        name: siteConfig.name,
        alternateName: siteConfig.alternateName,
        url: absoluteUrl("/"),
        logo: absoluteUrl("/icon-512.png"),
        sameAs: [siteConfig.githubUrl],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${absoluteUrl("/")}#software`,
        name: siteConfig.name,
        alternateName: siteConfig.alternateName,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "macOS, Windows, Linux",
        softwareVersion: siteConfig.releaseVersion.replace(/^v/, ""),
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        license: "https://opensource.org/licenses/MIT",
        url: absoluteUrl("/"),
        image: absoluteUrl("/opengraph-image"),
        screenshot: siteConfig.screenshotPaths.map((path) => absoluteUrl(path)),
        description: pageDescription,
        isAccessibleForFree: true,
        downloadUrl: siteConfig.releasesUrl,
        featureList: siteConfig.featureList,
        author: {
          "@id": `${absoluteUrl("/")}#organization`,
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <main
        id="main"
        className="mx-auto w-full max-w-[1600px] overflow-hidden px-4 pb-4 sm:px-6"
      >
        <div className={styles.homepage}>
          <HomepageHero />
          <HomepageImport />
          <HomepageWishlist />
          <HomepageCarry />
          <HomepageCollection />
          <HomepageEverywhere />
          <HomepageFeatures />
          <HomepageFeatureRail />
          <HomepageAi />
          <div className={styles.installWrap}>
            <InstallCta />
          </div>
        </div>
      </main>
      <BackToTop />
    </>
  )
}
