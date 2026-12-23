import type { KnifePhotoId } from "./knife-photo"

// The example carry log: five weeks from Nov 19 (day 0) to Dec 23 (day 34).
// Shared by the Carry log screen and the small lanes on its feature card.

export const carryDays = 35

export type CareKind = "sharpening" | "lubrication" | "cleaning"

export type CarryLane = {
  knife: string
  photo: KnifePhotoId
  /** Bar color, close to the knife's photo as in the app. */
  color: string
  /** Days carried in a row, as [first, last] day. */
  runs: readonly (readonly [from: number, to: number])[]
  care?: { day: number; kind: CareKind }
  carries: number
  /** Carries after the last sharpening; missing when none was logged. */
  sinceSharpening?: number
}

// Most recently carried first, as on Insights.
export const carryLanes: readonly CarryLane[] = [
  {
    knife: "Bugout",
    photo: "bugout",
    color: "#2f6b55",
    runs: [
      [2, 4],
      [13, 15],
      [27, 34],
    ],
    care: { day: 26, kind: "sharpening" },
    carries: 23,
    sinceSharpening: 8,
  },
  {
    knife: "Seamount",
    photo: "seamount",
    color: "#456684",
    runs: [
      [7, 10],
      [33, 34],
    ],
    care: { day: 11, kind: "cleaning" },
    carries: 11,
  },
  {
    knife: "Baby Banter 2",
    photo: "babyBanter",
    color: "#6b7350",
    runs: [
      [16, 20],
      [23, 25],
    ],
    care: { day: 21, kind: "lubrication" },
    carries: 17,
    sinceSharpening: 12,
  },
  {
    knife: "Razel",
    photo: "razel",
    color: "#b4560f",
    runs: [
      [11, 12],
      [22, 22],
    ],
    care: { day: 6, kind: "sharpening" },
    carries: 5,
    sinceSharpening: 3,
  },
  {
    knife: "Para Military 2 Lightweight",
    photo: "paraMilitary",
    color: "#66666b",
    runs: [
      [0, 1],
      [5, 6],
    ],
    carries: 14,
    sinceSharpening: 9,
  },
]

/** The Mondays of the five weeks. */
export const carryWeeks = [
  { day: 4, label: "Nov 23" },
  { day: 11, label: "Nov 30" },
  { day: 18, label: "Dec 7" },
  { day: 25, label: "Dec 14" },
  { day: 32, label: "Dec 21" },
] as const

/** Where a day starts on a lane, in percent. */
export const carryDayAt = (day: number) => `${(day / carryDays) * 100}%`

export const carryRunStyle = (from: number, to: number) => ({
  left: carryDayAt(from),
  width: `calc(${carryDayAt(to - from + 1)} - 1px)`,
})
