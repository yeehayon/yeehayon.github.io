export const THEMES = [
  {
    id: 'githubDark',
    name: 'GitHub Dark',
    publisher: 'GitHub',
    preview: ['#1f2428', '#24292e', '#f9826c'],
  },
  {
    id: 'dracula',
    name: 'Dracula',
    publisher: 'Dracula Theme',
    preview: ['#21222c', '#282a36', '#bd93f9'],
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
