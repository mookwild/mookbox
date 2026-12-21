"use client";

import { useEffect, useState } from "react";

/** 첫 화면 사진이 천천히 바뀌는 슬라이드. '동작 줄이기' 설정이면 자동으로 넘기지 않습니다. */
export default function HeroSlider({ images, label }: { images: string[]; label: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || paused || images.length < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % images.length), 6000);
    return () => clearInterval(t);
  }, [images.length, paused]);

  return (
    <>
      {images.map((src, n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt={n === i ? label : ""}
          aria-hidden={n !== i}
          className={`absolute inset-0 -z-20 h-full w-full object-cover transition-[opacity,transform] duration-[1600ms] ease-out ${
            n === i ? "scale-100 opacity-100" : "scale-105 opacity-0"
          }`}
        />
      ))}
      {images.length > 1 && (
        <div className="absolute right-6 bottom-8 z-10 flex items-center gap-3 md:right-10">
          {images.map((src, n) => (
            <button
              key={src}
              type="button"
              onClick={() => {
                setI(n);
                setPaused(true);
              }}
              aria-label={`${n + 1}번째 사진 보기`}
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
