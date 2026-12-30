// 게시판에 보이는 내용은 이 파일에서 바꿉니다. 따옴표 안의 글자만 고치세요.
// 공개 저장소에 올리면 누구나 볼 수 있습니다. 시험 정답, 발표자 노트, 학생 정보는 넣지 마세요.

const board = {
  brand: "WISE EDU",
  title: "수업 교안 게시판",
  notice: "수업 시간에 함께 보는 자료입니다. 자료를 눌러 바로 보거나 PDF로 저장하세요."
};

// 새 교안은 아래 { ... }, 한 묶음을 복사해 맨 위에 붙여 넣고 고칩니다.
//   id      주소에 쓰이는 영문 이름 (겹치지 않게)
//   group   묶음 이름. 같은 이름끼리 함께 보입니다.
//   today   true이면 맨 위 '오늘 수업'에 크게 보입니다.
//   pdf     files 폴더에 올린 PDF 위치
//   slides  화면에서 바로 볼 그림 목록. 없으면 []
//   link    다른 사이트로 연결할 때만 씁니다.
const materials = [
  {
    id: "week4-ai-agent",
    group: "4주차",
    label: "11·12차시",
    title: "ChatGPT와 AI 에이전트의 차이",
    summary: "답변을 만드는 것과 실제로 일을 처리하는 것이 어떻게 다른지 살펴봅니다.",
    today: true,
    pdf: "files/week4-ai-agent/week4-ai-agent.pdf",
    slides: [
      "files/week4-ai-agent/slide-1.png",
      "files/week4-ai-agent/slide-2.png",
      "files/week4-ai-agent/slide-3.png",
      "files/week4-ai-agent/slide-4.png"
    ]
  },
  {
    id: "practice",
    group: "실습 사이트",
    label: "1~4과목",
    title: "Wise Edu 학습 플랫폼",
    summary: "과목별 활동을 직접 작성하고 연습합니다.",
    link: "https://rladkdudzz12-hub.github.io/aice-gen8081/"
  }
];
