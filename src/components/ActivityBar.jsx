import { useLocation, useNavigate } from 'react-router-dom'
import {
  VscFiles,
  VscCode,
  VscEdit,
  VscMail,
  VscExtensions,
  VscAccount,
  VscSettingsGear,
} from 'react-icons/vsc'
import styles from '../styles/ActivityBar.module.css'

const TOP = [
  { path: '/', Icon: VscFiles, label: 'Home' },
  { path: '/projects', Icon: VscCode, label: 'Projects' },
  { path: '/blog', Icon: VscEdit, label: 'Blog' },
  { path: '/contact', Icon: VscMail, label: 'Contact' },
  { path: '/code-examples', Icon: VscExtensions, label: 'Code Examples' },
]
const BOTTOM = [
  { path: '/about', Icon: VscAccount, label: 'About' },
  { path: '/setting', Icon: VscSettingsGear, label: 'Setting' },
]

export default function ActivityBar() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const renderItem = ({ path, Icon, label }) => {
    const active = pathname === path
    return (
      <button
        key={path}
        type="button"
        title={label}
        aria-label={label}
        className={`${styles.button} ${active ? styles.active : ''}`}
        onClick={() => navigate(path)}
      >
        <Icon className={styles.icon} />
      </button>
    )
  }

  return (
    <aside className={styles.activitybar}>
      <div>{TOP.map(renderItem)}</div>
      <div>{BOTTOM.map(renderItem)}</div>
    </aside>
  )
}
