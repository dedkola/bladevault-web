import Image from "next/image"
import { ExternalLink, Images } from "lucide-react"

import { KnifePhoto } from "./knife-photo"
import styles from "./knife-record-mock.module.css"

// The saved knife's page, drawn with the site's theme tokens. It is the same
// Vosteed Raccoon TiSlim (A4501) as in the step screenshots of the Import
// section, so keep its data in line with public/screenshots/live/import.

const recordGroups = [
  {
    title: "Identity",
    fields: [
      ["Model number", "A4501"],
      ["Designer", "Yue Dong"],
      ["Price", "135 USD"],
      ["Source", "www.vosteed.com"],
    ],
  },
  {
    title: "Dimensions",
    fields: [
      ["Overall length", "191.8 mm / 7.55 in"],
      ["Blade length", "80.8 mm / 3.18 in"],
      ["Blade thickness", "2.2 mm / 0.087 in"],
      ["Weight", "76.4 g / 2.69 oz"],
    ],
  },
  {
    title: "Construction",
    fields: [
      ["Blade material", "154CM"],
      ["Blade finish", "Satin"],
      ["Handle material", "Titanium"],
      ["Locking mechanism", "Crossbar Lock"],
    ],
  },
] as const

const recordThumbs = [1, 2, 3, 4, 5, 6]

export function KnifeRecordMock() {
  return (
    <div
      className={styles.record}
      role="img"
      aria-label="The saved Vosteed Raccoon TiSlim page in BladeVault: product photos next to its model number, designer, price, dimensions, blade steel and lock"
    >
      <div className={styles.recordHead}>
        <strong>Vosteed Raccoon TiSlim</strong>
        <span className={styles.count}>
          <Images /> 37
        </span>
        <span className={styles.added}>Added today</span>
      </div>

      <div className={styles.recordBody}>
        <div className={styles.gallery}>
          <KnifePhoto
            id="raccoonA4501"
            sizes="(min-width: 1180px) 480px, (min-width: 700px) 50vw, 88vw"
            className={styles.cover}
          />
          <div className={styles.thumbs}>
            {recordThumbs.map((n) => (
              <Image
                key={n}
                src={`/screenshots/live/knives/raccoon-tislim-a4501-${n}.webp`}
                alt=""
                width={142}
                height={142}
                sizes="72px"
              />
            ))}
          </div>
        </div>

        <div className={styles.details}>
          {recordGroups.map((group) => (
            <div key={group.title} className={styles.group}>
              <small>{group.title}</small>
              <dl>
                {group.fields.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>
                      {value}
                      {label === "Source" && <ExternalLink />}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
