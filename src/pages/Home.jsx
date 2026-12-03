import { useNavigate } from 'react-router-dom'
import { VscVscode } from 'react-icons/vsc'
import { profile } from '../data/profile.js'
import styles from '../styles/Home.module.css'

export default function Home() {
  const navigate = useNavigate()
  return (
    <div className={styles.home}>
      <div className={styles.inner}>
        <VscVscode className={styles.logo} aria-hidden="true" />
        <div className={styles.typewriter}>
          <h1 style={{ '--chars': profile.greeting.length }}>{profile.greeting}</h1>
        </div>
        <p className={styles.heading}>{profile.role}</p>
        <div className={styles.buttons}>
          <button type="button" className={styles.primary} onClick={() => navigate('/projects')}>
            View Works
          </button>
          <button type="button" className={styles.secondary} onClick={() => navigate('/contact')}>
            Contact me
          </button>
        </div>
      </div>
    </div>
  )
}
