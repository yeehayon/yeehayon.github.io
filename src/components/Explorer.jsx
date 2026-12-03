import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { VscChevronRight } from 'react-icons/vsc'
import { files } from '../data/files.js'
import FileIcon from './FileIcon.jsx'
import styles from '../styles/Explorer.module.css'

export default function Explorer() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(true)

  return (
    <section className={styles.explorer}>
      <div className={styles.title}>Explorer</div>
      <button
        type="button"
        className={styles.heading}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <VscChevronRight className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`} />
        portfolio
      </button>
      {open && (
        <ul className={styles.list}>
          {files.map((file) => (
            <li key={file.path}>
              <button
                type="button"
                className={`${styles.file} ${pathname === file.path ? styles.active : ''}`}
                onClick={() => navigate(file.path)}
              >
                <FileIcon file={file} className={styles.icon} />
                <span>{file.title}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
