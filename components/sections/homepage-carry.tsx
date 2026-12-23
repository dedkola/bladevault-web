import { MousePointerClick, Rows3, Slice, Undo2 } from "lucide-react"

import { cn } from "@/lib/utils"

import { CarryLogMock } from "./carry-log-mock"
import care from "./homepage-care.module.css"
import base from "./homepage-v3.module.css"

const points = [
  {
    icon: MousePointerClick,
    title: "One tap a day",
    body: "Select Carry today on a knife's page or on Knife of the day in Studio. Tap again to undo, or open the calendar to add a past day.",
  },
  {
    icon: Rows3,
    title: "A lane for every knife",
    body: "A bar covers each run of days, in a color read from the knife's photo. Black and steel knives get a quiet color of their own.",
  },
  {
    icon: Slice,
    title: "Care on the same line",
    body: "Sharpening, lubrication, cleaning and repairs sit on the knife's lane, so you can see how much it was used between sharpenings.",
  },
  {
    icon: Undo2,
    title: "Easy to correct",
    body: "Click a day or drag across several to add or remove them, and undo the last change. Switch to 6 months for the longer view.",
  },
]

// Carry log: a tab of the homepage "collection" section.
export function CarryPanel() {
  return (
    <div className={base.journalGrid}>
      <figure className={cn(base.window, care.preview)}>
        <div className={base.windowBar}>
          <span className={base.dots} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>BladeVault / Insights</span>
          <span>Example vault</span>
        </div>
        <div
          role="img"
          aria-label="BladeVault Carry log on Insights: five knives, each on its own five-week lane with bars for the days carried and marks for sharpening, cleaning and lubrication, plus total carries and carries since sharpening"
          className={base.carryWindow}
        >
          <CarryLogMock />
        </div>
      </figure>

      <div className={base.journalSide}>
        <p className={care.summary}>
          See which knives you actually carry, day by day, and how many carries
          each one has had since its last sharpening.
        </p>
        <ul className={base.journalPoints}>
          {points.map(({ icon: Icon, title, body }) => (
            <li key={title}>
              <span className={base.featureIcon} aria-hidden="true">
                <Icon />
              </span>
              <div>
                <strong>{title}</strong>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
