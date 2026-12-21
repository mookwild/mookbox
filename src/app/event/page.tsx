import type { Metadata } from "next";
import { Button, Container, Eyebrow, PageHero, Photo } from "@/components/ui";
import { contact, rentalPromo as p } from "@/content/site";

export const metadata: Metadata = {
  title: "이벤트 · 올인원 웨딩 대여 패키지",
  description: `촬영 2벌 + 본식 1벌 올인원 웨딩 대여 패키지 ${p.price}(${p.vat}). 촬영 소품 무료 대여, 가족 예복 대여.`,
};

export default function EventPage() {
  if (!p.active) {
    return (
      <>
        <PageHero eyebrow="이벤트" title="Event" />
        <Container className="py-24 text-body">지금은 진행 중인 이벤트가 없습니다. 새 소식은 인스타그램에서 먼저 알려 드릴게요.</Container>
      </>
    );
  }

  const reserveHref = contact.naverReservationUrl || "/reservation/";

  return (
    <>
      {/* 상단: 가격 강조 */}
      <section className="relative isolate overflow-hidden bg-ink text-ivory">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.photo} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-[center_30%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/75 md:bg-transparent md:bg-gradient-to-r md:from-ink md:via-ink/85 md:to-ink/20" />
        <Container className="flex flex-col gap-7 py-24 md:py-32">
          <Eyebrow dark>{p.eyebrow}</Eyebrow>
          <h1 className="font-serif text-[38px] leading-[1.25] font-semibold md:text-[60px]">{p.title}</h1>
          <p className="font-serif text-xl text-ivory/85 md:text-2xl">{p.summary}</p>
          <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
            <span className="pb-1 font-serif text-xl text-ivory/60 line-through decoration-1 md:text-2xl">{p.originalPrice}</span>
            <span className="font-serif text-[56px] leading-none font-bold text-brass md:text-[88px]">{p.price}</span>
            <span className="pb-2 text-sm text-ivory/70">{p.vat}</span>
          </div>
          <ul className="flex flex-wrap gap-2">
            {p.highlights.map((h) => (
              <li key={h} className="border border-ivory/30 px-3 py-1.5 text-sm">
                {h}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button href={reserveHref}>네이버로 예약하기</Button>
            <Button href="#package" variant="outline-light">
              패키지 구성 보기
            </Button>
          </div>
        </Container>
      </section>

      {/* 패키지 구성 */}
      <section id="package" className="scroll-mt-20 bg-ivory">
        <Container className="grid gap-14 py-24 md:grid-cols-[1fr_1.1fr] md:gap-20 md:py-28">
          <Photo src="/images/collection-4.jpg" label="웨딩 턱시도" className="aspect-[4/5] w-full" />
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-5">
              <Eyebrow>Package</Eyebrow>
              <h2 className="font-serif text-[30px] font-semibold md:text-[40px]">패키지 구성</h2>
            </div>

            <dl className="grid grid-cols-2 border-t border-ink">
              {[
                ["촬영 의상", "2벌"],
                ["본식 의상", "1벌"],
              ].map(([k, v]) => (
                <div key={k} className="border-b border-line py-6">
                  <dt className="text-sm text-body">{k}</dt>
                  <dd className="mt-1 font-serif text-4xl font-semibold">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-col gap-4">
              <h3 className="font-serif text-xl font-semibold">촬영 소품 무료 대여</h3>
              <ul className="flex flex-wrap gap-2">
                {p.freeProps.map((item) => (
                  <li key={item} className="bg-sand px-4 py-2 text-[15px]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-serif text-xl font-semibold">함께 준비하면 좋은 것</h3>
              <ul className="border-t border-ink">
                {p.addOns.map((a) => (
                  <li key={a.name} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                    <span>{a.name}</span>
                    <span className="shrink-0 text-right">
                      {a.originalPrice && <span className="mr-2 text-sm text-body line-through">{a.originalPrice}</span>}
                      <strong className="text-brass-deep">{a.price}</strong>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 가족 대여 + 리뷰 이벤트 */}
      <section className="bg-ink text-ivory">
        <Container className="grid gap-16 py-24 md:grid-cols-2 md:gap-20 md:py-28">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-5">
              <Eyebrow dark>Family</Eyebrow>
              <h2 className="font-serif text-[30px] font-semibold md:text-[40px]">가족 예복 대여</h2>
              <p className="text-body-dark">양가 아버님, 형제분의 예복도 함께 준비하세요.</p>
            </div>
            <ul className="grid grid-cols-2 gap-px bg-line-dark">
              {p.family.map((f) => (
                <li key={f.people} className="flex flex-col gap-1 bg-ink p-6">
                  <span className="text-sm text-body-dark">{f.people}</span>
                  <span className="font-serif text-3xl font-semibold text-brass">{f.price}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center gap-6 border border-brass/60 p-8 md:p-10">
            <Eyebrow dark>Review Event</Eyebrow>
            <h2 className="font-serif text-[26px] leading-snug font-semibold md:text-[32px]">
              리뷰를 남겨 주시면
              <br />
              의상 1벌을 더 드려요
            </h2>
            <p className="text-body-dark md:text-[17px]">{p.reviewBonus}</p>
          </div>
        </Container>
      </section>

      {/* 고객 리뷰 */}
      <section className="bg-sand">
        <Container className="flex flex-col gap-12 py-24 md:py-28">
          <div className="flex flex-col gap-5">
            <Eyebrow>Reviews</Eyebrow>
            <h2 className="font-serif text-[30px] font-semibold md:text-[40px]">고객 리뷰</h2>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.reviews.map((r) => (
              <li key={r.name} className="flex flex-col gap-4 bg-ivory p-7">
                <span aria-label="별점 5점" className="tracking-[0.2em] text-brass-deep">
                  ★★★★★
                </span>
                <blockquote className="font-serif text-lg leading-relaxed">&ldquo;{r.text}&rdquo;</blockquote>
                <p className="text-sm text-body">{r.name}</p>
              </li>
            ))}
          </ul>
          {contact.naverMapUrl && (
            <div>
              <Button href={contact.naverMapUrl} variant="outline-dark">
                네이버에서 리뷰 더 보기
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* 유의사항 + 예약 */}
      <section className="bg-ivory">
        <Container className="flex flex-col gap-10 py-20 md:py-24">
          <div className="flex flex-col gap-3 border-l-2 border-brass-deep pl-6">
            <h2 className="font-serif text-xl font-semibold">꼭 확인해 주세요</h2>
            <ul className="flex flex-col gap-2 text-body">
              {p.notices.map((n) => (
                <li key={n}>· {n}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-5 bg-ink p-8 text-ivory md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <p className="font-serif text-2xl font-semibold md:text-3xl">예약은 네이버에서 간편하게</p>
              <p className="mt-2 text-body-dark">
                {contact.hours.join(" · ")} · {contact.closed}
              </p>
            </div>
            <Button href={reserveHref}>네이버로 예약하기</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
