import { useState } from 'react'
import ThemeBadge from '../components/ThemeBadge.jsx'
import { THEMES, applyTheme, getSavedTheme } from '../theme.js'
import styles from '../styles/Setting.module.css'

export default function Setting() {
  const [current, setCurrent] = useState(getSavedTheme)

  const select = (id) => {
    applyTheme(id)
    setCurrent(id)
  }

  return (
    <div className={styles.page}>
      <h2 className={styles.title}>Setting Color Themes ⚙️</h2>
      <div className={styles.items}>
        {THEMES.map((t) => (
          <div key={t.id} className={styles.item}>
            <ThemeBadge colors={t.colors} className={styles.badge} />
            <h3>{t.name}</h3>
            <h5>{t.publisher}</h5>
            <input
              id={`theme-${t.id}`}
              className={styles.radio}
              type="radio"
              name="theme"
              value={t.id}
              checked={current === t.id}
              onChange={() => select(t.id)}
            />
            <label htmlFor={`theme-${t.id}`} className={styles.button}>
              set theme
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}
