// 원을 따라 글자를 배치한 SVG (About 페이지 프로필 주변)
export default function CircleText({ text, className }) {
  const r = 106
  const circumference = 2 * Math.PI * r
  return (
    <svg className={className} viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <path
          id="circle-text-path"
          d={`M150,150 m-${r},0 a${r},${r} 0 1,1 ${r * 2},0 a${r},${r} 0 1,1 -${r * 2},0`}
        />
      </defs>
      <text fontSize="25" fontFamily="Georgia, 'Times New Roman', serif">
        <textPath href="#circle-text-path" textLength={circumference - 4} lengthAdjust="spacingAndGlyphs">
          {text}
        </textPath>
      </text>
    </svg>
  )
}
