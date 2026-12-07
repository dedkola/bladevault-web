import type { MetadataRoute } from "next"

import { getDocsNav } from "@/lib/docs"
import { featureHref, featureSlugs } from "@/lib/features"
import { absoluteUrl, absoluteVideoUrl, siteConfig } from "@/lib/site"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const docs = getDocsNav()
  const docsLastModified = new Date(docs.generatedAt)

  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: siteConfig.screenshotPaths.map((path) => absoluteUrl(path)),
      videos: siteConfig.videoEntries.map((video) => ({
        title: video.title,
        description: video.description,
        thumbnail_loc: absoluteUrl(video.thumbnailPath),
        content_loc: absoluteVideoUrl(video.path),
      })),
    },
    {
      url: absoluteUrl("/whats-new"),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...["/features", ...featureSlugs.map(featureHref)].map((path) => ({
      url: absoluteUrl(path),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "/features" ? 0.8 : 0.7,
    })),
    {
      url: absoluteUrl("/faq"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/tutorials"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/compare"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...["/privacy", "/terms"].map((path) => ({
      url: absoluteUrl(path),
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...docs.pages.map((page) => ({
      url: absoluteUrl(page.route),
      lastModified: docsLastModified,
      changeFrequency: "weekly" as const,
      priority: page.route === "/docs" ? 0.8 : 0.6,
    })),
  ]
}
