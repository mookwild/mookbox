import type { Metadata } from "next";
import { cookies } from "next/headers";
import AdminInquiry, { type AdminRow } from "@/components/inquiry/AdminInquiry";
import { AdminLogin, AdminLogout } from "@/components/inquiry/AdminLogin";
import { Container } from "@/components/ui";
import { dbConfigured, q } from "@/lib/db";
import { ADMIN_COOKIE, STATUSES, adminConfigured, formatDate, isAdminCookie } from "@/lib/inquiry";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "관리자", robots: { index: false, follow: false } };

type Row = {
  id: number;
  created_at: string;
  company: string;
  contact_name: string;
  position: string | null;
  phone: string;
  email: string | null;
  industry: string | null;
  headcount: string | null;
  due: string | null;
  message: string;
  status: string;
  answer: string | null;
  answered_at: string | null;
};

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const jar = await cookies();
  const ok = isAdminCookie(jar.get(ADMIN_COOKIE)?.value);

  if (!ok) {
    return (
      <section className="bg-ivory">
        <Container className="flex flex-col gap-8 py-24">
          <h1 className="font-serif text-3xl font-semibold">관리자 로그인</h1>
          <AdminLogin configured={adminConfigured()} />
        </Container>
      </section>
    );
  }

  const filter = (await searchParams).status;
  const where = STATUSES.includes(filter as (typeof STATUSES)[number]) ? filter : undefined;
  let rows: Row[] = [];
  let counts: Record<string, number> = {};
  let error = "";
  if (!dbConfigured()) error = "데이터베이스가 연결되지 않았습니다.";
  else {
    try {
      rows = where
        ? await q<Row>(`SELECT * FROM inquiries WHERE status = $1 ORDER BY id DESC LIMIT 200`, [where])
        : await q<Row>(`SELECT * FROM inquiries ORDER BY id DESC LIMIT 200`);
      const c = await q<{ status: string; n: string }>(`SELECT status, count(*)::text AS n FROM inquiries GROUP BY status`);
      counts = Object.fromEntries(c.map((x) => [x.status, Number(x.n)]));
    } catch {
      error = "문의를 불러오지 못했습니다.";
    }
  }
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  const items: AdminRow[] = rows.map((r) => ({
    id: r.id,
    date: formatDate(r.created_at),
    company: r.company,
    contactName: r.contact_name,
    position: r.position,
    phone: r.phone,
    email: r.email,
    industry: r.industry,
    headcount: r.headcount,
    due: r.due,
    message: r.message,
    status: r.status,
    answer: r.answer,
    answeredAt: r.answered_at ? formatDate(r.answered_at) : null,
  }));

  return (
    <section className="bg-ivory">
      <Container className="flex flex-col gap-8 py-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-serif text-3xl font-semibold">기업 유니폼 문의 관리</h1>
          <AdminLogout />
        </div>

        <nav aria-label="상태별 보기" className="flex flex-wrap gap-2">
          {[["전체", undefined, total] as const, ...STATUSES.map((s) => [s, s, counts[s] ?? 0] as const)].map(([label, value, n]) => (
            <a
              key={label}
              href={value ? `/admin/?status=${encodeURIComponent(value)}` : "/admin/"}
              aria-current={where === value ? "page" : undefined}
              className={`inline-flex min-h-11 items-center px-4 text-sm ${where === value ? "bg-ink font-bold text-ivory" : "border border-line hover:border-ink"}`}
            >
              {label} {n}
            </a>
          ))}
        </nav>

        {error ? (
          <p className="font-bold text-[#a11d1d]">{error}</p>
        ) : items.length === 0 ? (
          <p className="border-t-2 border-ink py-12 text-center text-body">문의가 없습니다.</p>
        ) : (
          <div className="border-t-2 border-ink">
            {items.map((r) => (
              <AdminInquiry key={r.id} row={r} statuses={STATUSES} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
