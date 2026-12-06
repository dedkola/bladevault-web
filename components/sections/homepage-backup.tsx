import {
  FolderArchive,
  KeyRound,
  Laptop,
  RefreshCcw,
  Tablet,
} from "lucide-react"

import { CloudMark } from "./cloud-mark"
import styles from "./homepage-v3.module.css"

const steps = [
  {
    icon: KeyRound,
    title: "Connect Google Drive, Dropbox, or both",
    body: "Connect each in one click: sign in once and the window closes by itself. BladeVault sees only the files it creates: a BladeVault folder in your Drive, or its own app folder in your Dropbox.",
  },
  {
    icon: FolderArchive,
    title: "Back up automatically",
    body: "Turn on Automatic backup and BladeVault keeps one archive of records, notes, history, and images current in your cloud. With both connected, it saves to Google Drive and Dropbox one after the other, and Dropbox also keeps earlier versions. It never touches BladeVault servers.",
  },
  {
    icon: RefreshCcw,
    title: "Restore anywhere",
    body: "On a new computer, open Settings → Backup & Restore, connect the same Google or Dropbox account, and restore while a progress bar tracks it. Local ZIP backup sits on the same tab.",
  },
]

// Google Drive and Dropbox backup: a tab of the homepage "everywhere" section.
export function BackupPanel() {
  return (
    <>
      <div className={styles.backupStage}>
        <div className={styles.backupNode}>
          <span className={styles.backupNodeIcon} aria-hidden="true">
            <Laptop />
          </span>
          <strong>This computer</strong>
          <span>SQLite + images, local</span>
        </div>

        <div className={styles.backupLink} aria-hidden="true">
          <span>Back up</span>
        </div>

        <div className={styles.backupCloud}>
          <CloudMark className={styles.backupCloudArt} />
          <div className={styles.backupCloudLabel}>
            <strong>Google Drive + Dropbox</strong>
            <span>bladevault-data.tar.gz</span>
          </div>
        </div>

        <div
          className={`${styles.backupLink} ${styles.backupLinkOut}`}
          aria-hidden="true"
        >
          <span>Restore</span>
        </div>

        <div className={styles.backupNode}>
          <span className={styles.backupNodeIcon} aria-hidden="true">
            <Tablet />
          </span>
          <strong>Any other device</strong>
          <span>Same cloud account</span>
        </div>
      </div>

      <ol className={styles.backupSteps}>
        {steps.map(({ icon: Icon, title, body }, index) => (
          <li key={title} className={styles.backupStep}>
            <span className={styles.featureIcon} aria-hidden="true">
              <Icon />
            </span>
            <div>
              <small>0{index + 1}</small>
              <strong>{title}</strong>
              <p>{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}
