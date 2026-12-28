import type { KnifePhotoId } from "./knife-photo"

// The example carry log behind the Carry page mock, the daily question and the
// squares on the feature card. Days are numbers: 0 is Monday, Jul 6, 2026 and
// `carryToday` is Monday, Dec 28, 26 weeks later.

export const carryToday = 175
export const carryWeeks = 26

const firstDay = Date.UTC(2026, 6, 6)
const dayLength = 86_400_000

/** The log repeats once, this many days earlier, to fill the year view. */
const repeatAfter = 189
export const carryLogStart = -repeatAfter

export type CareKind = "sharpening" | "lubrication" | "cleaning"

export type CarryKnifeId =
  "bugout" | "babyBanter" | "seamount" | "razel" | "paraMilitary" | "elementum"

export type CarryKnife = {
  id: CarryKnifeId
  name: string
  /** Shorter name for the legend. */
  shortName?: string
  maker?: string
  photo: KnifePhotoId
  /** Bar and square color, close to the knife's photo as in the app. */
  color: string
  /** Days carried in a row, as [first, last] day. */
  runs: readonly (readonly [from: number, to: number])[]
  care?: { day: number; kind: CareKind }
  /** Day of the last sharpening; missing when none was logged. */
  sharpened?: number
}

export const carryKnives: readonly CarryKnife[] = [
  {
    id: "bugout",
    name: "Bugout",
    maker: "Benchmade",
    photo: "bugout",
    color: "#2f6b55",
    runs: [
      [3, 9],
      [20, 31],
      [45, 52],
      [70, 84],
      [101, 112],
      [130, 138],
      [144, 146],
      [155, 157],
      [170, 175],
    ],
    care: { day: 169, kind: "sharpening" },
    sharpened: 169,
  },
  {
    id: "babyBanter",
    name: "Baby Banter 2",
    maker: "CIVIVI",
    photo: "babyBanter",
    color: "#6b7350",
    runs: [
      [10, 14],
      [22, 23],
      [29, 30],
      [32, 36],
      [47, 48],
      [60, 66],
      [90, 95],
      [106, 107],
      [120, 125],
      [136, 139],
      [148, 152],
      [156, 157],
      [171, 172],
      [175, 175],
    ],
    care: { day: 153, kind: "lubrication" },
    sharpened: 121,
  },
  {
    id: "seamount",
    name: "Seamount",
    photo: "seamount",
    color: "#456684",
    runs: [
      [15, 19],
      [53, 57],
      [82, 86],
      [113, 117],
      [139, 143],
      [158, 161],
      [168, 169],
    ],
    care: { day: 162, kind: "cleaning" },
  },
  {
    id: "razel",
    name: "Razel",
    maker: "CRKT",
    photo: "razel",
    color: "#b4560f",
    runs: [
      [38, 43],
      [96, 100],
      [126, 128],
      [153, 154],
      [159, 160],
      [168, 168],
    ],
    care: { day: 164, kind: "sharpening" },
    sharpened: 164,
  },
  {
    id: "paraMilitary",
    name: "Para Military 2 Lightweight",
    shortName: "Para Military 2 LW",
    maker: "Spyderco",
    photo: "paraMilitary",
    color: "#66666b",
    runs: [
      [25, 28],
      [58, 59],
      [67, 69],
      [87, 89],
      [118, 119],
      [147, 147],
      [162, 163],
    ],
    sharpened: 100,
  },
  {
    id: "elementum",
    name: "Mini Elementum",
    maker: "CIVIVI",
    photo: "miniElementum",
    color: "#8a7a5c",
    runs: [],
  },
]

/** Pairs offered under "Often together". */
export const carryPairs = [
  ["bugout", "babyBanter"],
  ["seamount", "razel"],
] as const satisfies readonly (readonly [CarryKnifeId, CarryKnifeId])[]

export function getCarryKnife(id: CarryKnifeId): CarryKnife {
  return carryKnives.find((knife) => knife.id === id)!
}

export type CarryLog = Readonly<Record<CarryKnifeId, ReadonlySet<number>>>

function loggedDays({ runs }: CarryKnife): ReadonlySet<number> {
  const days = new Set<number>()
  for (const [from, to] of runs) {
    for (let day = from; day <= to; day++) {
      days.add(day)
      if (day - repeatAfter < 0) days.add(day - repeatAfter)
    }
  }
  return days
}

export const exampleCarryLog = Object.fromEntries(
  carryKnives.map((knife) => [knife.id, loggedDays(knife)])
) as CarryLog

export function carryDate(day: number) {
  return new Date(firstDay + day * dayLength)
}

export function formatCarryDay(
  day: number,
  options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" }
) {
  return carryDate(day).toLocaleDateString("en-US", {
    ...options,
    timeZone: "UTC",
  })
}

/** One hard-edged stripe per knife, corner to corner, as in the app. */
export function carryStripes(knives: readonly CarryKnife[]) {
  if (!knives.length) return undefined
  const share = 100 / knives.length
  return `linear-gradient(135deg, ${knives
    .map(
      ({ color }, index) => `${color} ${index * share}% ${(index + 1) * share}%`
    )
    .join(", ")})`
}
