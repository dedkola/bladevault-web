import Image from "next/image"
import type { CSSProperties } from "react"

import { ScreenshotLightbox } from "@/components/screenshot-lightbox"
import { cn } from "@/lib/utils"

import { CROP_SIZE, type HeroShot } from "./hero-shots"
import hero from "./homepage-hero.module.css"
import base from "./homepage-v3.module.css"

/**
 * One app screen in a window frame: a title bar with the screen name, the
 * cropped screenshot, and a click that opens the full window in a lightbox.
 */
export function HeroShotFrame({
  shot,
  sizes,
  eager = false,
  className,
  style,
}: {
  shot: HeroShot
  sizes: string
  eager?: boolean
  className?: string
  style?: CSSProperties
}) {
  const Icon = shot.icon
  const cropSize = shot.cropSize ?? CROP_SIZE
  return (
    <figure
      className={cn(hero.frame, className)}
      style={style}
      data-shot={shot.id}
    >
      <figcaption className={hero.frameBar}>
        <span className={base.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={hero.frameLabel}>
          <Icon aria-hidden="true" />
          {shot.label}
        </span>
        <span className={hero.frameCaption}>{shot.caption}</span>
      </figcaption>
      <ScreenshotLightbox
        src={shot.full}
        alt={shot.alt}
        title={`BladeVault ${shot.label}`}
        className={hero.frameShot}
      >
        <Image
          src={shot.crop}
          alt={shot.alt}
          width={cropSize.width}
          height={cropSize.height}
          sizes={sizes}
          quality={90}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className={hero.frameImage}
        />
      </ScreenshotLightbox>
    </figure>
  )
}
