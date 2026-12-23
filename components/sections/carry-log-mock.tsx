import type { CSSProperties } from "react"
import {
  ChevronDown,
  Droplet,
  Footprints,
  Slice,
  SprayCan,
  Undo2,
  Wrench,
  type LucideIcon,
} from "lucide-react"

import {
  carryDayAt,
  carryDays,
  carryLanes,
  carryRunStyle,
  carryWeeks,
  type CareKind,
} from "./carry-lanes"
import styles from "./carry-log-mock.module.css"
import { KnifePhoto } from "./knife-photo"

// Coded Carry log screen from Insights, shown on the homepage and in the
// feature tour. `data-region` holds the tour steps each part illustrates.
// Figures describe an example vault, not live data.

const careIcons: Record<CareKind, LucideIcon> = {
  sharpening: Slice,
  lubrication: Droplet,
  cleaning: SprayCan,
}

const legend: [LucideIcon, string][] = [
  [Slice, "Sharpening"],
  [Droplet, "Lubrication"],
  [SprayCan, "Cleaning"],
  [Wrench, "Repairs"],
]

/** The one-tap button, shown above the log in the feature tour. */
function CarryButton() {
  return (
    <div className={styles.knifeBar} data-region="1">
      <span className={styles.knife}>
        <KnifePhoto id="bugout" className={styles.knifePhoto} sizes="64px" />
        <span>
          Bugout
          <small>Benchmade</small>
        </span>
      </span>
      <span className={styles.carryButton}>
        <span>
          <Footprints aria-hidden="true" />
          Carrying today
        </span>
        <ChevronDown aria-hidden="true" />
      </span>
    </div>
  )
}

export function CarryLogMock({ withButton = false }: { withButton?: boolean }) {
  return (
    <div className={styles.log}>
      {withButton && <CarryButton />}

      <div className={styles.head} data-region="2">
        <div>
          <p className={styles.label}>Carry log</p>
          <p className={styles.sentence}>
            Bugout has been in your pocket every day since Dec 16, 8 days in a
            row. Seamount joined on Dec 22.
          </p>
        </div>
        <span className={styles.range}>
          <span data-on>5 weeks</span>
          <span>6 months</span>
        </span>
      </div>

      <div
        className={styles.lanes}
        data-region="2 3 4"
        style={{ "--days": carryDays } as CSSProperties}
      >
        <div className={styles.columns} aria-hidden="true">
          <span className={styles.weeks}>
            {carryWeeks.map(({ day, label }) => (
              <span key={day} style={{ left: carryDayAt(day) }}>
                {label}
              </span>
            ))}
          </span>
          <span>Carries</span>
          <span>Since sharpening</span>
        </div>
        <ul>
          {carryLanes.map((lane) => {
            const CareIcon = lane.care && careIcons[lane.care.kind]
            return (
              <li
                key={lane.knife}
                className={styles.lane}
                style={{ "--lane": lane.color } as CSSProperties}
              >
                <span className={styles.knife}>
                  <KnifePhoto
                    id={lane.photo}
                    className={styles.photo}
                    sizes="72px"
                  />
                  {lane.knife}
                </span>
                <span className={styles.track}>
                  {lane.runs.map(([from, to]) => (
                    <i key={from} style={carryRunStyle(from, to)} />
                  ))}
                  {lane.care && CareIcon && (
                    <span
                      className={styles.mark}
                      style={{ left: carryDayAt(lane.care.day + 0.5) }}
                    >
                      <CareIcon aria-hidden="true" />
                    </span>
                  )}
                </span>
                <span className={styles.carries}>
                  <b>{lane.carries}</b> <small>carries</small>
                </span>
                <span className={styles.since}>
                  {lane.sinceSharpening === undefined ? (
                    <>
                      <small>Sharpening </small>not logged
                    </>
                  ) : (
                    <>
                      <b>{lane.sinceSharpening}</b> carries{" "}
                      <small>since sharpening</small>
                    </>
                  )}
                </span>
              </li>
            )
          })}
        </ul>
      </div>

      <div className={styles.foot}>
        <span className={styles.undo} data-region="4">
          <Undo2 aria-hidden="true" />
          Undo adding Dec 23
        </span>
        <span className={styles.legend} data-region="3">
          {legend.map(([Icon, label]) => (
            <span key={label}>
              <Icon aria-hidden="true" />
              {label}
            </span>
          ))}
        </span>
      </div>
    </div>
  )
}
