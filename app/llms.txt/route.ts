import { featureHref, features } from "@/lib/features"
import { absoluteUrl, siteConfig } from "@/lib/site"

// Static export: rendered once at build time to out/llms.txt (https://llmstxt.org).
export const dynamic = "force-static"

export function GET() {
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.summary} It is open source (MIT), needs no account, and keeps your collection in a local SQLite database.`,
    "",
    `- Official site: ${absoluteUrl("/")}`,
    `- Source code: ${siteConfig.githubUrl}`,
    `- Downloads: ${siteConfig.releasesUrl}`,
    `- Latest version: ${siteConfig.releaseVersion}`,
    "- Platforms: macOS, Windows, Linux (AppImage and Debian). On iPhone and iPad, it runs in Safari from a self-hosted Docker or Helm instance; there is no App Store app.",
    "- Price: free",
    "",
    "## Features",
    "",
    ...features.map(
      (feature) =>
        `- [${feature.title}](${absoluteUrl(featureHref(feature.slug))}): ${feature.promise}`
    ),
    "",
    "## Learn more",
    "",
    `- [Frequently asked questions](${absoluteUrl("/faq")})`,
    `- [Documentation](${absoluteUrl("/docs")})`,
    `- [Documentation index for LLMs](${absoluteUrl("/docs/llms.txt")})`,
    `- [Release notes](${absoluteUrl("/whats-new")})`,
    `- [Knife collection app vs. spreadsheet](${absoluteUrl("/compare")})`,
    "",
  ]

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
