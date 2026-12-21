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
    ["1. 수집하는 개인정보", "상담 예약과 문의 응대를 위해 이름, 연락처, 이메일, 상담 희망 일시를 받을 수 있습니다. 맞춤 제작을 위해 신체 치수를 기록할 수 있습니다. [실제 수집 항목 확인]"],
    ["2. 이용 목적", "상담 예약 확인, 맞춤 제작, 완성품 인도와 사후 관리 안내에 이용합니다."],
    ["3. 보유 기간", "[보유 기간]. 관계 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다."],
    ["4. 제3자 제공 및 위탁", "[예약 플랫폼 등 위탁 업체가 있다면 기재]"],
    ["5. 이용자의 권리", "이용자는 언제든지 자신의 개인정보 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다."],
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
