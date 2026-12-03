import { VscVscode } from 'react-icons/vsc'
import { profile } from '../data/profile.js'
import styles from '../styles/TitleBar.module.css'

const MENUS = ['File', 'Edit', 'View', 'Go', 'Run', 'Terminal', 'Help']

export default function TitleBar() {
  return (
    <header className={styles.titlebar}>
      <div className={styles.left}>
        <VscVscode className={styles.logo} color="#2196f3" aria-hidden="true" />
        <ul className={styles.menus}>
          {MENUS.map((m) => (
            <li key={m} className={styles.menu}>
              {m}
            </li>
          ))}
        </ul>
      </div>
      <p className={styles.title}>{profile.name} - Visual Studio Code</p>
      <div className={styles.windowButtons} aria-hidden="true">
        <span className={`${styles.dot} ${styles.red}`} />
        <span className={`${styles.dot} ${styles.yellow}`} />
        <span className={`${styles.dot} ${styles.green}`} />
      </div>
    </header>
  )
}
