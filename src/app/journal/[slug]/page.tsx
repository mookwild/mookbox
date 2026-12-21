import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReserveCTA from "@/components/ReserveCTA";
import { Container, Eyebrow } from "@/components/ui";
import { journal } from "@/content/site";

export function generateStaticParams() {
  return journal.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = journal.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function JournalPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = journal.find((p) => p.slug === slug);
  if (!post) notFound();
  const others = journal.filter((p) => p.slug !== slug);

  return (
    <>
      <article>
        <header className="bg-ink text-ivory">
          <Container className="flex max-w-[800px] flex-col gap-5 py-20 md:py-24">
            <Eyebrow dark>Journal</Eyebrow>
            <h1 className="text-3xl font-semibold md:text-5xl">{post.title}</h1>
            <time dateTime={post.date} className="text-sm text-body-dark">
              {post.date.replaceAll("-", ".")}
            </time>
          </Container>
        </header>
        <Container className="max-w-[1000px] pt-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.photo} alt="" className="aspect-[16/9] w-full object-cover" />
        </Container>
        <Container className="flex max-w-[800px] flex-col gap-8 py-14 text-[17px] text-body md:py-16 md:text-lg">
          {post.body.map((block, i) => (
            <section key={i} className="flex flex-col gap-3">
              {block.heading && <h2 className="text-2xl font-semibold text-ink">{block.heading}</h2>}
              <p className="leading-[1.9]">{block.text}</p>
            </section>
          ))}
        </Container>
      </article>

      <section className="border-t border-line">
        <Container className="flex max-w-[800px] flex-col gap-4 py-14">
          <p className="text-sm font-bold text-brass-deep">다른 글</p>
          {others.map((p) => (
            <Link key={p.slug} href={`/journal/${p.slug}/`} className="font-serif text-xl font-semibold hover:text-brass-deep">
              {p.title} →
            </Link>
          ))}
        </Container>
      </section>

      <ReserveCTA />
    </>
  );
}
