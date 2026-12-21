import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminConfigured, checkAdminPassword, makeAdminCookieValue } from "@/lib/inquiry";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!adminConfigured()) {
    return NextResponse.json({ error: "관리자 비밀번호(ADMIN_PASSWORD)가 아직 설정되지 않았습니다." }, { status: 503 });
  }
  let password = "";
  try {
    password = String((await req.json()).password ?? "");
  } catch {
    /* 빈 비밀번호 */
  }
  if (!checkAdminPassword(password)) {
    await new Promise((res) => setTimeout(res, 600));
    return NextResponse.json({ error: "비밀번호가 맞지 않습니다." }, { status: 403 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, makeAdminCookieValue(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}
