import type { Metadata } from "next";
import ReserveCTA from "@/components/ReserveCTA";
import { Container, Eyebrow, PageHero, Photo, SectionHeading } from "@/components/ui";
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
        title="Our Story"
        photo={photos.workshop}
        desc="상의원(尙衣院)은 조선 시대 왕실의 의복을 만들고 관리하던 관청이었습니다. 그 이름을 빌린 만큼, 한 벌의 옷에 들이는 정성만큼은 타협하지 않습니다."
      />

      <section className="grid bg-ivory md:grid-cols-2">
        <div className="flex items-center px-6 py-20 md:px-16 lg:px-24">
          <div className="flex max-w-[500px] flex-col gap-6 text-body md:text-[17px]">
            <Eyebrow>Philosophy</Eyebrow>
            <h2 className="font-serif text-[32px] leading-[1.35] font-semibold text-ink md:text-[42px]">
              입는 사람에게서
              <br />
              시작합니다
            </h2>
            <p>
              기성복은 평균적인 몸에 맞춰 만들어집니다. 하지만 사람의 몸은 어깨 높이도, 팔 길이도, 서 있는 자세도 모두
              다릅니다. 상의원은 그 차이를 읽는 데서 시작합니다.
            </p>
            <p>
              어디에 입을 옷인지, 어떤 하루를 보내는 분인지 먼저 듣습니다. 그다음 원단과 디자인을 고르고, 치수를 재고,
              가봉을 거쳐 한 벌을 완성합니다. 처음 입는 순간보다 오래 입었을 때 더 편안한 옷을 목표로 합니다.
            </p>
          </div>
        </div>
        <Photo src={photos.story} label="재단사의 손바느질" className="aspect-[4/5] md:aspect-auto md:min-h-[680px]" />
      </section>

      <section className="bg-sand">
        <Container className="grid items-center gap-12 py-28 md:grid-cols-[1fr_1.2fr] md:gap-20">
          <Photo src={photos.tailorPortrait} label="대표 재단사 사진" className="aspect-[4/5] w-full" />
          <div className="flex flex-col gap-6">
            <Eyebrow>Master Tailor</Eyebrow>
            <h2 className="font-serif text-[32px] font-semibold md:text-[42px]">대표 재단사 {tailor.name}</h2>
            <p className="text-body md:text-[17px]">
              {tailor.years}년 동안 옷을 지어 왔습니다. {tailor.intro}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-ink text-ivory">
        <Container className="flex flex-col gap-16 py-28">
          <SectionHeading eyebrow="Process" title="The Making" sub="맞춤 과정" dark />
          <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="flex flex-col gap-4 border-t border-line-dark pt-8">
                <p className="font-display text-6xl font-medium text-brass">{p.step}</p>
                <h3 className="font-serif text-2xl font-semibold">{p.title}</h3>
                <p className="text-body-dark">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ReserveCTA />
    </>
  );
}
