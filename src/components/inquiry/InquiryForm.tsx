"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Field, inputCls } from "./fields";

export default function InquiryForm({ industries, headcounts }: { industries: string[]; headcounts: string[] }) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [doneId, setDoneId] = useState<number | null>(null);
  const startedAt = useRef(0);
  const errorRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (error) errorRef.current?.focus();
  }, [error]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    if (get("password") !== get("password2")) {
      setError("비밀번호 확인이 맞지 않습니다.");
      return;
    }
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/inquiries/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: get("company"),
          contactName: get("contactName"),
          position: get("position"),
          phone: get("phone"),
          email: get("email"),
          industry: get("industry"),
          headcount: get("headcount"),
          due: get("due"),
          message: get("message"),
          password: get("password"),
          consent: f.get("consent") === "on",
          website: get("website"),
          startedAt: startedAt.current,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "등록하지 못했습니다. 잠시 후 다시 시도해 주세요.");
      setDoneId(data.id);
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError(err instanceof Error ? err.message : "등록하지 못했습니다.");
    } finally {
      setSending(false);
    }
  }

  if (doneId !== null) {
    return (
      <div className="flex flex-col items-start gap-5 bg-sand p-8 md:p-12" role="status">
        <p className="font-serif text-2xl font-semibold md:text-3xl">문의가 접수되었습니다</p>
        <p className="text-body md:text-[17px]">
          담당자가 확인 후 남겨 주신 연락처로 연락드리겠습니다. 정해 주신 비밀번호로 목록에서 내 글과 답변을 확인하실 수 있습니다.
        </p>
        {doneId > 0 && <p className="text-sm text-body">접수 번호: {doneId}</p>}
        <Link href="/b2b/inquiry/" className="inline-flex min-h-12 items-center bg-ink px-7 font-bold text-ivory hover:bg-ink-soft">
          문의 목록으로
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-10" noValidate>
      {/* 스팸 방지: 사람에게는 보이지 않는 칸 */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">웹사이트</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset className="flex flex-col gap-6">
        <legend className="mb-6 font-serif text-xl font-semibold">회사 · 담당자 정보</legend>
        <div className="grid gap-6 md:grid-cols-2">
          <Field id="company" label="회사명" required>
            <input id="company" name="company" required maxLength={100} autoComplete="organization" className={inputCls} />
          </Field>
          <Field id="industry" label="업종">
            <select id="industry" name="industry" defaultValue="" className={inputCls}>
              <option value="">선택해 주세요</option>
              {industries.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </Field>
          <Field id="contactName" label="담당자 성함" required>
            <input id="contactName" name="contactName" required maxLength={50} autoComplete="name" className={inputCls} />
          </Field>
          <Field id="position" label="직책">
            <input id="position" name="position" maxLength={50} autoComplete="organization-title" placeholder="예: 총무팀 과장" className={inputCls} />
          </Field>
          <Field id="phone" label="연락처" required>
            <input id="phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" placeholder="010-0000-0000" className={inputCls} />
          </Field>
          <Field id="email" label="이메일">
            <input id="email" name="email" type="email" maxLength={100} autoComplete="email" className={inputCls} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-6">
        <legend className="mb-6 font-serif text-xl font-semibold">문의 내용</legend>
        <div className="grid gap-6 md:grid-cols-2">
          <Field id="headcount" label="예상 인원">
            <select id="headcount" name="headcount" defaultValue="" className={inputCls}>
              <option value="">선택해 주세요</option>
              {headcounts.map((h) => (
                <option key={h}>{h}</option>
              ))}
            </select>
          </Field>
          <Field id="due" label="희망 납기">
            <input id="due" name="due" maxLength={50} placeholder="예: 2027년 3월 초" className={inputCls} />
          </Field>
        </div>
        <Field id="message" label="문의 내용" required hint="필요한 품목, 원하는 이미지, 현재 유니폼의 불편한 점 등을 자유롭게 적어 주세요.">
          <textarea id="message" name="message" required maxLength={3000} rows={7} className={`${inputCls} resize-y`} />
        </Field>
      </fieldset>

      <fieldset className="flex flex-col gap-6">
        <legend className="mb-6 font-serif text-xl font-semibold">글 비밀번호</legend>
        <div className="grid gap-6 md:grid-cols-2">
          <Field id="password" label="비밀번호" required hint="4자 이상. 내 글과 답변을 확인할 때 씁니다.">
            <input id="password" name="password" type="password" required minLength={4} maxLength={30} autoComplete="new-password" className={inputCls} />
          </Field>
          <Field id="password2" label="비밀번호 확인" required>
            <input id="password2" name="password2" type="password" required minLength={4} maxLength={30} autoComplete="new-password" className={inputCls} />
          </Field>
        </div>
      </fieldset>

      <div className="flex flex-col gap-4 bg-sand p-6 text-sm text-body">
        <p className="font-bold text-ink">개인정보 수집 · 이용 안내</p>
        <ul className="flex flex-col gap-1">
          <li>· 수집 항목: 회사명, 담당자 성함, 직책, 연락처, 이메일, 문의 내용</li>
          <li>· 이용 목적: 기업 유니폼 문의 상담과 견적 안내</li>
          <li>· 보관 기간: 상담 종료 후 1년 (요청 시 즉시 삭제)</li>
          <li>· 동의하지 않으실 수 있으나, 이 경우 문의 접수가 어렵습니다.</li>
        </ul>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 font-bold text-ink">
          <input type="checkbox" name="consent" required className="h-5 w-5 accent-[#1b1f24]" />
          개인정보 수집 · 이용에 동의합니다 (필수)
        </label>
        <Link href="/privacy/" className="underline underline-offset-4">
          개인정보처리방침 전문 보기
        </Link>
      </div>

      {error && (
        <p ref={errorRef} tabIndex={-1} role="alert" className="border-l-2 border-[#b22222] pl-4 font-bold text-[#a11d1d]">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex min-h-[52px] items-center bg-ink px-9 font-bold text-ivory hover:bg-ink-soft disabled:opacity-60"
        >
          {sending ? "등록하는 중…" : "문의 등록"}
        </button>
        <Link href="/b2b/inquiry/" className="inline-flex min-h-[52px] items-center border border-ink px-8 hover:bg-ink hover:text-ivory">
          목록으로
        </Link>
      </div>
    </form>
  );
}
