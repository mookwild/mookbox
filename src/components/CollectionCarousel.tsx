"use client";

import { useRef } from "react";
import { collection } from "@/content/site";

/** 옆으로 넘기는 컬렉션 (손가락으로 밀거나 화살표 버튼) */
export default function CollectionCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector("figure");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 300) + 24), behavior: "smooth" });
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-end gap-2">
        {[
          { d: -1, label: "이전 컬렉션", path: "M15 6l-6 6 6 6" },
          { d: 1, label: "다음 컬렉션", path: "M9 6l6 6-6 6" },
        ].map((b) => (
          <button
            key={b.d}
            type="button"
            onClick={() => move(b.d)}
            aria-label={b.label}
            className="flex h-12 w-12 items-center justify-center border border-ink transition-colors hover:bg-ink hover:text-ivory"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d={b.path} />
            </svg>
          </button>
        ))}
      </div>
      <div
        ref={ref}
        tabIndex={0}
        aria-label="컬렉션 목록"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-4 [scrollbar-width:none] md:-mx-10 md:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {collection.map((c) => (
          <figure key={c.title} className="group flex w-[78%] shrink-0 snap-start flex-col gap-4 sm:w-[44%] lg:w-[31%]">
            <div className="aspect-[3/4] overflow-hidden bg-stone">
              {c.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={c.photo}
                  alt={`${c.title} · ${c.label}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-[#5a5650]">{c.title} 사진</div>
              )}
            </div>
            <figcaption className="flex items-baseline justify-between gap-4">
              <span className="font-display text-2xl font-medium">{c.title}</span>
              <span className="text-xs tracking-[0.2em] text-brass-deep uppercase">{c.label}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
