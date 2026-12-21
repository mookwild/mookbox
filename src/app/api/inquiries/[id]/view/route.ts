import { NextResponse } from "next/server";
import { dbConfigured, q } from "@/lib/db";
import { formatDate, verifyPassword } from "@/lib/inquiry";

export const dynamic = "force-dynamic";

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
  password_hash: string;
  status: string;
  answer: string | null;
  answered_at: string | null;
};

/** 작성자가 비밀번호로 자기 글과 답변을 확인합니다. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!dbConfigured()) return NextResponse.json({ error: "문의 게시판이 아직 준비 중입니다." }, { status: 503 });
  const { id } = await params;
  const num = Number(id);
  if (!Number.isInteger(num) || num < 1) return NextResponse.json({ error: "글을 찾을 수 없습니다." }, { status: 404 });

  let password = "";
  try {
    password = String((await req.json()).password ?? "");
  } catch {
    /* 빈 비밀번호로 처리 */
  }

  const rows = await q<Row>(`SELECT * FROM inquiries WHERE id = $1`, [num]);
  const r = rows[0];
  // 글이 없거나 비밀번호가 틀리면 같은 문구로 답합니다.
  if (!r || !verifyPassword(password, r.password_hash)) {
    await new Promise((res) => setTimeout(res, 400));
    return NextResponse.json({ error: "비밀번호가 맞지 않습니다." }, { status: 403 });
  }

  return NextResponse.json({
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
  });
}
