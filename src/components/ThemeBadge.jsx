// 테마 색으로 그린 작은 편집기 그림 (원형)
export default function ThemeBadge({ colors, className }) {
  const { bg, side, accent, a, b, c } = colors
  const lines = [
    [a, 40], [b, 70], [c, 55], [a, 30], [accent, 80], [b, 45], [c, 65],
  ]
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <clipPath id={`clip-${bg}`}>
          <circle cx="100" cy="100" r="98" />
        </clipPath>
      </defs>
      <g clipPath={`url(#clip-${bg})`}>
        <rect width="200" height="200" fill={bg} />
        <rect width="52" height="200" fill={side} />
        <rect x="52" y="34" width="148" height="3" fill={accent} />
        {lines.map(([color, w], i) => (
          <rect key={i} x="68" y={56 + i * 17} width={w} height="7" rx="3.5" fill={color} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="16" y={44 + i * 26} width="20" height="14" rx="3" fill={i === 0 ? accent : '#6a737d'} />
        ))}
      </g>
      <circle cx="100" cy="100" r="97" fill="none" stroke={accent} strokeWidth="4" />
    </svg>
  )
}
