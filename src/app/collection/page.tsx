import type { Metadata } from "next";
import ReserveCTA from "@/components/ReserveCTA";
import { Container, PageHero, Photo } from "@/components/ui";
import { collection, photos } from "@/content/site";

export const metadata: Metadata = {
  title: "컬렉션",
  description: "상의원 양복점이 지은 정장, 예복, 셔츠, 코트.",
};

export default function CollectionPage() {
  return (
    <>
      <PageHero eyebrow="Collection" title="Collection" desc="한 분 한 분을 위해 지은 옷들을 소개합니다." photo={photos.blackLabel} />

      <section className="bg-ivory">
        <Container className="py-24 md:py-28">
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-8">
            {collection.map((c, i) => (
              <figure key={c.title} className={`group flex flex-col gap-4 ${i % 3 === 1 ? "md:mt-16" : ""}`}>
                <Photo src={c.photo} label={`${c.title} · ${c.label}`} zoom className="aspect-[3/4] w-full" />
                <figcaption className="flex flex-col gap-1">
                  <span className="text-xs tracking-[0.2em] text-brass-deep uppercase">{c.label}</span>
                  <span className="font-display text-2xl font-medium md:text-3xl">{c.title}</span>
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
