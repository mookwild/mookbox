"use client";

import { useEffect, useRef, useState } from "react";

export type HeroSlide = { type: "image"; src: string } | { type: "video"; src: string; poster?: string; zoom?: boolean };

/**
 * 첫 화면 배경. 사진과 영상을 차례로 보여 줍니다.
 * 영상은 끝까지 재생된 뒤 다음으로 넘어가고, 사진은 6초씩 보여 줍니다.
 * 기기에서 '동작 줄이기(애니메이션 효과 끄기)'를 켠 방문자에게는 멈춘 상태로 시작하고,
 * 재생 버튼으로 직접 틀 수 있습니다.
 */
export default function HeroSlider({ slides, label }: { slides: HeroSlide[]; label: string }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  const next = () => setI((v) => (v + 1) % slides.length);

  // 사진은 6초 뒤 다음으로
  useEffect(() => {
    if (!playing || slides.length < 2 || slides[i].type === "video") return;
    const t = setTimeout(next, 6000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, playing, slides.length]);

  // 지금 보이는 영상만 재생
  useEffect(() => {
    videos.current.forEach((v, n) => {
      if (!v) return;
      if (n === i && playing) v.play().catch(() => {});
      else v.pause();
    });
  }, [i, playing]);

  const go = (n: number) => {
    const v = videos.current[n];
    if (v) v.currentTime = 0;
    setI(n);
  };

  const hasMotion = slides.length > 1 || slides.some((s) => s.type === "video");

  return (
    <>
      {slides.map((s, n) => {
        const cls = `absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-[1600ms] ease-out ${
          n === i ? "opacity-100" : "opacity-0"
        }`;
        if (s.type === "video") {
          return (
            <video
              key={s.src}
              ref={(el) => {
                videos.current[n] = el;
              }}
              className={`${cls} ${s.zoom && n === i ? "hero-zoom" : ""}`}
              style={s.zoom ? { animationPlayState: playing ? "running" : "paused" } : undefined}
              src={s.src}
              poster={s.poster}
              muted
              playsInline
              preload={n === 0 ? "auto" : "metadata"}
              loop={slides.length < 2}
              onEnded={() => go((n + 1) % slides.length)}
              aria-hidden="true"
            />
          );
        }
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s.src} src={s.src} alt={n === i ? label : ""} aria-hidden={n !== i} className={cls} />
        );
      })}

      {hasMotion && (
        <div className="absolute right-6 bottom-8 z-10 flex items-center gap-1 md:right-10">
          {slides.length > 1 &&
            slides.map((s, n) => (
              <button
                key={s.src}
                type="button"
                onClick={() => go(n)}
                aria-label={`${n + 1}번째 배경 보기`}
                aria-current={n === i}
                className="flex h-11 w-11 items-center justify-center"
              >
                <span className={`block h-[2px] transition-all ${n === i ? "w-9 bg-brass" : "w-5 bg-ivory/50"}`} />
              </button>
            ))}
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "배경 일시정지" : "배경 재생"}
            className="ml-2 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/40 text-ivory transition-colors hover:border-ivory hover:bg-ivory/10"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              {playing ? (
                <>
                  <rect x="3" y="2" width="2.6" height="10" />
                  <rect x="8.4" y="2" width="2.6" height="10" />
                </>
              ) : (
                <path d="M4 2l8 5-8 5z" />
              )}
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
