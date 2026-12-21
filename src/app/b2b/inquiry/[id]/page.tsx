import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InquiryViewer from "@/components/inquiry/InquiryViewer";
import { LockIcon } from "@/components/inquiry/fields";
import { Container, PageHero } from "@/components/ui";
import { dbConfigured, q } from "@/lib/db";
import { formatDate, maskCompany } from "@/lib/inquiry";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "비공개 문의", robots: { index: false } };

export default async function InquiryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1 || !dbConfigured()) notFound();
  const row = (await q<{ id: number; created_at: string; company: string }>(`SELECT id, created_at, company FROM inquiries WHERE id = $1`, [id]))[0];
  if (!row) notFound();

  return (
    <>
      <PageHero eyebrow="기업 유니폼 문의" title="Inquiry" />
      <section className="bg-ivory">
        <Container className="flex max-w-[880px] flex-col gap-8 py-16 md:py-20">
          <h2 className="flex flex-wrap items-center gap-3 border-b-2 border-ink pb-5 font-serif text-2xl font-semibold">
            <LockIcon />
            비공개 문의입니다
            <span className="font-sans text-base font-normal text-body">
              · {maskCompany(row.company)} · {formatDate(row.created_at)}
            </span>
          </h2>
          <InquiryViewer id={row.id} />
        </Container>
      </section>
    </>
  );
}
