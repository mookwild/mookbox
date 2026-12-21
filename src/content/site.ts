/**
 * ─────────────────────────────────────────────────────────────
 *  상의원 양복점 홈페이지 · 내용 파일
 * ─────────────────────────────────────────────────────────────
 *  가게 정보, 가격, 이벤트, FAQ처럼 자주 바뀌는 내용은 모두 이 파일에 있습니다.
 *  [대괄호]로 된 부분은 아직 정해지지 않은 정보입니다. 실제 내용으로 바꿔 주세요.
 *  링크 주소가 비어 있으면("") 그 버튼은 화면에 나오지 않습니다.
 */

import type { HeroSlide } from "@/components/HeroSlider";

export const site = {
  name: "상의원 양복점",
  hanja: "尙衣院",
  english: "SANGUIWON BESPOKE",
  tagline: "한 사람을 위한 단 한 벌",
  description:
    "종로 수제 양복 공방실 상의원. 비스포크(Black Label)와 MTO(Blue Label), 웨딩 예복과 맞춤 셔츠를 손으로 짓습니다.",
  /** 실제 도메인으로 바꿔 주세요. 검색엔진용 주소(사이트맵)에 쓰입니다. */
  url: "https://sanguiwon.com",
  founded: "[창업 연도]",
};

export const contact = {
  phone: "010-7584-6979",
  /** 전화 걸기 링크용 숫자만 (예: "0212345678"). 비워 두면 전화 버튼이 숨겨집니다. */
  phoneDial: "01075846979",
  email: "contact@sanguiwon.com",
  address: "서울시 종로구 이화동 182-4",
  hours: ["화–금 11:00 – 19:00", "토–일 10:00 – 19:00"],
  closed: "매주 월요일 정기휴무",
  parking:
    "차량 이용 시 유료주차장 \"이화공영주차장\"(서울 종로구 율곡로19길 17-3)을 이용해 주세요.\n지상 2층으로 입차하시면 됩니다.\n주차장에서 매장까지 도보 5분 거리입니다.",
  // 비워 두면 오시는 길에서 "교통" 줄이 숨겨집니다. 예: "4호선 혜화역 ○번 출구에서 도보 ○분"
  transit: "4호선 혜화역 2번 출구에서 도보 8분",
  naverReservationUrl:
    "https://map.naver.com/p/entry/place/1731425634?placePath=%2Fbooking%3Fentry%3Dpll%26from%3Dnx%26fromNxList%3Dtrue&placeSearchOption=entry%3Dpll%26fromNxList%3Dtrue&searchType=place",
  kakaoChannelUrl: "https://pf.kakao.com/_kJlxmX",
  // 카카오톡 1:1 채팅 바로 열기 (문의 버튼에 사용)
  kakaoChatUrl: "https://pf.kakao.com/_kJlxmX/chat",
  // 카카오톡 채널 QR (PC에서 휴대폰으로 스캔)
  kakaoQr: "/images/kakao-qr.png",
  instagramUrl: "https://www.instagram.com/sang_uiwon_bespoke_official/",
  naverMapUrl: "https://map.naver.com/p/entry/place/1731425634",
};

export const business = {
  owner: "김시우",
  registrationNumber: "790-38-01177",
  privacyOfficer: "[개인정보 보호책임자 이름]",
};

export const tailor = {
  name: "김시우",
  english: "Kim Siwoo",
  role: "대표 · 마스터 테일러",
  subRole: "방송 & 연예인 의상 디렉터",
  photo: "/images/tailor-kim-siwoo-v2.jpg",
  quote: "옷은 단순한 의상이 아닙니다.\n캐릭터의 서사이고, 배우의 감정이며,\n작품의 완성도를 높이는 또 하나의 언어입니다.",
  bio: "상의원양복점의 대표이자 마스터 테일러입니다. 맞춤정장과 예복은 물론, 드라마와 영화 속 인물의 옷을 짓는 방송·연예인 의상 디렉터로 활동하고 있습니다. 패턴 설계부터 제작 총괄까지 직접 맡습니다.",
  specialties: [
    "맞춤정장 · 예복 제작",
    "방송 · 영화 의상 디렉팅",
    "연예인 스타일링",
    "무대의상 · 특수의상 제작",
    "패턴 설계 · 제작 총괄",
    "의상 컨설팅",
  ],
  currentWork: { year: "2026", title: "나의 유죄인간", role: "의상 제작 디렉팅" },
  works: [
    { title: "모범택시", note: "시리즈" },
    { title: "낭만닥터 김사부", note: "시리즈" },
    { title: "배가본드", note: "" },
    { title: "소방서 옆 경찰서", note: "" },
    { title: "착한마녀전", note: "" },
    { title: "VIP", note: "" },
    { title: "초면에 사랑합니다", note: "" },
    { title: "시크릿 마더", note: "" },
    { title: "여우각시별", note: "" },
    { title: "나쁜 녀석들", note: "영화" },
  ],
};

/**
 * 사진: public/images 폴더에 사진 파일을 넣고, 아래에 파일 이름을 적으면 됩니다.
 * 같은 이름으로 파일만 바꿔 넣어도 됩니다. (예: hero-1.jpg를 실제 매장 사진으로 교체)
 * 비워 두면("") 회색 사진 자리가 표시됩니다.
 */
export const photos = {
  /**
   * 첫 화면에서 차례로 넘어가는 배경. 영상은 { type: "video", src, poster }로 넣습니다.
   * poster는 영상이 뜨기 전, 또는 '동작 줄이기' 설정에서 대신 보이는 사진입니다.
   */
  hero: [
    {
      // 상의원 외관 낮→밤 타임랩스 (Higgsfield 제작, H.264로 변환). zoom: 가게 쪽으로 천천히 확대
      type: "video",
      zoom: true,
      src: "/videos/hero-storefront.mp4",
      poster: "/images/hero-storefront-poster.jpg",
    },
    {
      // 매장 안 마네킹 쪽으로 다가가는 영상
      type: "video",
      src: "https://d8j0ntlcm91z4.cloudfront.net/user_3Dqwi6ZfIVWV3t6WBmdoYNrZB2F/hf_20261221_015316_22d56ccc-e705-4234-96e0-315ad3a368ac.mp4",
      poster: "/images/hero-1.jpg",
    },
    { type: "image", src: "/images/hero-2.jpg" },
    { type: "image", src: "/images/hero-3.jpg" },
  ] as HeroSlide[],
  story: "/images/hero-2.jpg",
  workshop: "/images/event-1.jpg",
  blackLabel: "/images/bespoke.jpg",
  blueLabel: "/images/mto.jpg",
  wedding: "/images/wedding.jpg",
  fabrics: "/images/fabric.jpg",
  store: "/images/event-1.jpg",
  reserve: "/images/hero-3.jpg",
};

export const labels = {
  black: {
    slug: "black",
    name: "Black Label",
    kind: "비스포크",
    summary: "한 사람만을 위한 패턴을 처음부터 그리는 완전 맞춤.",
    intro:
      "Black Label은 상의원의 비스포크 라인입니다. 기존 패턴을 고쳐 쓰지 않고, 고객 한 분의 치수와 체형, 자세를 바탕으로 패턴을 새로 그립니다. 여러 차례의 가봉을 거치며 몸에 맞춰 다듬기 때문에, 시간이 걸리는 만큼 가장 완성도 높은 한 벌이 됩니다.",
    points: [
      { title: "개인 패턴", body: "고객 한 분만을 위한 패턴을 새로 그려 보관합니다. 다음 주문부터는 그 패턴에서 시작합니다." },
      { title: "여러 번의 가봉", body: "임시로 지은 옷을 입어 보며 품, 길이, 어깨선을 단계별로 다듬습니다." },
      { title: "원단과 디테일 선택", body: "원단, 안감, 단추, 라펠 모양, 주머니 형태까지 하나하나 함께 정합니다." },
    ],
    duration: "3개월",
    priceFrom: "1,340,000",
  },
  blue: {
    slug: "blue",
    name: "Blue Label",
    kind: "MTO (Made to Order)",
    summary: "검증된 기본 패턴을 체형에 맞게 조정하는 합리적인 맞춤.",
    intro:
      "Blue Label은 상의원의 MTO 라인입니다. 상의원이 다듬어 온 기본 패턴을 바탕으로, 고객의 치수에 맞게 길이와 품을 조정해 짓습니다. 비스포크보다 제작 기간이 짧고 가격 부담이 적어, 첫 맞춤 정장이나 출근용 정장으로 좋습니다.",
    points: [
      { title: "검증된 기본 패턴", body: "상의원의 기본 패턴에서 시작해, 핏의 기본기가 안정적입니다." },
      { title: "체형에 맞춘 조정", body: "어깨, 소매, 기장, 허리 등 주요 치수를 고객에 맞게 조정합니다." },
      { title: "빠른 제작", body: "비스포크보다 짧은 기간에 받아 보실 수 있습니다." },
    ],
    duration: "1개월",
    priceFrom: "990,000",
  },
} as const;

export const process = [
  { step: "01", title: "상담", body: "입을 자리와 용도, 취향을 듣고 원단과 스타일을 함께 고릅니다." },
  { step: "02", title: "채촌", body: "몸의 치수와 어깨 기울기, 자세까지 꼼꼼히 재어 기록합니다." },
  { step: "03", title: "가봉", body: "임시로 지은 옷을 입어 보고, 품과 길이를 몸에 맞게 다듬습니다." },
  { step: "04", title: "완성", body: "마지막 피팅으로 확인한 뒤, 오롯이 한 사람의 옷으로 전해 드립니다." },
];

export const prices = [
  { category: "정장", items: [
    { name: "Black Label 비스포크 정장", detail: "국내 원단 · 개인 패턴 · 가봉 포함", price: "1,340,000원부터" },
    { name: "Black Label 비스포크 정장", detail: "수입 원단 · 개인 패턴 · 가봉 포함", price: "1,590,000원부터" },
    { name: "Blue Label MTO 정장", detail: "기본 패턴 조정", price: "990,000원부터" },
  ] },
  { category: "웨딩 대여", items: [
    { name: "올인원 대여 패키지", detail: "촬영 2벌 + 본식 1벌 · 소품 무료 대여", price: "19만원 (VAT 별도)" },
    { name: "가족 예복 대여", detail: "1명 15만원 · 2명 20만원 · 3명 30만원 · 4명 40만원", price: "15만원부터" },
    { name: "베스트(조끼)", detail: "컬러별", price: "5만원" },
    { name: "맞춤 셔츠 + 수제화 제작", detail: "셔츠·구두는 대여하지 않습니다", price: "19만원" },
  ] },
  { category: "셔츠 · 코트", items: [
    { name: "맞춤 셔츠", detail: "목둘레 · 소매 길이 맞춤", price: "8만원부터" },
    { name: "수제 맞춤 코트", detail: "체스터필드 · 오버코트 등", price: "1,200,000원부터" },
  ] },
  { category: "수선", items: [
    { name: "정장 수선 · 리폼", detail: "기장 · 품 · 소매 조정", price: "10만원부터" },
  ] },
];

export const priceNotes = [
  "가격은 원단과 디자인, 디테일에 따라 달라집니다. 상담 때 정확한 금액을 안내해 드립니다.",
  "결제 방법: 카드 결제, 간편결제(페이), 서울 지역 상품권, 계좌이체 (계좌이체 시 현금영수증을 발행해 드립니다)",
];

export const wedding = {
  title: "평생 한 번의 날을 위한 예복",
  intro:
    "신랑의 체형과 웨딩 콘셉트, 신부의 드레스와의 조화를 함께 고려해 예복을 짓습니다. 예식 당일뿐 아니라 이후에도 오래 입을 수 있는 한 벌을 제안합니다.",
  includes: ["[패키지 포함 항목 1]", "[패키지 포함 항목 2]", "[패키지 포함 항목 3]"],
  timeline: "예식일 기준 [몇 개월] 전에 상담을 시작하시길 권합니다.",
};

/**
 * 웨딩 대여 이벤트. 이벤트 페이지와 메인 배너에 함께 쓰입니다.
 * 이벤트를 내리려면 active를 false로 바꾸세요.
 */
export const rentalPromo = {
  active: true,
  eyebrow: "Wedding Rental Event",
  title: "올인원 웨딩 대여 패키지",
  summary: "촬영 2벌 + 본식 1벌",
  price: "19만원",
  originalPrice: "49만원",
  vat: "VAT 별도",
  photo: "/images/wedding.jpg",
  highlights: ["리뷰 만족도 ★★★★★", "매월 30팀 사전 예약"],
  freeProps: ["보타이", "넥타이", "서스펜더", "커버밴드"],
  addOns: [
    { name: "베스트(조끼) 컬러별", price: "5만원", originalPrice: "" },
    { name: "맞춤 셔츠 + 수제화 제작", price: "19만원", originalPrice: "25만원" },
    { name: "촬영 액세서리 소품 박스", price: "무료 대여", originalPrice: "" },
  ],
  family: [
    { people: "가족 1명", price: "15만원" },
    { people: "가족 2명", price: "20만원" },
    { people: "가족 3명", price: "30만원" },
    { people: "가족 4명", price: "40만원" },
  ],
  reviewBonus: "네이버 영수증 리뷰 + 블로그 리뷰 + 웨딩 카페 리뷰를 모두 작성해 주시면 됩니다.",
  notices: [
    "셔츠와 구두는 위생상의 이유(2차 피부염 발생 사례)로 대여하지 않습니다.",
    "주말 방문 시 피팅비 5만원이 있으며, 계약하시면 피팅비는 차감됩니다.",
  ],
  reviews: [
    { name: "하이크80", text: "예복 렌탈 가격이 너무 좋아요!" },
    { name: "다술89", text: "가성비 예복 대여 가능한 곳!" },
    { name: "Hong2740", text: "엄청 친절하시고 자세하게 설명해 주셨어요!" },
    { name: "LGE", text: "한 집에서 올인원으로 해 주는 전문적인 곳이었습니다." },
    { name: "Remembrance44", text: "대여 정장이라고 믿기 힘든 핏과 착용감!" },
    { name: "udayoda", text: "상담해 주시는 분이 정말 친절하셨어요!" },
  ],
};

export const collection = [
  { title: "Collection 01", label: "Black Label", caption: "[원단 · 스타일 설명]", photo: "/images/collection-1.jpg" },
  { title: "Collection 02", label: "Blue Label", caption: "[원단 · 스타일 설명]", photo: "/images/collection-2.jpg" },
  { title: "Collection 03", label: "Jacket", caption: "[원단 · 스타일 설명]", photo: "/images/collection-3.jpg" },
  { title: "Collection 04", label: "Wedding", caption: "[원단 · 스타일 설명]", photo: "/images/collection-4.jpg" },
  { title: "Collection 05", label: "Jacket", caption: "[원단 · 스타일 설명]", photo: "/images/collection-5.jpg" },
  { title: "Collection 06", label: "Detail", caption: "[원단 · 스타일 설명]", photo: "/images/collection-6.jpg" },
];

export const faq = [
  {
    q: "꼭 예약하고 방문해야 하나요?",
    a: "네. 상의원은 예약제로 운영하며, 예약 없이 방문하시면 상담이 어렵습니다. 상담과 채촌에 시간이 걸리기 때문에 네이버 예약이나 전화로 먼저 예약해 주세요.",
  },
  {
    q: "제작 기간은 얼마나 걸리나요?",
    a: "Black Label(비스포크)은 약 3개월, Blue Label(MTO)은 약 1개월이 걸립니다. 결혼식처럼 날짜가 정해진 일정이 있다면 상담 때 꼭 말씀해 주세요.",
  },
  {
    q: "비스포크와 MTO는 무엇이 다른가요?",
    a: "비스포크는 고객 한 분을 위한 패턴을 새로 그리고 여러 번 가봉하며 완성합니다. MTO는 상의원의 기본 패턴을 체형에 맞게 조정해 짓기 때문에, 기간이 짧고 가격 부담이 적습니다.",
  },
  {
    q: "웨딩 예복 대여도 되나요?",
    a: "네. 촬영 2벌과 본식 1벌을 묶은 올인원 대여 패키지와 가족 예복 대여가 있습니다. 자세한 구성과 가격은 이벤트 페이지에서 확인해 주세요.",
  },
  {
    q: "셔츠와 구두도 대여되나요?",
    a: "셔츠와 구두는 위생상의 이유(2차 피부염 발생 사례)로 대여하지 않습니다. 맞춤 셔츠와 수제화를 함께 준비하실 수 있습니다.",
  },
  {
    q: "피팅비가 있나요?",
    a: "주말 방문 시 피팅비 5만원이 있으며, 계약하시면 피팅비는 차감됩니다.",
  },
  {
    q: "당일 계약 혜택이 있나요?",
    a: "상의원은 예복 전문샵이 아니어서 당일 계약 혜택은 따로 없습니다.",
  },
  {
    q: "가봉은 몇 번 하나요?",
    a: "수제 맞춤 정장은 1차 초가봉, 2차 중가봉을 거쳐 3차에 완성합니다. 단계마다 입어 보며 품과 길이를 몸에 맞게 다듬습니다.",
  },
  {
    q: "완성 후 수선이 필요하면 어떻게 하나요?",
    a: "완성 후 2년 동안 기장과 소매 수선을 무료로 해 드립니다.",
  },
  {
    q: "원단을 직접 가져가도 되나요?",
    a: "가져오신 원단으로는 제작하지 않습니다. 상의원이 준비한 국내 원단과 수입 원단 가운데서 골라 주세요.",
  },
];

export type JournalPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  photo: string;
  body: { heading?: string; text: string }[];
};

export const journal: JournalPost[] = [
  {
    slug: "first-bespoke-suit",
    title: "처음 맞춤 정장을 고를 때 알아 두면 좋은 것",
    date: "2026-12-21",
    excerpt: "원단, 색, 핏. 첫 맞춤 정장에서 무엇을 먼저 정하면 좋을지 정리했습니다.",
    photo: "/images/journal-1.jpg",
    body: [
      { text: "맞춤 정장은 고를 것이 많아서 처음에는 막막하게 느껴지기 쉽습니다. 하지만 순서만 잡으면 어렵지 않습니다. 언제, 어디서 가장 자주 입을지부터 정하면 나머지 선택이 자연스럽게 따라옵니다." },
      { heading: "1. 용도부터 정하기", text: "매일 출근할 때 입을 옷인지, 중요한 자리에 입을 옷인지에 따라 원단의 두께와 색이 달라집니다. 자주 입는 옷이라면 구김이 덜하고 튼튼한 원단이, 특별한 자리라면 광택과 드레이프가 좋은 원단이 어울립니다." },
      { heading: "2. 첫 벌은 네이비나 차콜", text: "처음 맞추는 정장이라면 네이비나 차콜 그레이처럼 무난한 색이 활용도가 가장 높습니다. 셔츠와 넥타이만 바꿔도 출근, 하객, 비즈니스 미팅까지 두루 입을 수 있습니다." },
      { heading: "3. 원단은 손으로 만져 보기", text: "같은 울 원단이라도 짜임과 무게에 따라 느낌이 크게 다릅니다. 사진만 보고 고르기보다 매장에서 직접 만져 보고, 어깨에 걸쳐 거울로 확인해 보는 것이 좋습니다." },
      { heading: "4. 핏은 '편안함'을 기준으로", text: "몸에 너무 붙는 핏은 처음에는 멋있어 보여도 오래 입기 불편합니다. 팔을 들고 앉았을 때도 편안한지, 상담 때 생활 습관을 함께 이야기하면 오래 손이 가는 한 벌이 됩니다." },
    ],
  },
  {
    slug: "wedding-suit-guide",
    title: "신랑 예복, 언제부터 어떻게 준비할까",
    date: "2026-12-21",
    excerpt: "예복 준비 시기와 색 선택, 예식 후에도 입을 수 있는 예복 고르는 법.",
    photo: "/images/journal-2.jpg",
    body: [
      { text: "예복은 예식 당일 사진에 오래 남는 옷이자, 맞춤으로 지으면 이후에도 계속 입을 수 있는 옷입니다. 서두르지 않고 준비하려면 시기와 기준을 먼저 잡아 두는 것이 좋습니다." },
      { heading: "준비는 여유 있게", text: "맞춤 예복은 상담, 채촌, 가봉, 완성까지 여러 번 방문해야 합니다. 예식 직전에 체중이나 체형이 바뀌는 경우도 많으니, 마지막 피팅을 예식 가까이에 잡을 수 있도록 일정을 넉넉히 두세요." },
      { heading: "드레스와 장소에 맞춘 색", text: "실내 예식장에서는 블랙이나 미드나이트 네이비가 단정하고, 야외나 낮 예식에서는 그레이나 밝은 네이비가 자연스럽습니다. 신부의 드레스 색과 소재를 함께 보고 정하면 사진에서 두 사람이 잘 어울립니다." },
      { heading: "예식 후에도 입을 수 있게", text: "턱시도 대신 디테일을 절제한 정장으로 예복을 지으면, 예식 후에도 하객 정장이나 중요한 자리의 정장으로 계속 입을 수 있습니다. 예복 하나를 오래 입고 싶다면 상담 때 미리 말씀해 주세요." },
    ],
  },
  {
    slug: "office-suit-basics",
    title: "직장인을 위한 정장 기본 가이드",
    date: "2026-12-21",
    excerpt: "출근용 정장을 오래, 깔끔하게 입기 위한 고르는 법과 관리법.",
    photo: "/images/journal-3.jpg",
    body: [
      { text: "매일 입는 출근용 정장은 멋보다 기본기가 중요합니다. 어떤 정장을 몇 벌 갖추고, 어떻게 관리하느냐에 따라 같은 옷도 훨씬 오래 깔끔하게 입을 수 있습니다." },
      { heading: "두 벌을 번갈아 입기", text: "같은 정장을 매일 입으면 원단이 쉴 틈이 없어 빨리 상합니다. 두 벌 이상을 번갈아 입으면 각 정장의 수명이 길어지고, 주름도 자연스럽게 펴집니다." },
      { heading: "바지는 한 벌 더", text: "정장에서 가장 먼저 닳는 곳은 바지입니다. 맞춤으로 지을 때 같은 원단의 바지를 한 벌 더 만들어 두면 재킷을 훨씬 오래 입을 수 있습니다." },
      { heading: "드라이클리닝은 가끔만", text: "잦은 드라이클리닝은 원단을 상하게 합니다. 평소에는 옷솔로 먼지를 털고 넓은 어깨 옷걸이에 걸어 두는 것만으로 충분합니다. 얼룩이 생겼거나 계절이 바뀔 때만 세탁을 맡기세요." },
    ],
  },
];

/** 기업 유니폼 (B2B) */
export const b2b = {
  photo: "/images/event-2.jpg",
  intro: "브랜드의 얼굴이 되는 옷. 호텔, 카지노, 웨딩홀 직원의 유니폼을 상의원이 맞춤으로 짓습니다.",
  why: [
    {
      title: "브랜드를 캐릭터처럼 해석합니다",
      body: "드라마와 영화 속 인물의 옷을 디렉팅해 온 경험으로, 공간의 콘셉트와 직무에 맞는 유니폼을 디자인합니다.",
    },
    {
      title: "직원 한 명 한 명의 핏",
      body: "현장으로 찾아가 단체 채촌을 하고, 직무와 체형에 맞춰 짓습니다. 하루 종일 입어도 편안한 옷을 목표로 합니다.",
    },
    {
      title: "납품 후까지 책임집니다",
      body: "신규 입사자 추가 주문, 수선, 시즌 교체까지 한 곳에서 관리합니다.",
    },
  ],
  industries: [
    {
      en: "Casino",
      name: "카지노",
      items: ["딜러 베스트 · 셔츠 · 보타이", "피트 보스 · 매니저 정장", "보안 규정에 맞춘 디자인 (주머니 없는 딜러복 등)"],
    },
    {
      en: "Hotel",
      name: "호텔",
      items: ["프런트 · 컨시어지", "도어맨 코트", "연회 서비스 · 지배인 정장"],
    },
    {
      en: "Wedding Hall",
      name: "예식장 · 웨딩홀",
      items: ["진행 도우미", "연회 서버", "사회자 · 지배인 정장"],
    },
  ],
  moreIndustries: ["파인다이닝 · 바", "골프장 · 리조트", "기업 임원 · 영업직 단체 정장", "방송 · 공연 의상"],
  methods: [
    {
      title: "개별 맞춤형",
      body: "직원마다 출장 채촌을 해서 개인 치수로 제작합니다. 매니저, 지배인처럼 고객 앞에 서는 직무에 추천합니다.",
    },
    {
      title: "사이즈 체계형",
      body: "업장에 맞는 표준 사이즈표를 만들어 제작하고, 필요하면 수선합니다. 인원이 많은 서비스 직원에 효율적입니다.",
    },
  ],
  process: [
    { title: "문의 · 상담", body: "업종, 인원, 일정과 원하는 이미지를 듣습니다." },
    { title: "현장 방문 · 컨설팅", body: "공간과 직무를 직접 보고 필요한 옷을 정리합니다." },
    { title: "디자인 시안 · 원단", body: "디자인 시안과 원단 샘플을 제안합니다." },
    { title: "샘플 착용 테스트", body: "샘플을 실제 근무 환경에서 입어 보고 다듬습니다." },
    { title: "단체 채촌 · 생산", body: "현장에서 채촌하고 일괄 생산합니다." },
    { title: "납품 · 사후 관리", body: "현장 피팅 후 납품하고, 이후 관리까지 이어갑니다." },
  ],
  support: ["신규 입사자 추가 주문", "예비 수량 보관", "동 · 하복 시즌 교체", "정기 수선", "로고 자수 · 명찰"],
  quote: {
    minOrder: "[최소 주문 수량]",
    leadTime: "[제작 기간]",
  },
};

/** 상단 메뉴 */
export const nav = [
  { href: "/about/", label: "브랜드" },
  { href: "/labels/black/", label: "Black Label" },
  { href: "/labels/blue/", label: "Blue Label" },
  { href: "/wedding/", label: "웨딩" },
  { href: "/price/", label: "가격 안내" },
  { href: "/collection/", label: "컬렉션" },
  { href: "/journal/", label: "저널" },
  { href: "/event/", label: "이벤트" },
  { href: "/faq/", label: "FAQ" },
  { href: "/b2b/", label: "기업 유니폼" },
];
