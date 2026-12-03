import styles from '../styles/Note.module.css'

// 스프링 구멍 + 빨간 여백선이 있는 줄 노트 모양 카드
export default function Note({ children }) {
  return (
    <div className={styles.note}>
      <div className={styles.holes} aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={styles.hole} />
        ))}
      </div>
      {children}
    </div>
  )
}
