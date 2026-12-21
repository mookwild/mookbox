import type { Metadata } from "next";
import InquiryForm from "@/components/inquiry/InquiryForm";
import { Container, PageHero } from "@/components/ui";
import { HEADCOUNTS, INDUSTRIES } from "@/lib/inquiry";

export const metadata: Metadata = {
  title: "기업 유니폼 문의 남기기",
  description: "업종, 예상 인원, 희망 납기를 남겨 주시면 담당자가 연락드립니다. 모든 글은 비공개입니다.",
};

export default function NewInquiryPage() {
  return (
    <>
      <PageHero eyebrow="기업 유니폼 문의" title="Inquiry" desc="남겨 주신 내용은 비공개로 접수되며, 담당자가 확인 후 연락드립니다." />
      <section className="bg-ivory">
        <Container className="relative max-w-[880px] py-16 md:py-20">
          <InquiryForm industries={INDUSTRIES} headcounts={HEADCOUNTS} />
        </Container>
      </section>
    </>
  );
}
