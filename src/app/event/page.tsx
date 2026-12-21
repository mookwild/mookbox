import type { Metadata } from "next";
import ReserveCTA from "@/components/ReserveCTA";
import { Container, PageHero } from "@/components/ui";
import { events } from "@/content/site";

export const metadata: Metadata = {
  title: "이벤트",
  description: "상의원 양복점의 진행 중인 이벤트와 프로모션.",
};

export default function EventPage() {
  const active = events.filter((e) => e.active);

  return (
    <>
      <PageHero eyebrow="Event" title="진행 중인 이벤트" />
      <section>
        <Container className="py-20 md:py-24">
          {active.length === 0 ? (
            <p className="text-body">지금은 진행 중인 이벤트가 없습니다. 새 소식은 곧 알려 드릴게요.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {active.map((e) => (
                <article key={e.title} className="flex flex-col gap-4 border-t-2 border-ink bg-sand p-8">
                  <p className="text-sm font-bold text-brass-deep">{e.period}</p>
                  <h2 className="text-2xl font-semibold">{e.title}</h2>
                  <p className="text-body">{e.body}</p>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>
      <ReserveCTA />
    </>
  );
}
