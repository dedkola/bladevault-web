"use client"

import { useRef, useState } from "react"
import type { CSSProperties, KeyboardEvent } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Droplet,
  Repeat,
  Search,
  Slice,
  SprayCan,
  X,
  type LucideIcon,
} from "lucide-react"

import {
  carryDate,
  carryKnives,
  carryLogStart,
  carryPairs,
  carryStripes,
  carryToday,
  carryWeeks,
  exampleCarryLog,
  formatCarryDay,
  getCarryKnife,
  type CareKind,
  type CarryKnife,
  type CarryKnifeId,
  type CarryLog,
} from "./carry-example"
import styles from "./carry-page-mock.module.css"
import { KnifePhoto } from "./knife-photo"

// Working copy of the app's Carry page for the homepage and the feature tour:
// one open day, the lanes and the squares, all on one day. Changes stay in the
// page and are gone after a reload. `data-region` holds the tour steps each
// part illustrates.

const careMarks: Record<CareKind, { icon: LucideIcon; label: string }> = {
  sharpening: { icon: Slice, label: "Sharpening" },
  lubrication: { icon: Droplet, label: "Lubrication" },
  cleaning: { icon: SprayCan, label: "Cleaning" },
}

/** Only the short range shows single days and care. */
const shortRange = 35
const ranges = [
  { days: shortRange, label: "5 weeks" },
  { days: 182, label: "6 months" },
  { days: 365, label: "Year" },
] as const

const squareDays = Array.from({ length: carryToday + 1 }, (_, day) => day)
const squareSteps: Record<string, number> = {
  ArrowUp: -1,
  ArrowDown: 1,
  ArrowLeft: -7,
  ArrowRight: 7,
}
const squareMonths = squareDays
  .filter((day) => carryDate(day).getUTCDate() === 1)
  .map((day) => ({
    left: `${(Math.floor(day / 7) / carryWeeks) * 100}%`,
    label: formatCarryDay(day, { month: "short" }),
  }))

const percent = (share: number) => `${share * 100}%`
const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`

const knivesOn = (log: CarryLog, day: number) =>
  carryKnives.filter(({ id }) => log[id].has(day))

function countDays(days: ReadonlySet<number>, from: number) {
  let count = 0
  for (const day of days) if (day >= from) count++
  return count
}

/** The last logged day before `day`, or null. */
function lastBefore(days: Iterable<number>, day: number) {
  let last: number | null = null
  for (const other of days) {
    if (other < day && (last === null || other > last)) last = other
  }
  return last
}

function dayTitle(day: number) {
  const ago = carryToday - day
  const name =
    ago === 0
      ? "Today"
      : ago === 1
        ? "Yesterday"
        : formatCarryDay(day, { weekday: "long" })
  return `${name}, ${formatCarryDay(day, { month: "long", day: "numeric" })}`
}

/** "3 days in a row", "last carried Dec 26" or "first carry". */
function describeRun(days: ReadonlySet<number>, day: number) {
  let length = 1
  while (days.has(day - length)) length++
  if (length > 1) return `${length} days in a row`
  const before = lastBefore(days, day)
  return before === null
    ? "first carry"
    : `last carried ${formatCarryDay(before)}`
}

function runsSince(days: ReadonlySet<number>, from: number) {
  const runs: { from: number; to: number }[] = []
  for (let day = from; day <= carryToday; day++) {
    if (!days.has(day)) continue
    const last = runs.at(-1)
    if (last?.to === day - 1) last.to = day
    else runs.push({ from: day, to: day })
  }
  return runs
}

function rangeTicks(from: number, length: number) {
  const ticks: { day: number; label: string }[] = []
  for (let day = from; day <= carryToday; day++) {
    const date = carryDate(day)
    if (length === shortRange) {
      // Mondays, without the one at the right edge.
      if (date.getUTCDay() === 1 && day < carryToday)
        ticks.push({ day, label: formatCarryDay(day) })
    } else if (
      date.getUTCDate() === 1 &&
      (length < 200 || date.getUTCMonth() % 2 === 0)
    ) {
      ticks.push({ day, label: formatCarryDay(day, { month: "short" }) })
    }
  }
  return ticks
}

const laneColor = (knife: CarryKnife) =>
  ({ "--lane": knife.color }) as CSSProperties

export function CarryPageMock() {
  const [log, setLog] = useState(exampleCarryLog)
  const [day, setDay] = useState(carryToday)
  const [range, setRange] = useState<number>(shortRange)
  const [only, setOnly] = useState<CarryKnifeId | null>(null)
  const titleRef = useRef<HTMLParagraphElement>(null)
  const squaresRef = useRef<HTMLDivElement>(null)

  function setCarried(ids: readonly CarryKnifeId[], carried: boolean) {
    setLog((current) => {
      const next = { ...current }
      for (const id of ids) {
        const days = new Set(current[id])
        if (carried) days.add(day)
        else days.delete(day)
        next[id] = days
      }
      return next
    })
  }

  function onSquaresKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = squareSteps[event.key]
    if (!step) return
    event.preventDefault()
    const next = day + step
    if (next < 0 || next > carryToday) return
    setDay(next)
    squaresRef.current
      ?.querySelector<HTMLButtonElement>(`[data-day="${next}"]`)
      ?.focus()
  }

  const held = knivesOn(log, day)
  const lastDay = lastBefore(
    carryKnives.flatMap(({ id }) => [...log[id]]),
    day
  )
  const before = lastDay === null ? [] : knivesOn(log, lastDay)

  const from = carryToday - range + 1
  const at = (other: number) => percent((other - from) / range)
  const lanes = carryKnives
    .map((knife) => ({ knife, runs: runsSince(log[knife.id], from) }))
    .filter(({ runs }) => runs.length > 0)
    .sort((left, right) => right.runs.at(-1)!.to - left.runs.at(-1)!.to)

  return (
    <div className={styles.page}>
      <div className={styles.day}>
        <div className={styles.now} data-region="1 2">
          <div className={styles.dayHead}>
            <p
              ref={titleRef}
              tabIndex={-1}
              aria-live="polite"
              className={styles.title}
            >
              {dayTitle(day)}
            </p>
            {day !== carryToday && (
              <button
                type="button"
                className={styles.button}
                onClick={() => {
                  // The button goes away on today, so the focus moves.
                  titleRef.current?.focus()
                  setDay(carryToday)
                }}
              >
                Today
              </button>
            )}
            <button
              type="button"
              aria-label="Previous day"
              disabled={day === 0}
              className={styles.iconButton}
              onClick={() => setDay(day - 1)}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next day"
              disabled={day === carryToday}
              className={styles.iconButton}
              onClick={() => setDay(day + 1)}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>

          {held.length > 0 ? (
            <ul className={styles.pocket}>
              {held.map((knife) => (
                <li key={knife.id} style={laneColor(knife)}>
                  <KnifePhoto
                    id={knife.photo}
                    className={styles.photo}
                    sizes="320px"
                  />
                  <span className={styles.heldText}>
                    <strong>{knife.name}</strong>
                    <span>
                      {[knife.maker, describeRun(log[knife.id], day)]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${knife.name}`}
                    className={styles.remove}
                    onClick={() => {
                      titleRef.current?.focus()
                      setCarried([knife.id], false)
                    }}
                  >
                    <X aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className={styles.none}>
              <p>
                {day === carryToday
                  ? "Nothing in your pocket yet"
                  : "Nothing logged for this day"}
              </p>
              {lastDay !== null && (
                <button
                  type="button"
                  className={styles.button}
                  onClick={() => {
                    titleRef.current?.focus()
                    setCarried(
                      before.map(({ id }) => id),
                      true
                    )
                  }}
                >
                  <Repeat aria-hidden="true" />
                  Same as{" "}
                  {lastDay === carryToday - 1
                    ? "yesterday"
                    : formatCarryDay(lastDay)}
                  : {before.map(({ name }) => name).join(" and ")}
                </button>
              )}
            </div>
          )}
        </div>

        <div className={styles.pick} data-region="1">
          <p className={styles.label}>Often together</p>
          {carryPairs.map(([first, second]) => {
            const pair = [getCarryKnife(first), getCarryKnife(second)]
            const all = pair.every(({ id }) => log[id].has(day))
            let together = 0
            for (const other of log[first]) {
              if (other >= 0 && other !== day && log[second].has(other))
                together++
            }
            return (
              <button
                key={first}
                type="button"
                aria-pressed={all}
                className={styles.pair}
                onClick={() => setCarried([first, second], !all)}
              >
                {pair.map((knife) => (
                  <KnifePhoto
                    key={knife.id}
                    id={knife.photo}
                    className={styles.photo}
                    sizes="64px"
                  />
                ))}
                <strong>{pair.map(({ name }) => name).join(" + ")}</strong>
                <span>{plural(together, "day", "days")}</span>
              </button>
            )
          })}
          <p className={styles.label}>Recent and pinned</p>
          <div className={styles.shelf}>
            {carryKnives.map((knife) => {
              const carried = log[knife.id].has(day)
              return (
                <button
                  key={knife.id}
                  type="button"
                  aria-pressed={carried}
                  title={knife.name}
                  onClick={() => setCarried([knife.id], !carried)}
                >
                  <KnifePhoto
                    id={knife.photo}
                    className={styles.photo}
                    sizes="150px"
                  />
                  <span>{knife.name}</span>
                </button>
              )
            })}
          </div>
          <span className={styles.search} aria-hidden="true">
            <Search />
            Another knife…
          </span>
        </div>
      </div>

      <div className={styles.look}>
        <div className={styles.history} data-region="3">
          <div className={styles.cardHead}>
            <p className={styles.heading}>History</p>
            <div
              role="group"
              aria-label="History range"
              className={styles.range}
            >
              {ranges.map(({ days, label }) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={days === range}
                  onClick={() => setRange(days)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.columns} aria-hidden="true">
            <span className={styles.ticks} data-short={range === shortRange}>
              {rangeTicks(from, range).map(({ day: tick, label }) => (
                <span key={tick} style={{ left: at(tick) }}>
                  {label}
                </span>
              ))}
            </span>
            <span>Carries</span>
            <span>Since sharpening</span>
          </div>
          <ul className={styles.lanes}>
            {lanes.map(({ knife, runs }) => {
              const care = range === shortRange ? knife.care : undefined
              const mark = care && careMarks[care.kind]
              return (
                <li key={knife.id} style={laneColor(knife)}>
                  <span className={styles.laneKnife}>
                    <KnifePhoto
                      id={knife.photo}
                      className={styles.photo}
                      sizes="64px"
                    />
                    {knife.name}
                  </span>
                  <span
                    className={styles.track}
                    data-short={range === shortRange}
                  >
                    {runs.map((run) => (
                      <i
                        key={run.from}
                        style={{
                          left: at(run.from),
                          width: `calc(${percent((run.to - run.from + 1) / range)} - 1px)`,
                        }}
                      />
                    ))}
                    {care && mark && (
                      <span
                        role="img"
                        aria-label={`${mark.label}, ${formatCarryDay(care.day)}`}
                        title={`${mark.label}, ${formatCarryDay(care.day)}`}
                        className={styles.mark}
                        style={{ left: at(care.day + 0.5) }}
                      >
                        <mark.icon aria-hidden="true" />
                      </span>
                    )}
                  </span>
                  <span className={styles.carries}>
                    <b>{countDays(log[knife.id], carryLogStart)}</b>{" "}
                    <small>carries</small>
                  </span>
                  <span className={styles.since}>
                    {knife.sharpened === undefined
                      ? "not logged"
                      : plural(
                          countDays(log[knife.id], knife.sharpened + 1),
                          "carry",
                          "carries"
                        )}
                    <small> since sharpening</small>
                  </span>
                </li>
              )
            })}
          </ul>
        </div>

        <div className={styles.half} data-region="2 4">
          <div className={styles.cardHead}>
            <p className={styles.heading}>Last 6 months</p>
          </div>
          <div className={styles.calendar}>
            <div className={styles.months} aria-hidden="true">
              {squareMonths.map(({ left, label }) => (
                <span key={label} style={{ left }}>
                  {label}
                </span>
              ))}
            </div>
            <div
              ref={squaresRef}
              role="group"
              aria-label="Days of the last 6 months"
              className={styles.squares}
              onKeyDown={onSquaresKeyDown}
            >
              {squareDays.map((other) => {
                const knives = knivesOn(log, other)
                const label = `${formatCarryDay(other)}: ${knives.map(({ name }) => name).join(" and ") || "nothing logged"}`
                return (
                  <button
                    key={other}
                    type="button"
                    data-day={other}
                    data-dim={(only && !log[only].has(other)) || undefined}
                    tabIndex={other === day ? 0 : -1}
                    aria-pressed={other === day}
                    aria-label={label}
                    title={label}
                    style={{ background: carryStripes(knives) }}
                    onClick={() => setDay(other)}
                  />
                )
              })}
            </div>
          </div>
          <div
            role="group"
            aria-label="Show the days of one knife"
            className={styles.legend}
          >
            {carryKnives.map((knife) => {
              const days = countDays(log[knife.id], 0)
              if (!days) return null
              return (
                <button
                  key={knife.id}
                  type="button"
                  aria-pressed={only === knife.id}
                  onClick={() => setOnly(only === knife.id ? null : knife.id)}
                >
                  <i style={{ background: knife.color }} />
                  {knife.shortName ?? knife.name}
                  <span>
                    {days}
                    <span className="sr-only">
                      {days === 1 ? " day" : " days"}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
