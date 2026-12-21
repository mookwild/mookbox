import type { Metadata } from "next";
import { Button, Container, Eyebrow, PageHero, SectionHeading } from "@/components/ui";
import { b2b, contact, tailor } from "@/content/site";

export const metadata: Metadata = {
  title: "기업 유니폼 · B2B",
  description: "호텔, 카지노, 예식장·웨딩홀 직원 유니폼을 맞춤으로 제작합니다. 출장 단체 채촌, 디자인 시안, 납품 후 관리까지.",
};

export default function B2BPage() {
  const inquiryHref = `mailto:${contact.email}?subject=${encodeURIComponent("[기업 유니폼 문의]")}`;

  return (
    <>
      <PageHero eyebrow="기업 유니폼 · B2B" title="Uniform" desc={b2b.intro} photo={b2b.photo} />

      {/* 왜 상의원인가 */}
      <section className="bg-ivory">
        <Container className="flex flex-col gap-14 py-24 md:py-28">
          <SectionHeading eyebrow="Why Sanguiwon" title="Why Us" sub="왜 상의원인가" />
          <ol className="grid gap-x-10 gap-y-12 md:grid-cols-3">
            {b2b.why.map((w, i) => (
              <li key={w.title} className="flex flex-col gap-4 border-t border-ink pt-8">
                <p className="font-display text-5xl text-brass-deep">0{i + 1}</p>
                <h3 className="font-serif text-2xl leading-snug font-semibold">{w.title}</h3>
                <p className="text-body">{w.body}</p>
              </li>
            ))}
          </ol>
          <p className="border-l-2 border-brass-deep pl-5 text-body">
            대표 {tailor.name} · {tailor.subRole} — {[tailor.currentWork.title, ...tailor.works.slice(0, 3).map((w) => w.title)].join(", ")} 외 다수
          </p>
        </Container>
      </section>

      {/* 업종 */}
      <section className="bg-ink text-ivory">
        <Container className="flex flex-col gap-14 py-24 md:py-28">
          <SectionHeading eyebrow="Industries" title="For Hospitality" sub="업종별 유니폼" dark />
          <div className="grid gap-px bg-line-dark md:grid-cols-3">
            {b2b.industries.map((ind) => (
              <article key={ind.en} className="flex flex-col gap-6 bg-ink p-8 md:p-10">
                <div className="flex flex-col gap-2">
                  <p className="font-display text-4xl font-medium md:text-5xl">{ind.en}</p>
                  <h3 className="font-serif text-xl font-semibold text-brass">{ind.name}</h3>
                </div>
                <ul className="flex flex-col gap-3 border-t border-line-dark pt-6 text-body-dark">
                  {ind.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rotate-45 bg-brass" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:gap-8">
            <p className="text-xs tracking-[0.28em] text-brass uppercase">And more</p>
            <p className="font-serif text-lg text-ivory/85">{b2b.moreIndustries.join(" · ")}</p>
          </div>
        </Container>
      </section>

      {/* 제작 방식 */}
      <section className="bg-sand">
        <Container className="flex flex-col gap-12 py-24 md:py-28">
          <SectionHeading eyebrow="Method" title="Two Methods" sub="두 가지 제작 방식" />
          <div className="grid gap-6 md:grid-cols-2">
            {b2b.methods.map((m) => (
              <div key={m.title} className="flex flex-col gap-4 bg-ivory p-8 md:p-10">
                <h3 className="font-serif text-2xl font-semibold">{m.title}</h3>
                <p className="text-body md:text-[17px]">{m.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 진행 과정 */}
      <section className="bg-ivory">
        <Container className="flex flex-col gap-14 py-24 md:py-28">
          <SectionHeading eyebrow="Process" title="How It Works" sub="진행 과정" />
          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {b2b.process.map((p, i) => (
              <li key={p.title} className="flex flex-col gap-3 border-t border-ink pt-7">
                <p className="font-display text-4xl text-brass-deep">0{i + 1}</p>
                <h3 className="font-serif text-xl font-semibold">{p.title}</h3>
                <p className="text-body">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 운영 지원 + 견적 */}
      <section className="bg-ink text-ivory">
        <Container className="grid gap-14 py-24 md:grid-cols-2 md:gap-20 md:py-28">
          <div className="flex flex-col gap-7">
            <Eyebrow dark>Aftercare</Eyebrow>
            <h2 className="font-serif text-[30px] font-semibold md:text-[40px]">납품 후 운영 지원</h2>
            <ul className="flex flex-wrap gap-2">
              {b2b.support.map((s) => (
                <li key={s} className="border border-line-dark px-4 py-2 text-[15px]">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-7">
            <Eyebrow dark>Quotation</Eyebrow>
            <h2 className="font-serif text-[30px] font-semibold md:text-[40px]">견적 안내</h2>
            <dl className="border-t border-line-dark">
              {[
                ["견적", "수량 · 원단 · 디자인에 따라 개별 견적"],
                ["최소 주문", b2b.quote.minOrder],
                ["제작 기간", b2b.quote.leadTime],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-b border-line-dark py-4">
                  <dt className="text-body-dark">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* 문의 */}
      <section className="bg-sand">
        <Container className="flex flex-col items-start gap-6 py-20 md:flex-row md:items-center md:justify-between md:py-24">
          <div className="flex flex-col gap-3">
            <Eyebrow>Contact</Eyebrow>
            <h2 className="font-serif text-[28px] font-semibold md:text-[36px]">단체 유니폼 문의</h2>
            <p className="text-body">업종, 예상 인원, 희망 납기를 남겨 주시면 담당자가 연락드립니다. 모든 글은 비공개로 접수됩니다.</p>
            <p className="text-sm text-body">
              이메일로도 받습니다:{" "}
              <a href={inquiryHref} className="underline underline-offset-4">
                {contact.email}
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/b2b/inquiry/new/" variant="dark">
              문의 남기기
            </Button>
            <Button href="/b2b/inquiry/" variant="outline-dark">
              문의 목록 · 답변 확인
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
