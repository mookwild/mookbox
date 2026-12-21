import Link from "next/link";
import ReserveCTA from "@/components/ReserveCTA";
import { Button, Container, Eyebrow, Photo, SectionHeading } from "@/components/ui";
import { collection, events, journal, labels, photos, process, site, wedding } from "@/content/site";

export default function Home() {
  const activeEvents = events.filter((e) => e.active);

  return (
    <>
      {/* 첫 화면 */}
      <section className="bg-ink text-ivory">
        <Container className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-7">
            <Eyebrow dark>Bespoke Tailoring Since {site.founded}</Eyebrow>
            <h1 className="text-[44px] font-semibold leading-[1.25] md:text-[64px]">
              한 사람을 위한
              <br />단 한 벌
            </h1>
            <p className="max-w-[460px] text-base text-body-dark md:text-lg">
              몸의 선과 생활의 결을 읽고, 손으로 짓습니다. 상의원은 기성복이 아닌, 입는 사람에게서 시작하는 맞춤
              양복점입니다.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="/reservation/">상담 예약하기</Button>
              <Button href="/labels/black/" variant="outline-light">
                맞춤 라인 보기
              </Button>
            </div>
          </div>
          <Photo src={photos.hero} label="대표 사진 (재단 작업 · 완성 정장)" dark className="aspect-[4/5] w-full lg:max-h-[640px]" />
        </Container>
      </section>

      {/* 이벤트 띠 */}
      {activeEvents.length > 0 && (
        <section className="border-b border-line bg-sand">
          <Container className="flex flex-col gap-2 py-4 text-sm md:flex-row md:items-center md:justify-between">
            <p className="flex flex-wrap gap-x-6 gap-y-1">
              {activeEvents.map((e) => (
                <span key={e.title}>
                  <strong className="text-brass-deep">EVENT</strong> {e.title} · {e.period}
                </span>
              ))}
            </p>
            <Link href="/event/" className="font-bold text-brass-deep underline-offset-4 hover:underline">
              이벤트 자세히 보기 →
            </Link>
          </Container>
        </section>
      )}

      {/* 두 개의 라인 */}
      <section>
        <Container className="flex flex-col gap-12 py-24">
          <SectionHeading
            eyebrow="Labels"
            title="두 가지 방식의 맞춤"
            desc="완전한 비스포크부터 합리적인 MTO까지. 입을 자리와 일정, 예산에 맞는 방식을 함께 고릅니다."
            center
          />
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { l: labels.black, photo: photos.blackLabel, dark: true },
              { l: labels.blue, photo: photos.blueLabel, dark: false },
            ].map(({ l, photo, dark }) => (
              <Link
                key={l.slug}
                href={`/labels/${l.slug}/`}
                className={`group flex flex-col ${dark ? "bg-ink text-ivory" : "bg-sand text-ink"}`}
              >
                <Photo src={photo} label={`${l.name} 사진`} dark={dark} className="aspect-[3/2] w-full" />
                <div className="flex flex-col gap-3 p-8">
                  <p className={`text-[13px] tracking-[0.3em] uppercase ${dark ? "text-brass" : "text-brass-deep"}`}>{l.kind}</p>
                  <h3 className="text-3xl font-semibold">{l.name}</h3>
                  <p className={dark ? "text-body-dark" : "text-body"}>{l.summary}</p>
                  <p className={`pt-2 font-bold ${dark ? "text-brass" : "text-brass-deep"}`}>
                    자세히 보기 <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 브랜드 이야기 */}
      <section className="bg-sand">
        <Container className="grid items-center gap-12 py-24 md:grid-cols-2 md:gap-16">
          <Photo src={photos.tailor} label="대표 재단사 사진" className="aspect-square w-full" />
          <div className="flex flex-col gap-6">
            <Eyebrow>Our Story</Eyebrow>
            <h2 className="text-3xl font-semibold md:text-[40px]">
              왕의 옷을 짓던 이름,
              <br />그 정성을 오늘의 양복에
            </h2>
            <p className="text-body md:text-[17px]">
              상의원(尙衣院)은 조선 시대 왕실의 옷을 짓던 관청의 이름입니다. 저희는 그 이름에 걸맞게, 원단 고르기부터
              마지막 단추 하나까지 서두르지 않고 정성을 들입니다.
            </p>
            <div>
              <Button href="/about/" variant="outline-dark">
                브랜드 이야기
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 맞춤 과정 */}
      <section>
        <Container className="flex flex-col gap-12 py-24">
          <SectionHeading eyebrow="Process" title="한 벌이 완성되기까지" center />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="flex flex-col gap-3 border-t-2 border-ink pt-6">
                <p className="font-serif text-4xl text-brass-deep">{p.step}</p>
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="text-body">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 웨딩 */}
      <section className="bg-ink text-ivory">
        <Container className="grid items-center gap-12 py-24 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col gap-6 md:order-2">
            <Eyebrow dark>Wedding</Eyebrow>
            <h2 className="text-3xl font-semibold md:text-[40px]">{wedding.title}</h2>
            <p className="text-body-dark md:text-[17px]">{wedding.intro}</p>
            <div>
              <Button href="/wedding/">웨딩 예복 보기</Button>
            </div>
          </div>
          <Photo src={photos.wedding} label="웨딩 예복 사진" dark className="aspect-[4/5] w-full md:order-1" />
        </Container>
      </section>

      {/* 컬렉션 */}
      <section className="bg-sand">
        <Container className="flex flex-col gap-12 py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Collection" title="상의원이 지은 옷" />
            <Link href="/collection/" className="font-bold text-brass-deep hover:underline">
              전체 컬렉션 →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {collection.slice(0, 3).map((c) => (
              <figure key={c.title} className="flex flex-col gap-3">
                <Photo src={c.photo} label={`${c.title} 사진`} className="aspect-[3/4] w-full" />
                <figcaption className="text-sm">
                  <span className="text-brass-deep">{c.label}</span> · {c.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* 원단 */}
      <section>
        <Container className="grid items-center gap-12 py-24 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col gap-6">
            <Eyebrow>Fabrics</Eyebrow>
            <h2 className="text-3xl font-semibold md:text-[40px]">좋은 옷은 원단에서 시작합니다</h2>
            <p className="text-body md:text-[17px]">
              매장에서 원단을 직접 만져 보고, 어깨에 걸쳐 거울로 확인하며 고르실 수 있습니다. [취급 원단 · 원단사 소개]
            </p>
          </div>
          <Photo src={photos.fabrics} label="원단 사진" className="aspect-[4/3] w-full" />
        </Container>
      </section>

      {/* 저널 */}
      <section className="border-t border-line">
        <Container className="flex flex-col gap-12 py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Journal" title="맞춤 정장 이야기" />
            <Link href="/journal/" className="font-bold text-brass-deep hover:underline">
              저널 전체 보기 →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {journal.map((post) => (
              <Link key={post.slug} href={`/journal/${post.slug}/`} className="group flex flex-col gap-3 border-t border-ink pt-6">
                <h3 className="text-xl font-semibold group-hover:text-brass-deep">{post.title}</h3>
                <p className="text-body">{post.excerpt}</p>
                <p className="text-sm font-bold text-brass-deep">읽어 보기 →</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <ReserveCTA />
    </>
  );
}
