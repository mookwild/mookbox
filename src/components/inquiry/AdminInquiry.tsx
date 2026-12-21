"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { StatusBadge, inputCls } from "./fields";

export type AdminRow = {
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

export default function AdminInquiry({ row, statuses }: { row: AdminRow; statuses: readonly string[] }) {
  const router = useRouter();
  const [status, setStatus] = useState(row.status);
  const [answer, setAnswer] = useState(row.answer ?? "");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    setMsg("");
    const res = await fetch(`/api/admin/inquiries/${row.id}/`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, answer }),
    });
    setBusy(false);
    if (res.ok) {
      setMsg("저장했습니다.");
      router.refresh();
    } else {
      const d = await res.json().catch(() => ({}));
      setMsg(d.error || "저장하지 못했습니다.");
    }
  }

  async function remove() {
    if (!window.confirm(`${row.id}번 문의(${row.company})를 삭제할까요? 되돌릴 수 없습니다.`)) return;
    setBusy(true);
    const res = await fetch(`/api/admin/inquiries/${row.id}/`, { method: "DELETE" });
    setBusy(false);
    if (res.ok) router.refresh();
    else setMsg("삭제하지 못했습니다.");
  }

  return (
    <details className="group border-b border-line">
      <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-5 md:grid-cols-[56px_1.2fr_1fr_110px_80px] [&::-webkit-details-marker]:hidden">
        <span className="hidden text-sm text-body md:block">{row.id}</span>
        <span className="font-bold">
          {row.company}
          <span className="ml-2 text-sm font-normal text-body">
            {row.contactName}
            {row.position ? ` ${row.position}` : ""}
          </span>
        </span>
        <span className="col-start-1 text-sm text-body md:col-start-auto">
          {row.industry || "업종 미선택"} · {row.headcount || "인원 미정"}
        </span>
        <span className="hidden text-sm text-body md:block">{row.date}</span>
        <span className="col-start-2 row-span-2 row-start-1 md:col-start-auto md:row-span-1 md:row-start-auto">
          <StatusBadge status={row.status} />
        </span>
      </summary>

      <div className="grid gap-8 bg-sand/60 p-6 md:grid-cols-2 md:p-8">
        <div className="flex flex-col gap-4">
          <dl className="grid gap-2 text-[15px]">
            {(
              [
                ["연락처", row.phone],
                ["이메일", row.email],
                ["희망 납기", row.due],
                ["접수일", row.date],
              ] as [string, string | null][]
            )
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k} className="flex gap-3">
                  <dt className="w-20 shrink-0 text-body">{k}</dt>
                  <dd className="break-all">
                    {k === "연락처" ? (
                      <a href={`tel:${v}`} className="underline underline-offset-4">
                        {v}
                      </a>
                    ) : k === "이메일" ? (
                      <a href={`mailto:${v}`} className="underline underline-offset-4">
                        {v}
                      </a>
                    ) : (
                      v
                    )}
                  </dd>
                </div>
              ))}
          </dl>
          <p className="bg-ivory p-5 whitespace-pre-line">{row.message}</p>
        </div>

        <div className="flex flex-col gap-4">
          <label htmlFor={`st-${row.id}`} className="text-sm font-bold">
            진행 상태
          </label>
          <select id={`st-${row.id}`} value={status} onChange={(e) => setStatus(e.target.value)} className={inputCls}>
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <label htmlFor={`an-${row.id}`} className="text-sm font-bold">
            답변 <span className="font-normal text-body">(작성자가 비밀번호로 볼 수 있어요)</span>
          </label>
          <textarea id={`an-${row.id}`} value={answer} onChange={(e) => setAnswer(e.target.value)} rows={6} className={`${inputCls} resize-y`} />
          {row.answeredAt && <p className="text-xs text-body">마지막 답변 {row.answeredAt}</p>}
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={save} disabled={busy} className="inline-flex min-h-11 items-center bg-ink px-6 font-bold text-ivory disabled:opacity-60">
              저장
            </button>
            <button type="button" onClick={remove} disabled={busy} className="inline-flex min-h-11 items-center border border-[#a11d1d] px-5 text-[#a11d1d] hover:bg-[#a11d1d] hover:text-ivory">
              삭제
            </button>
            {msg && (
              <span role="status" className="text-sm font-bold">
                {msg}
              </span>
            )}
          </div>
        </div>
      </div>
    </details>
  );
}
