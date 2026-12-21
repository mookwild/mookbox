# 상의원 양복점 홈페이지

서울 종로의 맞춤 양복점 **상의원(尙衣院)** 공식 홈페이지입니다.
Next.js로 만든 사이트이며, Vercel에 연결하면 이 저장소에 변경이 올라올 때마다 자동으로 다시 배포됩니다.

## 내용 고치기 (코딩 몰라도 됩니다)

자주 바뀌는 내용은 **`src/content/site.ts`** 파일 하나에 모두 모여 있습니다.

| 고칠 것 | 위치 (`site.ts` 안) |
| --- | --- |
| 전화번호, 주소, 영업시간, 예약·카카오톡·인스타그램 링크 | `contact` |
| 대표자명, 사업자등록번호 | `business` |
| 대표 재단사 소개 | `tailor` |
| 가격표 | `prices`, `priceNotes` |
| Black Label / Blue Label 설명, 제작 기간, 시작 가격 | `labels` |
| 웨딩 패키지 | `wedding` |
| 이벤트 (`active: false`로 바꾸면 숨겨짐) | `events` |
| 자주 묻는 질문 | `faq` |
| 저널 글 | `journal` |
| 컬렉션 | `collection` |

- **`[대괄호]`** 로 된 부분은 아직 정해지지 않은 정보입니다. 실제 내용으로 바꿔 주세요.
- 링크 주소가 비어 있으면(`""`) 해당 버튼은 화면에 나오지 않습니다.

GitHub 웹사이트에서 파일을 열고 연필 아이콘(Edit)을 눌러 고친 뒤 **Commit changes**를 누르면, 몇 분 뒤 사이트에 반영됩니다.

## 사진 넣기

1. `public/images/` 폴더에 사진을 올립니다. (예: `hero.jpg`)
2. `src/content/site.ts`의 `photos`에 경로를 적습니다. (예: `hero: "/images/hero.jpg"`)
3. 컬렉션 사진은 `collection` 항목마다 `photo`에 적습니다.

사진이 없는 자리는 회색 상자로 표시됩니다. 가로 2000px 이하의 JPG를 권장합니다.

## 페이지 구성

| 주소 | 페이지 |
| --- | --- |
| `/` | 메인 |
| `/about/` | 브랜드 이야기 |
| `/labels/black/` | Black Label (비스포크) |
| `/labels/blue/` | Blue Label (MTO) |
| `/wedding/` | 웨딩 예복 |
| `/price/` | 가격 안내 |
| `/collection/` | 컬렉션 |
| `/journal/` | 저널 (글 3편) |
| `/event/` | 이벤트 |
| `/faq/` | 자주 묻는 질문 |
| `/reservation/` | 예약 · 오시는 길 |
| `/privacy/`, `/terms/` | 개인정보처리방침, 이용약관 (기본 틀, 게시 전 검토 필요) |

## 기업 유니폼 문의 게시판

- 목록: `/b2b/inquiry/` (모든 글 비공개, 회사명은 첫 글자만 표시)
- 글쓰기: `/b2b/inquiry/new/`
- 관리자: `/admin/` — Vercel 환경 변수 `ADMIN_PASSWORD`에 넣은 비밀번호로 로그인해서 전체 열람, 상태 변경(접수·상담중·완료), 답변, 삭제
- 글은 Vercel에 연결한 Neon 데이터베이스(`DATABASE_URL`)에 저장됩니다. 표는 처음 쓸 때 자동으로 만들어집니다.
- 로컬 테스트: `DATABASE_URL=pglite:memory ADMIN_PASSWORD=아무거나 npm run dev` (메모리에만 저장)

## 배포 (Vercel)

1. [vercel.com](https://vercel.com)에 GitHub 계정으로 로그인합니다.
2. **Add New → Project**에서 이 저장소를 고르고 **Deploy**를 누릅니다. 설정은 그대로 두면 됩니다.
3. 배포가 끝나면 `xxx.vercel.app` 주소가 생깁니다. **Settings → Domains**에서 실제 도메인을 연결할 수 있습니다.
4. 실제 도메인이 정해지면 `site.ts`의 `site.url`도 그 주소로 바꿔 주세요. (검색엔진용 사이트맵에 쓰입니다)

## 개발자용

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

기술: Next.js 16 (App Router, static export), React 19, Tailwind CSS 4, TypeScript
