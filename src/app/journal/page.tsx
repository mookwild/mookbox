import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { journal } from "@/content/site";

export const metadata: Metadata = {
  title: "저널",
  description: "맞춤 정장을 고르고, 입고, 관리하는 이야기.",
};

export default function JournalPage() {
  return (
    <>
      <PageHero eyebrow="Journal" title="맞춤 정장 이야기" desc="고르고, 입고, 오래 관리하는 법을 나눕니다." />
      <section>
        <Container className="py-20 md:py-24">
          <ul className="flex flex-col">
            {journal.map((post) => (
              <li key={post.slug} className="border-b border-line first:border-t-2 first:border-t-ink">
                <Link href={`/journal/${post.slug}/`} className="group flex flex-col gap-2 py-8 md:flex-row md:items-baseline md:gap-10">
                  <time dateTime={post.date} className="shrink-0 text-sm text-brass-deep md:w-28">
                    {post.date.replaceAll("-", ".")}
                  </time>
                  <div className="flex flex-col gap-2">
                    <h2 className="text-2xl font-semibold group-hover:text-brass-deep">{post.title}</h2>
                    <p className="text-body">{post.excerpt}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
