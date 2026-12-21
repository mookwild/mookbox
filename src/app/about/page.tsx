import type { Metadata } from "next";
import ReserveCTA from "@/components/ReserveCTA";
import { Container, Eyebrow, PageHero, Photo } from "@/components/ui";
import { photos, process, tailor } from "@/content/site";

export const metadata: Metadata = {
  title: "브랜드",
  description: "조선 왕실의 옷을 짓던 관청, 상의원의 이름을 이어받은 맞춤 양복점 이야기.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="왕의 옷을 짓던 이름"
        desc="상의원(尙衣院)은 조선 시대 왕실의 의복을 만들고 관리하던 관청이었습니다. 그 이름을 빌린 만큼, 한 벌의 옷에 들이는 정성만큼은 타협하지 않습니다."
      />

      <section>
        <Container className="grid items-center gap-12 py-24 md:grid-cols-2 md:gap-16">
          <Photo src={photos.workshop} label="작업실 사진" className="aspect-[4/5] w-full" />
          <div className="flex flex-col gap-6 text-body md:text-[17px]">
            <Eyebrow>Philosophy</Eyebrow>
            <h2 className="text-3xl font-semibold text-ink md:text-[40px]">입는 사람에게서 시작합니다</h2>
            <p>
              기성복은 평균적인 몸에 맞춰 만들어집니다. 하지만 사람의 몸은 어깨 높이도, 팔 길이도, 서 있는 자세도 모두
              다릅니다. 상의원은 그 차이를 읽는 데서 시작합니다.
            </p>
            <p>
              어디에 입을 옷인지, 어떤 하루를 보내는 분인지 먼저 듣습니다. 그다음 원단과 디자인을 고르고, 치수를 재고,
              가봉을 거쳐 한 벌을 완성합니다. 처음 입는 순간보다 오래 입었을 때 더 편안한 옷을 목표로 합니다.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-sand">
        <Container className="grid items-center gap-12 py-24 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <div className="flex flex-col gap-5 md:order-2">
            <Eyebrow>Master Tailor</Eyebrow>
            <h2 className="text-3xl font-semibold md:text-[40px]">대표 재단사 {tailor.name}</h2>
            <p className="text-body md:text-[17px]">
              {tailor.years}년 동안 옷을 지어 왔습니다. {tailor.intro}
            </p>
          </div>
          <Photo src={photos.tailor} label="대표 재단사 사진" className="aspect-square w-full md:order-1" />
        </Container>
      </section>

      <section>
        <Container className="flex flex-col gap-10 py-24">
          <h2 className="text-3xl font-semibold md:text-[40px]">맞춤 과정</h2>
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

      <ReserveCTA />
    </>
  );
}
