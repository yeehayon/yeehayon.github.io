// About 페이지 내용. 아래 글만 바꾸면 화면에 그대로 반영됩니다.
// 링크(titleLink, link)는 null 로 두면 화면에 표시되지 않습니다.
export const about = {
  // 프로필 이미지: public/images/ 에 넣고 경로를 적으세요. 비워두면 이모지가 보입니다.
  avatar: '',
  avatarEmoji: '🧑‍💻',
  // 프로필 주위를 도는 문구
  circleText: 'Hello there ✲ Nice to meet you ✲ Scroll down please ✲ ',

  // <title> 안에 들어가는 한 줄 소개와 링크
  title: '안녕하세요, 프론트엔드 개발자 Hayon Lee입니다! 👩‍💻',
  titleLink: null,

  // <header class="자기소개"> : 문단마다 줄 단위 배열
  intro: [
    [
      '안녕하세요! 👋',
      'React와 Vue로 화면을 만들고, 마크업 한 줄까지 공들이는 프론트엔드 개발자입니다.',
    ],
    [
      '디자인 시안을 픽셀 단위로 옮기는 퍼블리싱부터',
      '컴포넌트 설계와 상태 관리까지, 사용자가 직접 만지는 모든 화면을 즐겁게 만듭니다.',
    ],
  ],

  // <main>, <footer> 등 큰 구역
  sections: [
    {
      tag: 'main',
      className: '기술과 경험, 그리고 공부중인 것들',
      groups: [
        {
          heading: '💻 사용 기술과 경험',
          items: [
            { term: 'React', details: ['- 기술 경험 설명이 들어갈 자리입니다.'] },
            { term: 'Vue', details: ['- 기술 경험 설명이 들어갈 자리입니다.'] },
            { term: 'HTML · CSS (웹 퍼블리싱)', details: ['- 기술 경험 설명이 들어갈 자리입니다.'] },
          ],
        },
        {
          heading: '✍️ 공부중인 것들',
          items: [{ term: '공부 중인 기술', details: ['- 공부 중인 내용이 들어갈 자리입니다.'] }],
        },
      ],
    },
    {
      tag: 'footer',
      className: '경력 및 학력',
      groups: [
        {
          heading: '📇 경력',
          link: null,
          items: [{ term: '대영유비텍 (2025.04 ~ 현재)', details: ['- 담당 업무가 들어갈 자리입니다.'] }],
        },
        {
          heading: '🎓 학력',
          items: [{ term: '- 건국대학교 컴퓨터공학 전공' }],
        },
      ],
    },
  ],
}
