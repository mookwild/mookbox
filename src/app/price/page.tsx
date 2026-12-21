import type { Metadata } from "next";
import ReserveCTA from "@/components/ReserveCTA";
import { Container, PageHero } from "@/components/ui";
import { priceNotes, prices } from "@/content/site";

export const metadata: Metadata = {
  title: "가격 안내",
  description: "상의원 양복점의 비스포크, MTO, 웨딩 예복, 셔츠, 수선 가격 안내.",
};

export default function PricePage() {
  return (
    <>
      <PageHero eyebrow="가격 안내" title="Price Guide" desc="원단과 디자인에 따라 달라지는 시작 가격입니다." />

      <section>
        <Container className="flex flex-col gap-14 py-20 md:py-24">
          {prices.map((group) => (
            <div key={group.category} className="flex flex-col gap-4">
              <h2 className="font-serif text-2xl font-semibold">{group.category}</h2>
              <ul className="border-t-2 border-ink">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-line py-5 md:grid-cols-[1.2fr_1fr_auto]"
                  >
                    <h3 className="font-serif text-lg font-semibold">{item.name}</h3>
                    <p className="col-start-1 row-start-2 text-sm text-body md:col-start-2 md:row-start-1 md:text-base">
                      {item.detail}
                    </p>
                    <p className="col-start-2 row-start-1 text-right font-bold whitespace-nowrap md:col-start-3">{item.price}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <ul className="flex flex-col gap-2 bg-sand p-6 text-sm text-body">
            {priceNotes.map((n) => (
              <li key={n}>· {n}</li>
            ))}
          </ul>
        </Container>
      </section>

      <ReserveCTA />
    </>
  );
}
