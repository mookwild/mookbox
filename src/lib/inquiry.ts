import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export const INDUSTRIES = ["카지노", "호텔", "예식장 · 웨딩홀", "파인다이닝 · 바", "골프장 · 리조트", "기업 단체", "방송 · 공연", "기타"];
export const HEADCOUNTS = ["10명 미만", "10–30명", "30–50명", "50–100명", "100명 이상", "미정"];
export const STATUSES = ["접수", "상담중", "완료"] as const;

export type InquiryInput = {
  company: string;
  contactName: string;
  position: string;
  phone: string;
  email: string;
  industry: string;
  headcount: string;
  due: string;
  message: string;
  password: string;
  consent: boolean;
  website?: string; // 스팸 방지용 숨김 칸
  startedAt?: number;
};

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** 입력값 확인. 문제가 있으면 안내 문구를, 없으면 정리된 값을 돌려줍니다. */
export function validateInquiry(raw: Record<string, unknown>): { error: string } | { data: InquiryInput } {
  const data: InquiryInput = {
    company: clean(raw.company, 100),
    contactName: clean(raw.contactName, 50),
    position: clean(raw.position, 50),
    phone: clean(raw.phone, 30),
    email: clean(raw.email, 100),
    industry: clean(raw.industry, 30),
    headcount: clean(raw.headcount, 30),
    due: clean(raw.due, 50),
    message: clean(raw.message, 3000),
    password: typeof raw.password === "string" ? raw.password : "",
    consent: raw.consent === true,
    website: clean(raw.website, 200),
    startedAt: typeof raw.startedAt === "number" ? raw.startedAt : undefined,
  };
  if (!data.company) return { error: "회사명을 입력해 주세요." };
  if (!data.contactName) return { error: "담당자 성함을 입력해 주세요." };
  if (!/^[0-9+\-\s()]{8,30}$/.test(data.phone)) return { error: "연락처를 숫자로 정확히 입력해 주세요." };
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return { error: "이메일 형식을 확인해 주세요." };
  if (data.message.length < 5) return { error: "문의 내용을 입력해 주세요." };
  if (data.password.length < 4 || data.password.length > 30) return { error: "비밀번호는 4자 이상으로 정해 주세요." };
  if (!data.consent) return { error: "개인정보 수집·이용에 동의해 주세요." };
  if (data.industry && !INDUSTRIES.includes(data.industry)) data.industry = "기타";
  if (data.headcount && !HEADCOUNTS.includes(data.headcount)) data.headcount = "";
  return { data };
}

/** 스팸으로 보이면 true */
export function looksLikeSpam(d: InquiryInput) {
  if (d.website) return true;
  if (d.startedAt && Date.now() - d.startedAt < 3000) return true;
  return false;
}

export function hashPassword(pw: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(pw, salt, 32).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(pw: string, stored: string) {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const a = Buffer.from(hash, "hex");
  const b = scryptSync(pw, salt, 32);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** 목록에 보이는 회사명: 첫 글자만 남기고 가립니다. */
export function maskCompany(name: string) {
  const chars = Array.from(name.replace(/\s+/g, ""));
  if (chars.length === 0) return "";
  return chars[0] + "○".repeat(Math.min(Math.max(chars.length - 1, 2), 4));
}

export function formatDate(v: unknown) {
  const d = v instanceof Date ? v : new Date(String(v));
  if (Number.isNaN(d.getTime())) return "";
  const p = new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" })
    .formatToParts(d)
    .reduce<Record<string, string>>((acc, x) => ({ ...acc, [x.type]: x.value }), {});
  return `${p.year}.${p.month}.${p.day}`;
}

/* ───── 관리자 ───── */

export const ADMIN_COOKIE = "sgw_admin";

export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

function adminToken() {
  return createHmac("sha256", process.env.ADMIN_PASSWORD || "").update("sanguiwon-admin-v1").digest("hex");
}

export function checkAdminPassword(pw: string) {
  const secret = process.env.ADMIN_PASSWORD || "";
  if (!secret) return false;
  const a = createHmac("sha256", "cmp").update(pw).digest();
  const b = createHmac("sha256", "cmp").update(secret).digest();
  return timingSafeEqual(a, b);
}

export function makeAdminCookieValue() {
  return adminToken();
}

export function isAdminCookie(value: string | undefined) {
  if (!value || !adminConfigured()) return false;
  const a = Buffer.from(value);
  const b = Buffer.from(adminToken());
  return a.length === b.length && timingSafeEqual(a, b);
}
