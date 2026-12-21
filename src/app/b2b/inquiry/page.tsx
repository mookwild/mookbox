import type { Metadata } from "next";
import Link from "next/link";
import { LockIcon, StatusBadge } from "@/components/inquiry/fields";
import { Container, PageHero } from "@/components/ui";
import { dbConfigured, q } from "@/lib/db";
import { formatDate, maskCompany } from "@/lib/inquiry";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "기업 유니폼 문의",
  description: "기업·단체 유니폼 문의 게시판. 모든 글은 비공개로 접수됩니다.",
};

const PER_PAGE = 15;

type Row = { id: number; created_at: string; company: string; industry: string | null; status: string };

export default async function InquiryListPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const page = Math.max(1, Number((await searchParams).page) || 1);
  let rows: Row[] = [];
  let total = 0;
  let failed = false;

  if (dbConfigured()) {
    try {
      total = Number((await q<{ n: string }>(`SELECT count(*)::text AS n FROM inquiries`))[0]?.n ?? 0);
      rows = await q<Row>(
        `SELECT id, created_at, company, industry, status FROM inquiries ORDER BY id DESC LIMIT $1 OFFSET $2`,
        [PER_PAGE, (page - 1) * PER_PAGE],
      );
    } catch {
      failed = true;
    }
  } else {
    failed = true;
  }
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));

  return (
    <>
      <PageHero eyebrow="기업 유니폼 문의" title="Inquiry" desc="모든 문의는 비공개로 접수되며, 작성자와 상의원 담당자만 볼 수 있습니다." />

      <section className="bg-ivory">
        <Container className="flex flex-col gap-8 py-16 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="text-body">
              전체 <strong className="text-ink">{total}</strong>건
            </p>
            <Link href="/b2b/inquiry/new/" className="inline-flex min-h-12 items-center bg-ink px-7 font-bold text-ivory hover:bg-ink-soft">
              문의 남기기
            </Link>
          </div>

          {failed ? (
            <p className="border-t-2 border-ink py-16 text-center text-body">게시판을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p>
          ) : rows.length === 0 ? (
            <p className="border-t-2 border-ink py-16 text-center text-body">아직 등록된 문의가 없습니다. 첫 문의를 남겨 주세요.</p>
          ) : (
            <ul className="border-t-2 border-ink">
              {rows.map((r) => (
                <li key={r.id}>
                  <Link
                    href={`/b2b/inquiry/${r.id}/`}
                    className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-b border-line py-5 hover:bg-sand/60 md:grid-cols-[64px_1fr_160px_110px_80px] md:px-2"
                  >
                    <span className="hidden text-sm text-body md:block">{r.id}</span>
                    <span className="flex items-center gap-2 font-medium">
                      <LockIcon />
                      비공개 문의입니다
                      <span className="text-sm font-normal text-body">· {maskCompany(r.company)}</span>
                    </span>
                    <span className="col-start-1 row-start-2 text-sm text-body md:col-start-auto md:row-start-auto">
                      {r.industry || "업종 미선택"}
                      <span className="md:hidden"> · {formatDate(r.created_at)}</span>
                    </span>
                    <span className="hidden text-sm text-body md:block">{formatDate(r.created_at)}</span>
                    <span className="row-span-2 md:row-span-1">
                      <StatusBadge status={r.status} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {pages > 1 && (
            <nav aria-label="페이지" className="flex flex-wrap justify-center gap-1">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <Link
                  key={n}
                  href={`/b2b/inquiry/?page=${n}`}
                  aria-current={n === page ? "page" : undefined}
                  className={`flex h-11 w-11 items-center justify-center text-sm ${n === page ? "bg-ink font-bold text-ivory" : "hover:bg-sand"}`}
                >
                  {n}
                </Link>
              ))}
            </nav>
          )}
        </Container>
      </section>
    </>
  );
}
