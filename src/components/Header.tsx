"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ivory/95 text-ink backdrop-blur supports-[backdrop-filter]:bg-ivory/85">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-6 px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap sm:gap-3" aria-label={`${site.name} 홈`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/seal.png" alt="" width={40} height={40} className="h-[34px] w-[34px] sm:h-10 sm:w-10" />
          <span className="flex flex-col gap-1 leading-none">
            <span className="font-serif text-[19px] font-bold tracking-[0.06em] sm:text-[23px]">{site.name}</span>
            <span className="font-display text-[10px] tracking-[0.2em] text-brass-deep sm:text-[10.5px] sm:tracking-[0.22em]">{site.english}</span>
          </span>
        </Link>

        <nav aria-label="주 메뉴" className="hidden items-center gap-7 text-[15px] xl:flex">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap transition-colors hover:text-brass-deep ${active ? "font-bold text-brass-deep" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/reservation/"
            className="inline-flex min-h-11 items-center whitespace-nowrap bg-ink px-5 font-bold text-ivory transition-colors hover:bg-ink-soft"
          >
            상담 예약
          </Link>
        </nav>

        <div className="flex items-center gap-3 xl:hidden">
          <Link href="/reservation/" className="inline-flex min-h-11 items-center whitespace-nowrap bg-ink px-3.5 text-sm font-bold text-ivory">
            상담 예약
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            className="inline-flex h-11 w-11 items-center justify-center"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="모바일 메뉴" className="border-t border-line bg-ivory xl:hidden">
          <ul className="mx-auto flex max-w-[1280px] flex-col px-6 py-3">
            {[...nav, { href: "/faq/", label: "FAQ" }, { href: "/reservation/", label: "예약 · 오시는 길" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="flex min-h-12 items-center border-b border-line text-base">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
