import styles from '../styles/Code.module.css'

// 줄번호가 붙는 코드 블록
export function CodeBlock({ children }) {
  return <div className={styles.block}>{children}</div>
}

// 코드 한 줄 (내용이 없으면 빈 줄)
export function Line({ children }) {
  return <div className={styles.line}>{children}</div>
}

const indentStyle = (indent = 0) => ({ paddingLeft: `${indent * 0.5}em` })

// <tag attr="value">
export function OpenTag({ tag, attr, value, indent }) {
  return (
    <div className={styles.tag} style={indentStyle(indent)}>
      &lt;<span className={styles.tagName}>{tag}</span>
      {attr && (
        <>
          {' '}
          <span className={styles.attr}>{attr}</span>=
          <span className={styles.attrValue}>&quot;{value}&quot;</span>
        </>
      )}
      &gt;
    </div>
  )
}

// </tag>
export function CloseTag({ tag, indent }) {
  return (
    <div className={styles.tag} style={indentStyle(indent)}>
      &lt;/<span className={styles.tagName}>{tag}</span>&gt;
    </div>
  )
}

// 태그 안쪽 내용
export function Content({ indent, children }) {
  return (
    <div className={styles.content} style={indentStyle(indent)}>
      {children}
    </div>
  )
}
