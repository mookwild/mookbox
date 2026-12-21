import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { business, contact, site } from "@/content/site";

export const metadata: Metadata = { title: "개인정보처리방침", robots: { index: false } };

/**
 * 기본 틀입니다. 실제로 수집하는 정보(예약 서비스, 문의 방법 등)에 맞게 고치고,
 * 게시 전에 전문가 검토를 받는 것을 권합니다.
 */
export default function PrivacyPage() {
  const sections = [
    [
      "1. 수집하는 개인정보",
      "상담 예약: 이름, 연락처, 상담 희망 일시. 맞춤 제작: 신체 치수. 기업 유니폼 문의 게시판: 회사명, 담당자 성함, 직책, 연락처, 이메일, 문의 내용, 글 비밀번호(복원할 수 없는 방식으로 암호화해 저장).",
    ],
    ["2. 이용 목적", "상담 예약 확인, 맞춤 제작, 기업 유니폼 문의 상담과 견적 안내, 완성품 인도와 사후 관리 안내에 이용합니다."],
    ["3. 보유 기간", "기업 유니폼 문의는 상담 종료 후 1년간 보관한 뒤 삭제하며, 요청하시면 즉시 삭제합니다. 관계 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다."],
    [
      "4. 처리 위탁 및 국외 이전",
      "홈페이지 운영을 위해 다음 업체에 개인정보 처리를 맡기며, 정보가 해외 서버에 저장될 수 있습니다. Vercel Inc.(미국, 웹사이트 호스팅), Neon(데이터베이스 보관, 서버 지역 [지역 확인 필요]). 이전 항목은 1번의 기업 유니폼 문의 항목과 같습니다.",
    ],
    ["5. 이용자의 권리", "이용자는 언제든지 자신의 개인정보 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. 아래 연락처로 요청해 주세요."],
    ["6. 개인정보 보호책임자", `${business.privacyOfficer} · ${contact.email}`],
  ];

  return (
    <>
      <PageHero eyebrow="Privacy" title="개인정보처리방침" />
      <Container className="flex max-w-[800px] flex-col gap-8 py-16 text-body">
        <p>{site.name}(이하 &lsquo;상의원&rsquo;)은 이용자의 개인정보를 소중히 다루며, 관련 법령을 지킵니다.</p>
        {sections.map(([h, t]) => (
          <section key={h} className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold text-ink">{h}</h2>
            <p>{t}</p>
          </section>
        ))}
        <p className="text-sm">시행일: [시행일]</p>
      </Container>
    </>
  );
}
