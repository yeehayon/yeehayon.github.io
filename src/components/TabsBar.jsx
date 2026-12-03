import { useLocation, useNavigate } from 'react-router-dom'
import { files } from '../data/files.js'
import FileIcon from './FileIcon.jsx'
import styles from '../styles/TabsBar.module.css'

export default function TabsBar() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  if (pathname === '/code-examples') return null

  return (
    <nav className={styles.tabsbar}>
      {files.map((file) => (
        <button
          key={file.path}
          type="button"
          className={`${styles.tab} ${pathname === file.path ? styles.active : ''}`}
          onClick={() => navigate(file.path)}
        >
          <FileIcon file={file} className={styles.icon} />
          <span>{file.title}</span>
        </button>
      ))}
    </nav>
  )
}
