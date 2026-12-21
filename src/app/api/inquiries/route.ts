import { NextResponse } from "next/server";
import { dbConfigured, q } from "@/lib/db";
import { hashPassword, looksLikeSpam, validateInquiry } from "@/lib/inquiry";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!dbConfigured()) return NextResponse.json({ error: "문의 게시판이 아직 준비 중입니다." }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  const v = validateInquiry(body);
  if ("error" in v) return NextResponse.json({ error: v.error }, { status: 400 });
  const d = v.data;

  // 스팸으로 보이면 저장하지 않고 성공처럼 응답합니다.
  if (looksLikeSpam(d)) return NextResponse.json({ id: 0 });

  const rows = await q<{ id: number }>(
    `INSERT INTO inquiries (company, contact_name, position, phone, email, industry, headcount, due, message, password_hash)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING id`,
    [d.company, d.contactName, d.position, d.phone, d.email, d.industry, d.headcount, d.due, d.message, hashPassword(d.password)],
  );
  return NextResponse.json({ id: rows[0].id });
}
