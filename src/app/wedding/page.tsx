import type { Metadata } from "next";
import ReserveCTA from "@/components/ReserveCTA";
import { Button, Container, Eyebrow, PageHero, Photo } from "@/components/ui";
import { photos, process, wedding } from "@/content/site";

export const metadata: Metadata = {
  title: "웨딩",
  description: "신랑의 체형과 웨딩 콘셉트에 맞춘 상의원의 맞춤 예복.",
};

export default function WeddingPage() {
  return (
    <>
      <PageHero eyebrow="Wedding" title={wedding.title} desc={wedding.intro} />

      <section>
        <Container className="grid items-center gap-12 py-24 md:grid-cols-2 md:gap-16">
          <Photo src={photos.wedding} label="웨딩 예복 사진" className="aspect-[4/5] w-full" />
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <Eyebrow>Package</Eyebrow>
              <h2 className="text-3xl font-semibold md:text-[40px]">웨딩 패키지 구성</h2>
            </div>
            <ul className="flex flex-col">
              {wedding.includes.map((item) => (
                <li key={item} className="flex items-center gap-3 border-b border-line py-4 md:text-[17px]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-brass-deep" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="bg-sand p-5 text-body">{wedding.timeline}</p>
            <div className="flex flex-wrap gap-3">
              <Button href="/reservation/" variant="dark">
                웨딩 상담 예약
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
          <h2 className="text-2xl font-semibold md:text-3xl">예복이 완성되기까지</h2>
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

      <ReserveCTA />
    </>
  );
}
