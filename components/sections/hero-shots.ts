import {
  Heart,
  Images,
  LayoutDashboard,
  Library,
  TrendingDown,
  type LucideIcon,
} from "lucide-react"

// Real screens from the author's vault, captured at 2x (1440x900 CSS px) on
// Dec 6, 2026. `crop` is the content area without the app sidebar, `full` is
// the whole window for the lightbox.

export type ShotSize = { width: number; height: number }

export const CROP_SIZE: ShotSize = { width: 2392, height: 1496 }
export const FULL_SIZE: ShotSize = { width: 2880, height: 1800 }

// The Wishlist tile is a little narrower than 16:10, so its crop runs to the
// bottom of the window. That way it fits by width and never loses the right
// edge.
const WISHLIST_CROP_SIZE: ShotSize = { width: 2392, height: 1684 }

export type HeroShotId =
  "wishlist" | "price-drops" | "insights" | "collection" | "studio"

export type HeroShot = {
  id: HeroShotId
  label: string
  caption: string
  icon: LucideIcon
  crop: string
  /** Pixel size of `crop`. Defaults to CROP_SIZE. */
  cropSize?: ShotSize
  full: string
  alt: string
}

export const heroShots: HeroShot[] = [
  {
    id: "wishlist",
    label: "Wishlist",
    caption: "Best deals across 48 knives",
    icon: Heart,
    crop: "/screenshots/hero/wishlist-crop.webp",
    cropSize: WISHLIST_CROP_SIZE,
    full: "/screenshots/hero/wishlist.webp",
    alt: "BladeVault Wishlist: $254.61 off across 7 of 48 knives, the three best deals with sale badges, and the per-store price chart for the Native Chief Lightweight",
  },
  {
    id: "price-drops",
    label: "Price Drops",
    caption: "Every store's price, every day",
    icon: TrendingDown,
    crop: "/screenshots/hero/price-drops-crop.webp",
    full: "/screenshots/hero/price-drops.webp",
    alt: "BladeVault Market tab for the Spyderco Native Chief Lightweight: best price $122 at Amazon against a regular $215, lowest and highest seen, and a one-month price chart across seven stores",
  },
  {
    id: "insights",
    label: "Insights",
    caption: "A year of collection activity",
    icon: LayoutDashboard,
    crop: "/screenshots/hero/insights-crop.webp",
    full: "/screenshots/hero/insights.webp",
    alt: "BladeVault Insights: 227 catalogued knives from 35 makers, median blade 80.8 mm, 95% field coverage, and a four-month activity calendar",
  },
  {
    id: "collection",
    label: "Collection",
    caption: "All 227 knives, full specs",
    icon: Library,
    crop: "/screenshots/hero/collection-crop.webp",
    full: "/screenshots/hero/collection.webp",
    alt: "BladeVault Collection in grid view with blade steel, length and lock for each knife, and the knife inspector open on the Kizer Attack",
  },
  {
    id: "studio",
    label: "Studio",
    caption: "Your knives, photo first",
    icon: Images,
    crop: "/screenshots/hero/studio-crop.webp",
    full: "/screenshots/hero/studio.webp",
    alt: "BladeVault Studio: Knife of the Day, the Kizer Dingo, above a photo grid of the collection",
  },
]
