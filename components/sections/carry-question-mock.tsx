"use client"

import { useState } from "react"

import { getCarryKnife, type CarryKnifeId } from "./carry-example"
import styles from "./homepage-carry.module.css"
import base from "./homepage-v3.module.css"
import { KnifePhoto } from "./knife-photo"

// Working copy of the Inbox question: it takes several knives and stays open
// until Done.

const choices: readonly CarryKnifeId[] = [
  "bugout",
  "babyBanter",
  "seamount",
  "razel",
]

const names = new Intl.ListFormat("en-US")

export function CarryQuestionMock() {
  const [picked, setPicked] = useState<readonly CarryKnifeId[]>(["bugout"])
  const [done, setDone] = useState(false)

  const pickedNames = picked.map((id) => getCarryKnife(id).name)
  const status = done
    ? picked.length
      ? `Carrying ${names.format(pickedNames)}`
      : "Not carrying a knife"
    : picked.length
      ? `${picked.length} picked. Add another, or finish.`
      : "Pick one or more knives."

  function toggle(id: CarryKnifeId) {
    setDone(false)
    setPicked(
      picked.includes(id)
        ? picked.filter((other) => other !== id)
        : [...picked, id]
    )
  }

  return (
    <div className={styles.question}>
      <p className={base.eyebrow}>Inbox &middot; Once a day</p>
      <h3>What are you carrying today?</h3>
      <div className={styles.choices}>
        {choices.map((id) => {
          const { name, photo } = getCarryKnife(id)
          return (
            <button
              key={id}
              type="button"
              aria-pressed={picked.includes(id)}
              title={name}
              onClick={() => toggle(id)}
            >
              <KnifePhoto id={photo} className={styles.photo} sizes="120px" />
              <span>{name}</span>
            </button>
          )
        })}
      </div>
      <div className={styles.answer}>
        <p aria-live="polite">{status}</p>
        <button type="button" onClick={() => setDone(!done)}>
          {done ? "Change" : picked.length ? "Done" : "Not carrying today"}
        </button>
      </div>
    </div>
  )
}
