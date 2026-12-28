import type { Metadata } from "next"

import { CompetitionPage } from "@/components/competition/competition-page"

export const dynamic = "force-static"

const pageTitle = "Knife collection app vs. spreadsheet"
const pageDescription =
  "Should you track your knife collection in a spreadsheet, an inventory app, a DIY database, or BladeVault? See what each does well and which one fits you."

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/compare",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/compare",
  },
  twitter: {
    title: pageTitle,
    description: pageDescription,
  },
}

export default function ComparePage() {
  return <CompetitionPage />
}
