import type { Metadata } from "next";
import ReserveCTA from "@/components/ReserveCTA";
import { Container, PageHero } from "@/components/ui";
import { faq } from "@/content/site";

export const metadata: Metadata = {
  title: "자주 묻는 질문",
  description: "예약, 제작 기간, 비스포크와 MTO의 차이 등 자주 묻는 질문.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="자주 묻는 질문" title="FAQ" />
      <section>
        <Container className="max-w-[880px] py-20 md:py-24">
          <div className="border-t-2 border-ink">
            {faq.map((item) => (
              <details key={item.q} className="group border-b border-line">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden="true" className="text-2xl font-normal text-brass-deep transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-6 text-body">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
      <ReserveCTA />
    </>
  );
}
