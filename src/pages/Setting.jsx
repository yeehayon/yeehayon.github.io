import { useState } from 'react'
import { THEMES, applyTheme, getSavedTheme } from '../theme.js'
import styles from '../styles/Setting.module.css'

export default function Setting() {
  const [current, setCurrent] = useState(getSavedTheme)

  const select = (id) => {
    applyTheme(id)
    setCurrent(id)
  }

  return (
    <>
      <h2 className={styles.title}>Setting Color Themes ⚙️</h2>
      <div className={styles.items}>
        {THEMES.map((t) => (
          <label key={t.id} className={`${styles.item} ${current === t.id ? styles.selected : ''}`}>
            <div className={styles.preview} aria-hidden="true">
              <span style={{ background: t.preview[0] }} />
              <span style={{ background: t.preview[1] }}>
                <i style={{ background: t.preview[2] }} />
              </span>
            </div>
            <h3>{t.name}</h3>
            <h5>{t.publisher}</h5>
            <div className={styles.radio}>
              <input
                type="radio"
                name="theme"
                value={t.id}
                checked={current === t.id}
                onChange={() => select(t.id)}
              />
              set theme
            </div>
          </label>
        ))}
      </div>
    </>
  )
}
