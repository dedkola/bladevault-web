import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { carryDocsHref, featureHref } from "@/lib/features"
import { cn } from "@/lib/utils"

import { CarryPageMock } from "./carry-page-mock"
import { CarryQuestionMock } from "./carry-question-mock"
import styles from "./homepage-carry.module.css"
import base from "./homepage-v3.module.css"

const points = [
  {
    title: "Several knives a day",
    body: "Every tap is saved at once. The daily question stays open until you select Done.",
  },
  {
    title: "Usual pairs in one tap",
    body: "Knives you often carry together get one button. On an empty day, Same as yesterday repeats your last ones.",
  },
  {
    title: "Care on the same line",
    body: "Sharpening, lubrication, cleaning and repairs sit on each knife's lane, with its carries since the last sharpening.",
  },
  {
    title: "Six months at a glance",
    body: "Each day is a square in the colors of its knives. Select one to open that day, or a knife to see only its days.",
  },
]

export function HomepageCarry() {
  return (
    <section id="carry" className={base.section}>
      <div className={base.sectionHead}>
        <p className={base.sectionKicker}>
          <span className={base.sectionNum} aria-hidden="true">
            03
          </span>
          Carry
          <span className={base.newBadge}>New in 2.9</span>
        </p>
        <h2>Know what you really carry.</h2>
        <p className={base.sectionIntro}>
          Your collection says what you own. Carry says what you use: log the
          knives in your pocket today, open any past day, and look back over a
          whole year.
        </p>
      </div>

      {/* The id keeps old #carry-log links working. */}
      <figure id="carry-log" className={cn(base.window, styles.window)}>
        <div className={base.windowBar}>
          <span className={base.dots} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>BladeVault / Carry</span>
          <span>Example vault</span>
        </div>
        <CarryPageMock />
        <figcaption className="sr-only">
          A working example of the Carry page. Changes are not saved.
        </figcaption>
      </figure>

      <div className={styles.more}>
        <CarryQuestionMock />
        <ul className={styles.points}>
          {points.map(({ title, body }) => (
            <li key={title}>
              <strong>{title}</strong>
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </div>

      <p className={styles.links}>
        <Link href={featureHref("carry-log")}>
          Take the Carry tour
          <ArrowRight aria-hidden="true" />
        </Link>
        <Link href={carryDocsHref}>
          Read the guide
          <ArrowRight aria-hidden="true" />
        </Link>
      </p>
    </section>
  )
}
