import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, Photo } from "@/components/ui";
import { journal } from "@/content/site";

export const metadata: Metadata = {
  title: "저널",
  description: "맞춤 정장을 고르고, 입고, 관리하는 이야기.",
};

export default function JournalPage() {
  return (
    <>
      <PageHero eyebrow="Journal" title="Journal" desc="맞춤 정장을 고르고, 입고, 오래 관리하는 법을 나눕니다." />
      <section className="bg-ivory">
        <Container className="flex flex-col gap-16 py-24 md:py-28">
          {journal.map((post, i) => (
            <Link
              key={post.slug}
              href={`/journal/${post.slug}/`}
              className="group grid items-center gap-8 border-b border-line pb-16 last:border-0 md:grid-cols-2 md:gap-14"
            >
              <Photo src={post.photo} label={post.title} zoom className={`aspect-[4/3] w-full ${i % 2 ? "md:order-2" : ""}`} />
              <div className="flex flex-col gap-4">
                <time dateTime={post.date} className="text-xs tracking-[0.2em] text-brass-deep">
                  {post.date.replaceAll("-", ".")}
                </time>
                <h2 className="font-serif text-2xl leading-snug font-semibold group-hover:text-brass-deep md:text-3xl">{post.title}</h2>
                <p className="text-body md:text-[17px]">{post.excerpt}</p>
                <span className="pt-2 text-sm font-bold tracking-wide">읽어 보기 →</span>
              </div>
            </Link>
          ))}
        </Container>
      </section>
    </>
  );
}
