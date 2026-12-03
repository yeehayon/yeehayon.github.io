import ProjectCard from '../components/ProjectCard.jsx'
import projects from '../data/projects.json'
import styles from '../styles/Projects.module.css'

export default function Projects() {
  return (
    <>
      <h2 className={styles.title}>It&apos;s my works! 💻</h2>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </>
  )
}
