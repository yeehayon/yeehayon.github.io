import { SiReact } from 'react-icons/si'
import { VscSourceControl, VscError, VscWarning, VscCheckAll, VscBell } from 'react-icons/vsc'
import { profile } from '../data/profile.js'
import styles from '../styles/StatusBar.module.css'

export default function StatusBar() {
  return (
    <footer className={styles.statusbar}>
      <div className={styles.group}>
        <a className={styles.item} href={profile.github} target="_blank" rel="noopener noreferrer">
          <VscSourceControl className={styles.icon} />
          main
        </a>
        <span className={styles.item}>
          <VscError className={styles.icon} /> 0
          <VscWarning className={`${styles.icon} ${styles.gap}`} /> 0
        </span>
      </div>
      <div className={styles.group}>
        <span className={`${styles.item} ${styles.hideMobile}`}>
          <SiReact className={styles.icon} color="#00bcd4" /> Powered by React
        </span>
        <span className={styles.item}>
          <VscCheckAll className={styles.icon} /> Prettier
        </span>
        <span className={styles.item}>
          <VscBell className={styles.icon} />
        </span>
      </div>
    </footer>
  )
}
