// 테마 목록. colors 는 Setting 페이지의 원형 미리보기 그림에 쓰입니다.
export const THEMES = [
  {
    id: 'githubDark',
    name: 'GitHub Dark',
    publisher: 'GitHub',
    colors: { bg: '#24292e', side: '#1f2428', accent: '#f9826c', a: '#9de6a4', b: '#ae93ea', c: '#a3c6f4' },
  },
  {
    id: 'dracula',
    name: 'Dracula',
    publisher: 'Dracula Theme',
    colors: { bg: '#282a36', side: '#21222c', accent: '#bd93f9', a: '#cd72ab', b: '#85f789', c: '#f2f999' },
  },
]

const KEY = 'theme'

export function getSavedTheme() {
  try {
    return localStorage.getItem(KEY) || 'githubDark'
  } catch {
    return 'githubDark'
  }
}

export function applyTheme(id) {
  document.documentElement.setAttribute('data-theme', id)
  try {
    localStorage.setItem(KEY, id)
  } catch {
    /* 저장이 막힌 환경에서는 이번 방문에만 적용 */
  }
}
