import { Outlet } from 'react-router-dom'
import TitleBar from './TitleBar.jsx'
import ActivityBar from './ActivityBar.jsx'
import Explorer from './Explorer.jsx'
import TabsBar from './TabsBar.jsx'
import StatusBar from './StatusBar.jsx'
import styles from '../styles/Layout.module.css'

export default function Layout() {
  return (
    <div className={styles.app}>
      <TitleBar />
      <div className={styles.body}>
        <ActivityBar />
        <Explorer />
        <main className={styles.main}>
          <TabsBar />
          <div className={styles.content}>
            <Outlet />
          </div>
        </main>
      </div>
      <StatusBar />
    </div>
  )
}
