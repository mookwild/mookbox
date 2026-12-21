import Link from "next/link";
import CollectionCarousel from "@/components/CollectionCarousel";
import HeroSlider from "@/components/HeroSlider";
import ReserveCTA from "@/components/ReserveCTA";
import { Button, Container, Eyebrow, Photo, SectionHeading, TextLink } from "@/components/ui";
import { journal, labels, photos, process, rentalPromo, site, tailor, wedding } from "@/content/site";

export default function Home() {
  return (
    <>
      {/* 첫 화면: 화면 가득 사진 */}
      <section className="relative isolate flex min-h-[calc(100svh-72px)] items-end overflow-hidden bg-ink text-ivory">
        <HeroSlider slides={photos.hero} label="상의원 양복점 매장과 맞춤 정장" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/70 to-transparent" />
        <Container className="flex flex-col gap-8 pt-40 pb-28 md:pb-32">
          <Eyebrow dark>Bespoke Tailoring · Seoul</Eyebrow>
          <div className="flex flex-col gap-5">
            <h1 className="font-serif text-[46px] leading-[1.2] font-semibold md:text-[80px]">
              한 사람을 위한
              <br />단 한 벌
            </h1>
            <p className="flex items-center gap-4 font-serif text-xl font-semibold tracking-[0.12em] text-brass md:text-[28px]">
              <span aria-hidden="true" className="h-px w-10 bg-brass md:w-14" />
              종로 수제 양복 공방실
            </p>
          </div>
          <p className="max-w-[480px] text-base text-ivory/85 md:text-lg">
            몸의 선과 생활의 결을 읽고, 손으로 짓습니다. 상의원은 입는 사람에게서 시작하는 맞춤 양복점입니다.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button href="/reservation/">상담 예약하기</Button>
            <Button href="/labels/black/" variant="outline-light">
              맞춤 라인 보기
            </Button>
          </div>
        </Container>
      </section>

      {/* 이벤트 배너: 웨딩 대여 */}
      {rentalPromo.active && (
        <section className="bg-ivory">
          <Container className="py-16 md:py-20">
            <Link
              href="/event/"
              className="group grid overflow-hidden bg-ink text-ivory md:grid-cols-[1.1fr_1fr]"
            >
              <div className="relative min-h-[260px] overflow-hidden md:min-h-[360px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={rentalPromo.photo}
                  alt="웨딩 예복을 입은 신랑과 신부"
                  className="absolute inset-0 h-full w-full object-cover object-[center_30%] transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-center gap-5 p-8 md:p-12">
                <p className="text-xs tracking-[0.28em] text-brass uppercase">{rentalPromo.eyebrow}</p>
                <h2 className="font-serif text-3xl font-semibold md:text-4xl">{rentalPromo.title}</h2>
                <p className="text-ivory/80">{rentalPromo.summary} · 촬영 소품 무료 대여</p>
                <p className="flex flex-wrap items-end gap-x-4">
                  <span className="text-xl text-ivory/50 line-through">{rentalPromo.originalPrice}</span>
                  <span className="font-serif text-5xl leading-none font-bold text-brass md:text-6xl">{rentalPromo.price}</span>
                  <span className="pb-1 text-sm text-ivory/60">{rentalPromo.vat}</span>
                </p>
                <p className="pt-2 text-sm font-bold tracking-wide text-brass">
                  이벤트 자세히 보기 <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </p>
              </div>
            </Link>
          </Container>
        </section>
      )}

      {/* 두 개의 라인 */}
      <section className="bg-ivory">
        <Container className="flex flex-col gap-14 pt-8 pb-28">
          <SectionHeading
            eyebrow="Labels"
            title="Two Ways of Bespoke"
            sub="두 가지 방식의 맞춤"
            desc="완전한 비스포크부터 합리적인 MTO까지. 입을 자리와 일정, 예산에 맞는 방식을 함께 고릅니다."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { l: labels.black, photo: photos.blackLabel },
              { l: labels.blue, photo: photos.blueLabel },
            ].map(({ l, photo }) => (
              <Link key={l.slug} href={`/labels/${l.slug}/`} className="group relative isolate flex aspect-[4/5] items-end overflow-hidden bg-ink text-ivory">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo}
                  alt=""
                  className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <div className="flex flex-col gap-3 p-8 md:p-10">
                  <p className="text-xs tracking-[0.28em] text-brass uppercase">{l.kind}</p>
                  <h3 className="font-display text-5xl font-medium md:text-6xl">{l.name}</h3>
                  <p className="max-w-sm text-ivory/85">{l.summary}</p>
                  <p className="pt-3 text-sm font-bold tracking-wide text-brass">
                    자세히 보기 <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 브랜드 이야기: 사진이 화면 끝까지 */}
      <section className="grid bg-sand md:grid-cols-2">
        <Photo src={photos.story} label="재단사의 손바느질" className="aspect-[4/5] md:aspect-auto md:min-h-[720px]" />
        <div className="flex items-center px-6 py-20 md:px-16 lg:px-24">
          <div className="flex max-w-[480px] flex-col gap-7">
            <Eyebrow>Our Story</Eyebrow>
            <h2 className="font-serif text-[34px] leading-[1.35] font-semibold md:text-[44px]">
              왕의 옷을 짓던 이름,
              <br />그 정성을 오늘의 양복에
            </h2>
            <p className="text-body md:text-[17px]">
              상의원(尙衣院)은 조선 시대 왕실의 옷을 짓던 관청의 이름입니다. 저희는 그 이름에 걸맞게, 원단 고르기부터
              마지막 단추 하나까지 서두르지 않고 정성을 들입니다.
            </p>
            <div className="pt-2">
              <TextLink href="/about/">브랜드 이야기</TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* 대표 재단사 */}
      <section className="overflow-hidden bg-ink text-ivory">
        <Container className="grid items-center gap-14 py-28 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
          <Photo src={tailor.photo} label={`대표 ${tailor.name}`} dark className="aspect-[4/5] w-full [&_img]:object-top" />
          <div className="flex flex-col gap-8">
            <Eyebrow dark>Master Tailor</Eyebrow>
            <div className="flex flex-col gap-3">
              <h2 className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <span className="font-serif text-[44px] leading-none font-semibold tracking-[0.12em] md:text-[56px]">{tailor.name}</span>
                <span className="font-display text-[32px] leading-none text-brass italic md:text-[40px]">{tailor.english}</span>
              </h2>
              <p className="flex flex-col text-body-dark sm:flex-row sm:gap-3">
                <span>{tailor.role}</span>
                <span aria-hidden="true" className="hidden text-line-dark sm:inline">|</span>
                <span>{tailor.subRole}</span>
              </p>
            </div>
            <p className="font-serif text-lg leading-[1.8] md:text-[22px] md:whitespace-pre-line">{tailor.quote}</p>
            <div className="flex flex-col gap-3 border-t border-line-dark pt-6">
              <p className="text-xs tracking-[0.28em] text-brass uppercase">Broadcast &amp; Film</p>
              <p className="font-serif text-ivory/85">
                {[tailor.currentWork.title, ...tailor.works.slice(0, 4).map((w) => w.title)].join(" · ")} 외 다수
              </p>
            </div>
            <div>
              <TextLink href="/about/" dark>
                대표 프로필 보기
              </TextLink>
            </div>
          </div>
        </Container>
      </section>

      {/* 맞춤 과정 */}
      <section className="bg-ivory">
        <Container className="flex flex-col gap-16 py-28">
          <SectionHeading eyebrow="Process" title="The Making" sub="한 벌이 완성되기까지" />
          <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="flex flex-col gap-4 border-t border-ink pt-8">
                <p className="font-display text-6xl font-medium text-brass-deep">{p.step}</p>
                <h3 className="font-serif text-2xl font-semibold">{p.title}</h3>
                <p className="text-body">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 웨딩: 사진 위에 글 */}
      <section className="relative isolate overflow-hidden bg-ink text-ivory">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photos.wedding} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-[center_30%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/75 md:bg-transparent md:bg-gradient-to-l md:from-ink md:via-ink/80 md:to-ink/0" />
        <Container className="flex min-h-[640px] items-center justify-end py-24">
          <div className="flex max-w-[480px] flex-col gap-7">
            <Eyebrow dark>Wedding</Eyebrow>
            <h2 className="font-display text-[48px] leading-[1.05] font-medium md:text-[68px]">
              A Wedding Suit,
              <br />
              <em className="text-brass">only yours</em>
            </h2>
            <p className="font-serif text-xl">{wedding.title}</p>
            <p className="text-body-dark md:text-[17px]">{wedding.intro}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="/wedding/">웨딩 예복 맞춤</Button>
              <Button href="/event/" variant="outline-light">
                웨딩 대여 패키지
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 컬렉션 */}
      <section className="overflow-hidden bg-sand">
        <Container className="flex flex-col gap-4 py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Collection" title="Collection" sub="상의원이 지은 옷" />
            <TextLink href="/collection/">전체 컬렉션</TextLink>
          </div>
          <CollectionCarousel />
        </Container>
      </section>

      {/* 원단 */}
      <section className="bg-ink text-ivory">
        <Container className="grid items-center gap-14 py-28 md:grid-cols-[1fr_1.1fr] md:gap-20">
          <div className="flex flex-col gap-7">
            <Eyebrow dark>Fabrics</Eyebrow>
            <h2 className="font-display text-[48px] leading-[1.05] font-medium md:text-[68px]">
              No compromise
              <br />
              <em className="text-brass">on cloth.</em>
            </h2>
            <p className="font-serif text-xl">좋은 옷은 원단에서 시작합니다</p>
            <p className="text-body-dark md:text-[17px]">
              매장에서 원단을 직접 만져 보고, 어깨에 걸쳐 거울로 확인하며 고르실 수 있습니다. [취급 원단 · 원단사 소개]
            </p>
          </div>
          <Photo src={photos.fabrics} label="원단 견본" dark className="aspect-square w-full" />
        </Container>
      </section>

      {/* 저널 */}
      <section className="bg-ivory">
        <Container className="flex flex-col gap-14 py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Journal" title="Journal" sub="맞춤 정장 이야기" />
            <TextLink href="/journal/">저널 전체 보기</TextLink>
          </div>
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {journal.map((post) => (
              <Link key={post.slug} href={`/journal/${post.slug}/`} className="group flex flex-col gap-5">
                <Photo src={post.photo} label={post.title} zoom className="aspect-[4/3] w-full" />
                <div className="flex flex-col gap-3">
                  <time dateTime={post.date} className="text-xs tracking-[0.2em] text-brass-deep">
                    {post.date.replaceAll("-", ".")}
                  </time>
                  <h3 className="font-serif text-xl leading-snug font-semibold group-hover:text-brass-deep">{post.title}</h3>
                  <p className="text-body">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <ReserveCTA />
    </>
  );
}

export const metadata = {
  title: { absolute: `${site.name} | 종로 수제 양복 공방실 · 맞춤 정장` },
};
