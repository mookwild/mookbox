import type { Metadata } from "next";
import ReserveCTA from "@/components/ReserveCTA";
import { Button, Container, Eyebrow, PageHero, Photo, SectionHeading } from "@/components/ui";
import { photos, process, rentalPromo, wedding } from "@/content/site";

export const metadata: Metadata = {
  title: "웨딩",
  description: "신랑의 체형과 웨딩 콘셉트에 맞춘 상의원의 맞춤 예복.",
};

export default function WeddingPage() {
  return (
    <>
      <PageHero eyebrow="Wedding" title="The Wedding Suit" desc={wedding.intro} photo={photos.wedding} />

      <section className="bg-ivory">
        <Container className="grid items-center gap-14 py-28 md:grid-cols-2 md:gap-20">
          <Photo src={photos.wedding} label="웨딩 예복" className="aspect-[4/5] w-full" />
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-5">
              <Eyebrow>Package</Eyebrow>
              <h2 className="font-serif text-[32px] font-semibold md:text-[42px]">{wedding.title}</h2>
            </div>
            <ul className="flex flex-col border-t border-ink">
              {wedding.includes.map((item) => (
                <li key={item} className="flex items-center gap-4 border-b border-line py-5 md:text-[17px]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-brass-deep" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="border-l-2 border-brass-deep pl-5 text-body">{wedding.timeline}</p>
            <div className="flex flex-wrap gap-3">
              <Button href="/reservation/" variant="dark">
                웨딩 상담 예약
              </Button>
              <Button href="/price/" variant="outline-dark">
                가격 안내
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {rentalPromo.active && (
        <section className="bg-sand">
          <Container className="flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-2">
              <p className="text-xs tracking-[0.28em] text-brass-deep uppercase">Rental</p>
              <p className="font-serif text-2xl font-semibold md:text-3xl">예복 대여도 준비되어 있습니다</p>
              <p className="text-body">
                {rentalPromo.title} · {rentalPromo.summary} <strong className="text-ink">{rentalPromo.price}</strong> ({rentalPromo.vat})
              </p>
            </div>
            <Button href="/event/" variant="dark">
              대여 패키지 보기
            </Button>
          </Container>
        </section>
      )}

      <section className="bg-ink text-ivory">
        <Container className="flex flex-col gap-14 py-24">
          <SectionHeading eyebrow="Process" title="The Making" sub="예복이 완성되기까지" dark />
          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="flex flex-col gap-3 border-t border-line-dark pt-7">
                <p className="font-display text-5xl text-brass">{p.step}</p>
                <h3 className="font-serif text-xl font-semibold">{p.title}</h3>
                <p className="text-body-dark">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ReserveCTA />
    </>
  );
}
