import { tailor } from "@/content/site";
import { Container, Eyebrow, Photo } from "./ui";

/** 대표 재단사 프로필: 사진, 이름, 인용구, 소개, 전문 분야 */
export function TailorIntro() {
  return (
    <section className="bg-ivory">
      <Container className="grid items-center gap-14 py-28 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
        <Photo src={tailor.photo} label={`대표 ${tailor.name}`} className="aspect-[4/5] w-full [&_img]:object-top" />

        <div className="flex flex-col gap-9 ">
          <div className="flex flex-col gap-4">
            <Eyebrow>Master Tailor</Eyebrow>
            <h2 className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <span className="font-serif text-[44px] leading-none font-semibold tracking-[0.12em] md:text-[56px]">{tailor.name}</span>
              <span className="font-display text-[32px] leading-none text-brass-deep italic md:text-[40px]">{tailor.english}</span>
            </h2>
            <p className="flex flex-col text-body sm:flex-row sm:gap-3">
              <span>{tailor.role}</span>
              <span aria-hidden="true" className="hidden text-line sm:inline">|</span>
              <span>{tailor.subRole}</span>
            </p>
          </div>

          <blockquote className="border-l-2 border-brass-deep pl-6">
            <p className="font-serif text-lg leading-[1.8] md:text-[22px] md:whitespace-pre-line">{tailor.quote}</p>
          </blockquote>

          <p className="text-body md:text-[17px]">{tailor.bio}</p>

          <ul className="grid grid-cols-1 border-t border-ink sm:grid-cols-2 sm:gap-x-8">
            {tailor.specialties.map((s) => (
              <li key={s} className="flex items-center gap-3 border-b border-line py-3.5 text-[15px]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-brass-deep" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** 방송 · 영화 작품 이력 */
export function TailorWorks() {
  const w = tailor.currentWork;
  return (
    <section className="bg-ink text-ivory">
      <Container className="flex flex-col gap-16 py-28">
        <div className="flex flex-col gap-5">
          <Eyebrow dark>Broadcast &amp; Film</Eyebrow>
          <h2 className="font-display text-[44px] leading-[1.05] font-medium md:text-[64px]">Works</h2>
          <p className="font-serif text-xl md:text-2xl">드라마와 영화 속 인물의 옷을 짓습니다</p>
        </div>

        <div className="grid gap-6 border-y border-line-dark py-10 md:grid-cols-[160px_1fr_auto] md:items-baseline md:gap-10">
          <p className="text-xs tracking-[0.28em] text-brass uppercase">Now · {w.year}</p>
          <p className="font-serif text-[34px] leading-tight font-semibold md:text-[48px]">{w.title}</p>
          <p className="text-body-dark">{w.role}</p>
        </div>

        <div className="flex flex-col gap-6">
          <p className="text-xs tracking-[0.28em] text-brass uppercase">Selected Works</p>
          <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {tailor.works.map((work) => (
              <li key={work.title} className="flex items-baseline justify-between gap-4 border-b border-line-dark py-4">
                <span className="font-serif text-lg md:text-xl">{work.title}</span>
                {work.note && <span className="shrink-0 text-xs tracking-[0.15em] text-body-dark">{work.note}</span>}
              </li>
            ))}
          </ul>
          <p className="text-sm text-body-dark">외 다수 작품</p>
        </div>
      </Container>
    </section>
  );
}
