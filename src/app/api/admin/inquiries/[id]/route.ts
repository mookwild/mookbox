import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { q } from "@/lib/db";
import { ADMIN_COOKIE, STATUSES, isAdminCookie } from "@/lib/inquiry";

export const dynamic = "force-dynamic";

async function guard() {
  const jar = await cookies();
  return isAdminCookie(jar.get(ADMIN_COOKIE)?.value);
}

function parseId(id: string) {
  const n = Number(id);
  return Number.isInteger(n) && n > 0 ? n : null;
}

/** 상태 변경과 답변 저장 */
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await guard())) return NextResponse.json({ error: "다시 로그인해 주세요." }, { status: 401 });
  const id = parseId((await params).id);
  if (!id) return NextResponse.json({ error: "글을 찾을 수 없습니다." }, { status: 404 });

  const body = (await req.json().catch(() => ({}))) as { status?: string; answer?: string };
  const status = STATUSES.includes(body.status as (typeof STATUSES)[number]) ? body.status! : "접수";
  const answer = typeof body.answer === "string" ? body.answer.trim().slice(0, 5000) : "";

  await q(
    `UPDATE inquiries
       SET status = $1,
           answer = NULLIF($2, ''),
           answered_at = CASE WHEN NULLIF($2, '') IS NULL THEN NULL
                              WHEN answer IS DISTINCT FROM NULLIF($2, '') THEN now()
                              ELSE answered_at END
     WHERE id = $3`,
    [status, answer, id],
  );
  return NextResponse.json({ ok: true });
}

/** 글 삭제 */
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await guard())) return NextResponse.json({ error: "다시 로그인해 주세요." }, { status: 401 });
  const id = parseId((await params).id);
  if (!id) return NextResponse.json({ error: "글을 찾을 수 없습니다." }, { status: 404 });
  await q(`DELETE FROM inquiries WHERE id = $1`, [id]);
  return NextResponse.json({ ok: true });
}
