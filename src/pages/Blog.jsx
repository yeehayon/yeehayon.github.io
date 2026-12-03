import { useEffect, useState } from 'react'
import Note from '../components/Note.jsx'
import { blog } from '../data/blog.js'
import styles from '../styles/Blog.module.css'

// RSS 글 본문에서 첫 번째 이미지 주소 찾기
function findImage(html = '') {
  const match = html.match(/<img[^>]+src="([^"]+)"/) || html.match(/data-url="([^"]+)"/)
  return match ? match[1] : ''
}

// 'dev' 또는 'dev/react' 처럼 지정한 카테고리와 그 하위 카테고리만 통과
function inCategory(item, category) {
  if (!category) return true
  return (item.categories || []).some((c) => c === category || c.startsWith(`${category}/`))
}

async function fetchRss(url, max, category) {
  const api = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}`
  const res = await fetch(api)
  const data = await res.json()
  if (data.status !== 'ok') throw new Error(data.message || 'RSS를 불러오지 못했습니다')
  return data.items.filter((item) => inCategory(item, category)).slice(0, max).map((item) => ({
    title: item.title,
    link: item.link,
    pubDate: item.pubDate,
    thumbnail: item.thumbnail || findImage(item.description),
  }))
}

export default function Blog() {
  const [posts, setPosts] = useState(blog.rssUrl ? null : blog.posts)

  useEffect(() => {
    if (!blog.rssUrl) return
    let cancelled = false
    fetchRss(blog.rssUrl, blog.maxPosts, blog.category)
      .then((items) => !cancelled && setPosts(items))
      .catch(() => !cancelled && setPosts(blog.posts))
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <>
      <h2 className={styles.title}>Recent Posts from blog ✍️</h2>
      {posts === null ? (
        <p>Loading...</p>
      ) : posts.length === 0 ? (
        <p className={styles.empty}>{blog.emptyText}</p>
      ) : (
        <div className={styles.grid}>
          {posts.map((post) => (
            <a
              key={post.link + post.title}
              className={styles.post}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Note>
                <div
                  className={styles.thumbnail}
                  style={post.thumbnail ? { backgroundImage: `url("${post.thumbnail}")` } : undefined}
                />
                <h3 className={styles.postTitle}>{post.title}</h3>
                <p className={styles.date}>{post.pubDate}</p>
              </Note>
            </a>
          ))}
        </div>
      )}
    </>
  )
}
