import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReserveCTA from "@/components/ReserveCTA";
import { Button, Container, Eyebrow, PageHero, Photo } from "@/components/ui";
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

  return (
    <>
      <PageHero eyebrow={l.kind} title={l.name} desc={l.summary} />

      <section>
        <Container className="grid items-start gap-12 py-24 md:grid-cols-2 md:gap-16">
          <Photo src={photo} label={`${l.name} 사진`} className="aspect-[4/5] w-full" />
          <div className="flex flex-col gap-8">
            <p className="text-body md:text-[17px]">{l.intro}</p>
            <ul className="flex flex-col gap-6">
              {l.points.map((p) => (
                <li key={p.title} className="border-t border-line pt-5">
                  <h2 className="mb-2 text-xl font-semibold">{p.title}</h2>
                  <p className="text-body">{p.body}</p>
                </li>
              ))}
            </ul>
            <dl className="grid grid-cols-2 gap-4 bg-sand p-6">
              <div>
                <dt className="text-sm text-brass-deep">제작 기간</dt>
                <dd className="font-serif text-xl font-semibold">약 {l.duration}</dd>
              </div>
              <div>
                <dt className="text-sm text-brass-deep">가격</dt>
                <dd className="font-serif text-xl font-semibold">{l.priceFrom}원부터</dd>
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
        <Container className="flex flex-col gap-10 py-20">
          <h2 className="text-2xl font-semibold md:text-3xl">맞춤 과정</h2>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="flex flex-col gap-2 border-t-2 border-ink pt-5">
                <p className="font-serif text-3xl text-brass-deep">{p.step}</p>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-body">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container className="flex flex-col items-start gap-4 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <Eyebrow>{other.kind}</Eyebrow>
            <p className="mt-2 text-lg">
              <strong className="font-serif text-2xl">{other.name}</strong> — {other.summary}
            </p>
          </div>
          <Link href={`/labels/${other.slug}/`} className="font-bold text-brass-deep hover:underline">
            {other.name} 보기 →
          </Link>
        </Container>
      </section>

      <ReserveCTA />
    </>
  );
}
