// Blog 페이지 설정
// rssUrl 에 블로그 RSS 주소를 넣으면 최근 글을 자동으로 불러옵니다.
//   예) 티스토리: https://아이디.tistory.com/rss
//       velog:   https://v2.velog.io/rss/@아이디
// 비워두거나 불러오기에 실패하면 아래 posts 목록을 보여줍니다.
export const blog = {
  rssUrl: 'https://leehayon.tistory.com/rss',
  // 이 카테고리(하위 카테고리 포함)에 속한 글만 보여줍니다. 비우면 전체 글을 보여줍니다.
  category: 'dev',
  emptyText: '아직 작성된 개발 글이 없어요. 곧 채워질 예정입니다! 🛠️',
  maxPosts: 6,
  posts: [
    {
      title: '[샘플] 블로그 글 제목이 들어갈 자리입니다',
      link: 'https://example.com',
      pubDate: '2026-12-01 10:00:00',
      thumbnail: 'images/projects/sample-1.svg',
    },
    {
      title: '[샘플] 제목이 길면 두 줄까지만 보이고 나머지는 말줄임표로 처리됩니다',
      link: 'https://example.com',
      pubDate: '2026-11-20 09:30:00',
      thumbnail: 'images/projects/sample-2.svg',
    },
    {
      title: '[샘플] 세 번째 글',
      link: 'https://example.com',
      pubDate: '2026-11-02 18:12:00',
      thumbnail: 'images/projects/sample-3.svg',
    },
    {
      title: '[샘플] 네 번째 글',
      link: 'https://example.com',
      pubDate: '2026-10-15 14:46:00',
      thumbnail: 'images/projects/sample-4.svg',
    },
  ],
}
