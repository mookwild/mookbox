import type { Metadata } from "next";
import ReserveCTA from "@/components/ReserveCTA";
import { Container, PageHero, Photo } from "@/components/ui";
import { collection } from "@/content/site";

export const metadata: Metadata = {
  title: "컬렉션",
  description: "상의원 양복점이 지은 정장, 예복, 셔츠, 코트.",
};

export default function CollectionPage() {
  return (
    <>
      <PageHero eyebrow="Collection" title="상의원이 지은 옷" desc="한 분 한 분을 위해 지은 옷들을 소개합니다." />

      <section>
        <Container className="py-20 md:py-24">
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
            {collection.map((c) => (
              <figure key={c.title} className="flex flex-col gap-3">
                <Photo src={c.photo} label={`${c.title} 사진`} className="aspect-[3/4] w-full" />
                <figcaption className="flex flex-col gap-1">
                  <span className="text-xs tracking-[0.2em] text-brass-deep uppercase">{c.label}</span>
                  <span className="font-serif text-lg font-semibold">{c.title}</span>
                  <span className="text-sm text-body">{c.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <ReserveCTA />
    </>
  );
}
