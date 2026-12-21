"use client";

import Link from "next/link";
import { useState } from "react";
import { StatusBadge, inputCls } from "./fields";

type Detail = {
  id: number;
  date: string;
  company: string;
  contactName: string;
  position: string | null;
  phone: string;
  email: string | null;
  industry: string | null;
  headcount: string | null;
  due: string | null;
  message: string;
  status: string;
  answer: string | null;
  answeredAt: string | null;
};

export default function InquiryViewer({ id }: { id: number }) {
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [d, setD] = useState<Detail | null>(null);

  async function open(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/inquiries/${id}/view/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "확인하지 못했습니다.");
      setD(data);
      setPw("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "확인하지 못했습니다.");
    } finally {
      setBusy(false);
    }
  }

  if (!d) {
    return (
      <form onSubmit={open} className="flex max-w-md flex-col gap-4">
        <label htmlFor="view-pw" className="font-bold">
          글을 쓸 때 정한 비밀번호를 입력해 주세요
        </label>
        <input
          id="view-pw"
          type="password"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          autoComplete="current-password"
          className={inputCls}
          required
        />
        {error && (
          <p role="alert" className="font-bold text-[#a11d1d]">
            {error}
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={busy} className="inline-flex min-h-12 items-center bg-ink px-8 font-bold text-ivory hover:bg-ink-soft disabled:opacity-60">
            {busy ? "확인 중…" : "확인"}
          </button>
          <Link href="/b2b/inquiry/" className="inline-flex min-h-12 items-center border border-ink px-7 hover:bg-ink hover:text-ivory">
            목록으로
          </Link>
        </div>
      </form>
    );
  }

  const rows: [string, string | null][] = [
    ["회사명", d.company],
    ["담당자", [d.contactName, d.position].filter(Boolean).join(" · ")],
    ["연락처", d.phone],
    ["이메일", d.email],
    ["업종", d.industry],
    ["예상 인원", d.headcount],
    ["희망 납기", d.due],
  ];

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap items-center gap-3">
        <StatusBadge status={d.status} />
        <span className="text-sm text-body">접수 {d.date}</span>
      </div>
      <dl className="grid border-t border-ink sm:grid-cols-2 sm:gap-x-10">
        {rows
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k} className="flex gap-4 border-b border-line py-3.5">
              <dt className="w-20 shrink-0 text-sm text-body">{k}</dt>
              <dd className="break-all">{v}</dd>
            </div>
          ))}
      </dl>
      <section className="flex flex-col gap-3">
        <h2 className="font-serif text-xl font-semibold">문의 내용</h2>
        <p className="bg-ivory p-6 whitespace-pre-line">{d.message}</p>
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="font-serif text-xl font-semibold">상의원 답변</h2>
        {d.answer ? (
          <div className="border-l-2 border-brass-deep bg-sand p-6">
            <p className="whitespace-pre-line">{d.answer}</p>
            {d.answeredAt && <p className="mt-4 text-sm text-body">답변일 {d.answeredAt}</p>}
          </div>
        ) : (
          <p className="text-body">아직 답변 전입니다. 담당자가 확인 후 연락드리겠습니다.</p>
        )}
      </section>
      <div>
        <Link href="/b2b/inquiry/" className="inline-flex min-h-12 items-center border border-ink px-7 hover:bg-ink hover:text-ivory">
          목록으로
        </Link>
      </div>
    </div>
  );
}
