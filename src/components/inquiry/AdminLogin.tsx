"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { inputCls } from "./fields";

export function AdminLogin({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(configured ? "" : "관리자 비밀번호(ADMIN_PASSWORD)가 아직 설정되지 않았습니다. Vercel 설정에서 넣어 주세요.");

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/login/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: pw }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      setError(data.error || "로그인하지 못했습니다.");
      return;
    }
    setPw("");
    router.refresh();
  }

  return (
    <form onSubmit={login} className="flex max-w-sm flex-col gap-4">
      <label htmlFor="admin-pw" className="font-bold">
        관리자 비밀번호
      </label>
      <input id="admin-pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" className={inputCls} required />
      {error && (
        <p role="alert" className="font-bold text-[#a11d1d]">
          {error}
        </p>
      )}
      <button type="submit" disabled={busy || !configured} className="inline-flex min-h-12 items-center justify-center bg-ink px-8 font-bold text-ivory disabled:opacity-60">
        {busy ? "확인 중…" : "로그인"}
      </button>
    </form>
  );
}

export function AdminLogout() {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        await fetch("/api/admin/login/", { method: "DELETE" });
        router.refresh();
      }}
      className="inline-flex min-h-11 items-center border border-ink px-5 text-sm hover:bg-ink hover:text-ivory"
    >
      로그아웃
    </button>
  );
}
