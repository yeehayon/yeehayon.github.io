import { SiReact, SiHtml5, SiCss, SiJavascript } from 'react-icons/si'
import { VscJson } from 'react-icons/vsc'

// 탐색기와 탭 바에 표시되는 "파일" 목록 = 페이지 목록
export const files = [
  { path: '/', title: 'home.jsx', Icon: SiReact, color: '#00bcd4' },
  { path: '/about', title: 'about.html', Icon: SiHtml5, color: '#e44d26' },
  { path: '/contact', title: 'contact.css', Icon: SiCss, color: '#42a5f5' },
  { path: '/projects', title: 'projects.js', Icon: SiJavascript, color: '#ffca28' },
  { path: '/blog', title: 'blog.json', Icon: VscJson, color: '#fbc02d' },
]
