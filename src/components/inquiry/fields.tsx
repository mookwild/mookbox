import type { ReactNode } from "react";

export const inputCls =
  "w-full min-h-12 border border-line bg-ivory px-4 py-3 text-base text-ink placeholder:text-[#8a8378] focus:border-ink focus:outline-none";

export function Field({
  id,
  label,
  required,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-bold">
        {label}
        {required ? <span className="ml-1 text-brass-deep">*</span> : <span className="ml-1.5 font-normal text-body">(선택)</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-body">{hint}</p>}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const cls =
    status === "완료"
      ? "bg-ink text-ivory"
      : status === "상담중"
        ? "border border-brass-deep text-brass-deep"
        : "border border-line text-body";
  return <span className={`inline-flex min-w-[64px] justify-center px-2.5 py-1 text-xs font-bold ${cls}`}>{status}</span>;
}

export function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="shrink-0">
      <rect x="5" y="11" width="14" height="10" rx="1" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}
