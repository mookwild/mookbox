import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "이용약관", robots: { index: false } };

/** 기본 틀입니다. 실제 운영 방식에 맞게 고치고, 게시 전에 전문가 검토를 받는 것을 권합니다. */
export default function TermsPage() {
  const sections = [
    ["제1조 (목적)", `이 약관은 ${site.name}이 운영하는 홈페이지의 이용 조건을 정합니다.`],
    ["제2조 (예약과 상담)", "홈페이지에 안내된 방법으로 상담을 예약할 수 있습니다. [예약 변경 · 취소 규정]"],
    ["제3조 (주문과 제작)", "[계약금, 제작 착수 시점, 주문 취소 및 환불 규정]"],
    ["제4조 (사후 관리)", "[완성 후 수선 · 보증 범위]"],
    ["제5조 (게시물의 저작권)", "홈페이지의 글과 사진의 저작권은 상의원에 있으며, 허락 없이 복제하거나 배포할 수 없습니다."],
  ];

  return (
    <>
      <PageHero eyebrow="Terms" title="이용약관" />
      <Container className="flex max-w-[800px] flex-col gap-8 py-16 text-body">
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
