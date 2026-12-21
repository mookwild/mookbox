import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReserveCTA from "@/components/ReserveCTA";
import { Button, Container, Eyebrow, PageHero, Photo, SectionHeading } from "@/components/ui";
import { labels, photos, process } from "@/content/site";

type Slug = keyof typeof labels;

export function generateStaticParams() {
  return Object.keys(labels).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = labels[slug as Slug];
  if (!l) return {};
  return { title: `${l.name} · ${l.kind}`, description: l.summary };
}

export default async function LabelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = labels[slug as Slug];
  if (!l) notFound();
  const other = labels[slug === "black" ? "blue" : "black"];
  const photo = slug === "black" ? photos.blackLabel : photos.blueLabel;
  const otherPhoto = slug === "black" ? photos.blueLabel : photos.blackLabel;

  return (
    <>
      <PageHero eyebrow={l.kind} title={l.name} desc={l.summary} photo={photo} />

      <section className="bg-ivory">
        <Container className="grid items-start gap-14 py-28 md:grid-cols-[1fr_1.1fr] md:gap-20">
          <Photo src={photo} label={`${l.name} 정장`} className="aspect-[4/5] w-full md:sticky md:top-24" />
          <div className="flex flex-col gap-10">
            <p className="font-serif text-xl leading-[1.8] md:text-[22px]">{l.intro}</p>
            <ol className="flex flex-col">
              {l.points.map((p, i) => (
                <li key={p.title} className="grid grid-cols-[56px_1fr] gap-4 border-t border-line py-7">
                  <span className="font-display text-3xl text-brass-deep">0{i + 1}</span>
                  <div>
                    <h2 className="mb-2 font-serif text-xl font-semibold">{p.title}</h2>
                    <p className="text-body">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <dl className="grid grid-cols-2 bg-ink text-ivory">
              <div className="border-r border-line-dark p-7">
                <dt className="text-xs tracking-[0.2em] text-brass uppercase">제작 기간</dt>
                <dd className="mt-2 font-serif text-2xl font-semibold">약 {l.duration}</dd>
              </div>
              <div className="p-7">
                <dt className="text-xs tracking-[0.2em] text-brass uppercase">가격</dt>
                <dd className="mt-2 font-serif text-2xl font-semibold">{l.priceFrom}원부터</dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-3">
              <Button href="/reservation/" variant="dark">
                상담 예약하기
              </Button>
              <Button href="/price/" variant="outline-dark">
                가격 안내
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-sand">
        <Container className="flex flex-col gap-14 py-24">
          <SectionHeading eyebrow="Process" title="The Making" sub="맞춤 과정" />
          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="flex flex-col gap-3 border-t border-ink pt-7">
                <p className="font-display text-5xl text-brass-deep">{p.step}</p>
                <h3 className="font-serif text-xl font-semibold">{p.title}</h3>
                <p className="text-body">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Link href={`/labels/${other.slug}/`} className="group relative isolate block overflow-hidden bg-ink text-ivory">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={otherPhoto}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45 transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <Container className="flex flex-col gap-4 py-24 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <Eyebrow dark>{other.kind}</Eyebrow>
            <p className="font-display text-5xl font-medium md:text-7xl">{other.name}</p>
            <p className="text-ivory/85">{other.summary}</p>
          </div>
          <span className="text-sm font-bold tracking-wide text-brass">
            {other.name} 보기 <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </span>
        </Container>
      </Link>

      <ReserveCTA />
    </>
  );
}
