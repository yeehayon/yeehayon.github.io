import { Fragment } from 'react'
import { CodeBlock, Line, OpenTag, CloseTag, Content } from '../components/Code.jsx'
import CircleText from '../components/CircleText.jsx'
import { about } from '../data/about.js'
import styles from '../styles/About.module.css'

function ExternalLink({ link }) {
  return (
    <strong>
      (
      <a href={link.href} target="_blank" rel="noopener noreferrer">
        {link.label}
      </a>
      )
    </strong>
  )
}

// 배열의 각 줄 사이에 <br /> 넣기
function Lines({ lines }) {
  return lines.map((text, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {text}
    </Fragment>
  ))
}

export default function About() {
  return (
    <>
      <div className={styles.circle}>
        {about.avatar ? (
          <img className={styles.avatar} src={about.avatar} alt="프로필" />
        ) : (
          <span className={`${styles.avatar} ${styles.emoji}`} aria-hidden="true">
            {about.avatarEmoji}
          </span>
        )}
        <div className={styles.textRing}>
          <CircleText text={about.circleText} className={styles.ringSvg} />
        </div>
      </div>

      <CodeBlock>
        <Line><OpenTag tag="html" attr="lang" value="ko" /></Line>
        <Line><OpenTag tag="head" indent={2} /></Line>
        <Line><OpenTag tag="title" indent={3} /></Line>
        <Line>
          <Content indent={4}>
            {about.title} {about.titleLink && <ExternalLink link={about.titleLink} />}
          </Content>
        </Line>
        <Line><CloseTag tag="title" indent={3} /></Line>
        <Line><CloseTag tag="head" indent={2} /></Line>
        <Line><OpenTag tag="body" indent={2} /></Line>

        <Line><OpenTag tag="header" attr="class" value="자기소개" indent={3} /></Line>
        {about.intro.map((paragraph, i) => (
          <Line key={i}>
            <Content indent={4}>
              {i > 0 && <br />}
              <Lines lines={paragraph} />
            </Content>
          </Line>
        ))}
        <Line><CloseTag tag="header" indent={3} /></Line>
        <Line />

        {about.sections.map((section) => (
          <Fragment key={section.className}>
            <Line>
              <OpenTag tag={section.tag} attr="class" value={section.className} indent={3} />
            </Line>
            {section.groups.map((group) => (
              <Fragment key={group.heading}>
                <Line>
                  <Content indent={5}>
                    <h4>
                      {group.heading} {group.link && <ExternalLink link={group.link} />}
                    </h4>
                  </Content>
                </Line>
                <Line />
                {group.items.map((item) => (
                  <Fragment key={item.term}>
                    <Line>
                      <Content indent={6}>
                        <dl>
                          <dt>{item.details ? <em>{item.term}</em> : item.term}</dt>
                          {item.details?.map((d) => <dd key={d}>{d}</dd>)}
                        </dl>
                      </Content>
                    </Line>
                    <Line />
                  </Fragment>
                ))}
              </Fragment>
            ))}
            <Line><CloseTag tag={section.tag} indent={3} /></Line>
            <Line />
          </Fragment>
        ))}

        <Line><CloseTag tag="body" indent={2} /></Line>
        <Line><CloseTag tag="html" /></Line>
      </CodeBlock>
    </>
  )
}
