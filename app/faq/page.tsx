import type { Metadata } from "next"

import { FaqPage } from "@/components/faq/faq-page"
import { faqAnswerText, faqGroups, faqQuestions } from "@/lib/faq"
import { absoluteUrl } from "@/lib/site"

export const dynamic = "force-static"

const pageTitle = "Frequently asked questions"
const pageDescription =
  "Short answers about BladeVault: how badges are awarded, how price monitoring works and where it runs, whether it needs AI, where your data goes, what the app costs, why Wishlist items are not counted, Maintenance vs History, the Coming up timeline, and Chat."

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/faq",
  },
  twitter: {
    title: pageTitle,
    description: pageDescription,
  },
}

export default function FaqRoute() {
  const structuredData = {
    "@context": "https://schema.org",
    "@id": `${absoluteUrl("/faq")}#faq`,
    "@type": "FAQPage",
    url: absoluteUrl("/faq"),
    inLanguage: "en-US",
    name: pageTitle,
    description: pageDescription,
    mainEntity: faqQuestions.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faqAnswerText(item),
      },
    })),
    hasPart: faqGroups.map((group) => ({
      "@type": "WebPageElement",
      name: group.title,
      description: group.blurb,
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <FaqPage />
    </>
  )
}
