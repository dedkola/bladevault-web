export type VideoTutorial = {
  id: string
  title: string
  description: string
  category: string
  /** YouTube upload time, ISO 8601 with offset. Google requires it on VideoObject. */
  uploadDate: string
}

export const tutorialPlaylistUrl =
  "https://www.youtube.com/playlist?list=PLepwjAtXgkt4"

export const videoTutorials: readonly VideoTutorial[] = [
  {
    id: "yurbpv0JY80",
    title: "BladeVault Overview",
    description:
      "A quick tour of the collection manager, from your first record to the views that help you understand the whole vault.",
    category: "Start here",
    uploadDate: "2026-07-12T02:46:52-07:00",
  },
  {
    id: "5co8rHxLZgE",
    title: "Add Your First Knife",
    description:
      "Start with a first entry and see how BladeVault turns one knife into a useful, searchable record.",
    category: "Getting started",
    uploadDate: "2026-07-12T02:46:42-07:00",
  },
  {
    id: "MftvtfNx570",
    title: "Install BladeVault on macOS",
    description:
      "Follow the macOS installation flow from download to first launch.",
    category: "Setup",
    uploadDate: "2026-07-12T02:46:47-07:00",
  },
  {
    id: "AHexGVYq_yc",
    title: "Install BladeVault on Windows 11",
    description:
      "Get BladeVault running on Windows 11 and ready for your collection.",
    category: "Setup",
    uploadDate: "2026-07-12T02:46:37-07:00",
  },
  {
    id: "vOOuwQlW0hI",
    title: "Batch Import Multiple Knives from URLs",
    description:
      "Bring several product pages into the vault in one guided batch-import workflow.",
    category: "Import",
    uploadDate: "2026-10-19T07:05:50-07:00",
  },
  {
    id: "GJiksvGPBs0",
    title: "Create and Save Knife Comparison Lists",
    description:
      "Compare knives side by side and keep named lists for the questions you revisit.",
    category: "Compare",
    uploadDate: "2026-10-19T07:14:09-07:00",
  },
  {
    id: "kApN2egnnRo",
    title: "Backup and Restore Your Knife Collection",
    description:
      "Create a local ZIP backup and restore your collection when you need a dependable way back.",
    category: "Protect",
    uploadDate: "2026-10-20T01:00:16-07:00",
  },
  {
    id: "xxyMIwL4gBU",
    title: "Import Knives from Product URLs",
    description:
      "See the automatic product-page import flow and how to review a scraped record before saving it.",
    category: "Import",
    uploadDate: "2026-10-20T01:07:28-07:00",
  },
  {
    id: "H5Vg5duWKlY",
    title: "Save and Capture Knife Product Pages",
    description:
      "Capture a product page alongside its record so the source stays close to the data.",
    category: "Sources",
    uploadDate: "2026-10-20T01:18:46-07:00",
  },
  {
    id: "dTpAvL_w9n4",
    title: "Activity Logs and Change History",
    description:
      "Track updates across the collection with a clear history of changes.",
    category: "Maintain",
    uploadDate: "2026-10-20T01:29:47-07:00",
  },
  {
    id: "iFuS-uAehS4",
    title: "Customize Your Knife Collection",
    description:
      "Adjust appearance, layout, and themes so the vault works the way you want to use it.",
    category: "Customize",
    uploadDate: "2026-10-20T01:46:34-07:00",
  },
  {
    id: "2lhAQx7TqQE",
    title: "Collection Insights and Analytics",
    description:
      "Explore the patterns, materials, makers, and completeness of your own collection.",
    category: "Insights",
    uploadDate: "2026-10-20T02:00:46-07:00",
  },
  {
    id: "l3erNRSJTfM",
    title: "Custom Fields",
    description:
      "Add your own specifications and filters when the standard fields are not enough.",
    category: "Customize",
    uploadDate: "2026-10-20T02:06:57-07:00",
  },
  {
    id: "gbo1asWI9wo",
    title: "Model Families and Variants",
    description:
      "Keep different versions of the same model together without flattening their individual details.",
    category: "Organize",
    uploadDate: "2026-10-20T02:16:50-07:00",
  },
  {
    id: "VCxAo_N0_EE",
    title: "Edit Knife Details",
    description:
      "Update specifications, images, and missing fields as your records get better over time.",
    category: "Maintain",
    uploadDate: "2026-10-20T02:31:51-07:00",
  },
  {
    id: "4EXzNb24Odw",
    title: "Bulk Pin and Unpin Knives",
    description:
      "Organize favorite knives in a few deliberate actions with bulk pin and unpin controls.",
    category: "Organize",
    uploadDate: "2026-10-20T02:43:08-07:00",
  },
  {
    id: "gzKZdG84TFk",
    title: "Data Completeness and Quality",
    description:
      "Find missing specifications and work through the records that need another pass.",
    category: "Maintain",
    uploadDate: "2026-10-20T02:53:18-07:00",
  },
  {
    id: "M5ohytCLeCU",
    title: "Smart Collections",
    description:
      "Save a question as a live filter so the view keeps updating with your vault.",
    category: "Organize",
    uploadDate: "2026-10-20T02:59:19-07:00",
  },
  {
    id: "_Yrw6v5V1yc",
    title: "Knife Maintenance Tracking",
    description:
      "Keep sharpening, cleaning, and service history alongside the knife it belongs to.",
    category: "Care",
    uploadDate: "2026-10-20T03:08:11-07:00",
  },
]

export function youtubeEmbedUrl(id: string) {
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`
}

export function youtubeWatchUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}`
}

export function youtubeThumbnailUrl(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
}
