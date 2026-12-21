"use client";

import { useEffect, useRef, useState } from "react";

export type HeroSlide = { type: "image"; src: string } | { type: "video"; src: string; poster: string };

/**
 * 첫 화면 배경. 사진과 영상을 차례로 보여 줍니다.
 * 영상은 끝까지 재생된 뒤 다음으로 넘어가고, 사진은 6초씩 보여 줍니다.
 * '동작 줄이기' 설정이면 자동으로 넘기지 않고 영상 대신 정지 사진을 보여 줍니다.
 */
export default function HeroSlider({ slides, label }: { slides: HeroSlide[]; label: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const next = () => setI((v) => (v + 1) % slides.length);

  // 사진은 6초 뒤 다음으로
  useEffect(() => {
    if (reduced || paused || slides.length < 2) return;
    const s = slides[i];
    if (s.type === "video") return;
    const t = setTimeout(next, 6000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, reduced, paused, slides.length]);

  // 지금 보이는 영상만 처음부터 재생
  useEffect(() => {
    videos.current.forEach((v, n) => {
      if (!v) return;
      if (n === i && !reduced) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [i, reduced]);

  return (
    <>
      {slides.map((s, n) => {
        const cls = `absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-[1600ms] ease-out ${
          n === i ? "opacity-100" : "opacity-0"
        }`;
        if (s.type === "video" && !reduced) {
          return (
            <video
              key={s.src}
              ref={(el) => {
                videos.current[n] = el;
              }}
              className={cls}
              src={s.src}
              poster={s.poster}
              muted
              playsInline
              preload={n === 0 ? "auto" : "metadata"}
              loop={slides.length < 2 || paused}
              onEnded={() => !paused && next()}
              aria-hidden="true"
            />
          );
        }
        const src = s.type === "video" ? s.poster : s.src;
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s.src} src={src} alt={n === i ? label : ""} aria-hidden={n !== i} className={cls} />
        );
      })}
      {slides.length > 1 && (
        <div className="absolute right-6 bottom-8 z-10 flex items-center gap-3 md:right-10">
          {slides.map((s, n) => (
            <button
              key={s.src}
              type="button"
              onClick={() => {
                setI(n);
                setPaused(true);
              }}
              aria-label={`${n + 1}번째 배경 보기`}
              aria-current={n === i}
              className="flex h-11 w-11 items-center justify-center"
            >
              <span className={`block h-[2px] transition-all ${n === i ? "w-9 bg-brass" : "w-5 bg-ivory/50"}`} />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
