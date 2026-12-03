import { CodeBlock, Line } from '../components/Code.jsx'
import { socials } from '../data/contact.js'
import styles from '../styles/Contact.module.css'

export default function Contact() {
  return (
    <>
      <h2 className={styles.title}>Contact with me! 🤙</h2>
      <CodeBlock>
        <Line>
          <span className={styles.selector}>.socials</span> {'{'}
        </Line>
        {socials.map(({ name, label, href }) => (
          <Line key={name}>
            <span className={styles.property}>{name}:</span>
            <a href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
            <span>;</span>
          </Line>
        ))}
        <Line>{'}'}</Line>
      </CodeBlock>
    </>
  )
}
