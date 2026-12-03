import styles from '../styles/ProjectCard.module.css'

const TYPE_LABEL = {
  company: '🏢 company',
  personal: '🙋‍♀️ personal',
}

function ExternalLink({ href, className, children }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

export default function ProjectCard({ project }) {
  const { type, name, image, description, tags = [], retro, docs, github, demo } = project

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img className={styles.image} src={image} alt={name} loading="lazy" />
        {type && <div className={styles.ribbon}>{TYPE_LABEL[type] ?? type}</div>}
      </div>
      <div className={styles.content}>
        <h4 className={styles.title}>{name}</h4>
        <p className={styles.desc}>{description}</p>
        <div>
          {tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              #{tag}
            </span>
          ))}
        </div>
        {retro && (
          <ExternalLink href={retro} className={`${styles.pill} ${styles.retro}`}>
            회고록
          </ExternalLink>
        )}
        {docs && (
          <ExternalLink href={docs} className={`${styles.pill} ${styles.docs}`}>
            프로젝트 기술서
          </ExternalLink>
        )}
        {(github || demo) && (
          <div className={styles.linkRow}>
            {github && (
              <ExternalLink href={github} className={`${styles.pill} ${styles.github}`}>
                Github
              </ExternalLink>
            )}
            {demo && (
              <ExternalLink href={demo} className={`${styles.pill} ${styles.demo}`}>
                Demo
              </ExternalLink>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
