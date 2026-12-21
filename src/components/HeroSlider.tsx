"use client";

import { useEffect, useRef, useState } from "react";

export type HeroSlide = { type: "image"; src: string } | { type: "video"; src: string; poster?: string; zoom?: boolean; codec?: string };

/**
 * 첫 화면 배경. 사진과 영상을 차례로 보여 줍니다.
 * 영상은 끝까지 재생된 뒤 다음으로 넘어가고, 사진은 6초씩 보여 줍니다.
 * 모든 방문자에게 자동으로 재생되며, 오른쪽 아래 버튼으로 멈추거나 다시 틀 수 있습니다.
 */
export default function HeroSlider({ slides: allSlides, label }: { slides: HeroSlide[]; label: string }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  // 이 기기에서 재생할 수 없는 영상(예: H.265)은 빼고 보여 줍니다.
  const [skip, setSkip] = useState<string[]>([]);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const slides = allSlides.filter((s) => !skip.includes(s.src));

  useEffect(() => {
    const test = document.createElement("video");
    const bad = allSlides
      .filter((s) => s.type === "video" && s.codec && !test.canPlayType(`video/mp4; codecs="${s.codec}"`))
      .map((s) => s.src);
    if (bad.length) setSkip((prev) => [...new Set([...prev, ...bad])]);
  }, [allSlides]);

  const dropSlide = (src: string) => {
    setSkip((prev) => (prev.includes(src) ? prev : [...prev, src]));
    setI(0);
  };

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
      if (n === i && playing) {
        v.play().catch((err: unknown) => {
          // 기기가 자동 재생을 막으면(저전력 모드 등) 재생 버튼을 보여 줍니다.
          if (err instanceof DOMException && err.name === "NotAllowedError") setPlaying(false);
        });
      } else v.pause();
    });
  }, [i, playing, slides.length]);

  // 안전장치: 영상이 실제로 재생되지 않으면(화면이 비면) 다음 배경으로 넘어갑니다.
  useEffect(() => {
    const s = slides[i];
    const v = videos.current[i];
    if (!playing || !s || s.type !== "video" || !v) return;
    const start = v.currentTime;
    const check = (final: boolean) => {
      const moved = v.currentTime > start + 0.2;
      const blank = v.videoWidth === 0 || (v.readyState >= 2 && !moved);
      if (moved && v.videoWidth > 0) return;
      if (final || (v.readyState >= 2 && blank)) dropSlide(s.src);
    };
    const t1 = setTimeout(() => check(false), 4000);
    const t2 = setTimeout(() => check(true), 10000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, playing, slides.length]);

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
              autoPlay={n === 0}
              playsInline
              preload={n === 0 ? "auto" : "metadata"}
              loop={slides.length < 2}
              onEnded={() => go((n + 1) % slides.length)}
              onError={() => dropSlide(s.src)}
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
