"use client"

import { ArrowUp } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

/**
 * Arrow that returns to the top of a long page. Render it right after `<main>`:
 * it sticks to the lower right of the viewport, then comes to rest in the blank
 * space below the last section, so it never covers that section or the footer.
 * The negative margin pulls it into that space without making the page longer.
 */
export function BackToTop() {
  const rowRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Phones have no free margin beside the text, so there the arrow stays
    // away while the visitor reads down and appears once they scroll back up.
    const phone = window.matchMedia("(max-width: 767px)")
    let frame = 0
    let lastY = window.scrollY
    let scrollingUp = false

    function update() {
      frame = 0
      const row = rowRef.current
      if (!row) return

      const y = window.scrollY
      // Ignore tiny moves such as touch jitter.
      if (Math.abs(y - lastY) > 8) {
        scrollingUp = y < lastY
        lastY = y
      }

      const stickyBottom = parseFloat(getComputedStyle(row).bottom) || 0
      const atRest =
        row.getBoundingClientRect().bottom <
        window.innerHeight - stickyBottom - 1
      const farDown = y > window.innerHeight * 1.5
      setVisible(farDown && (!phone.matches || scrollingUp || atRest))
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true })
    window.addEventListener("resize", scheduleUpdate)
    scheduleUpdate()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", scheduleUpdate)
      window.removeEventListener("resize", scheduleUpdate)
    }
  }, [])

  function scrollToTop() {
    // The html element's scroll-behavior makes this smooth, or instant under
    // prefers-reduced-motion.
    window.scrollTo({ top: 0 })
    // The arrow is about to hide, so keyboard focus moves to the top as well.
    document
      .querySelector<HTMLElement>("header a")
      ?.focus({ preventScroll: true })
  }

  return (
    <div
      ref={rowRef}
      className="pointer-events-none sticky bottom-4 z-40 mx-auto -mt-12 mb-1 flex w-full max-w-[1600px] justify-end px-4 sm:bottom-6 sm:px-6"
    >
      <button
        type="button"
        aria-label="Back to top"
        onClick={scrollToTop}
        className={cn(
          "pointer-events-auto inline-flex size-11 items-center justify-center rounded-lg border border-[var(--bladevault-gold)]/50 bg-card text-[var(--bladevault-title)] shadow-[0_8px_24px_rgb(46_52_23/0.16)] transition-[opacity,visibility,background-color] duration-200 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none dark:shadow-[0_8px_24px_rgb(0_0_0/0.45)]",
          !visible && "invisible opacity-0"
        )}
      >
        <ArrowUp className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
