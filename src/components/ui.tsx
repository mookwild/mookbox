import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-6 md:px-10 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[13px] tracking-[0.28em] uppercase ${dark ? "text-brass" : "text-brass-deep"}`}>
      <span aria-hidden="true" className={`h-px w-8 ${dark ? "bg-brass" : "bg-brass-deep"}`} />
      {children}
    </p>
  );
}

/** 큰 영문 명조 제목 + 한글 부제 */
export function SectionHeading({
  eyebrow,
  title,
  sub,
  desc,
  center = false,
  dark = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  desc?: ReactNode;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-5 ${center ? "items-center text-center" : ""}`}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2 className="font-display text-[44px] leading-[1.05] font-medium md:text-[64px]">{title}</h2>
      {sub && <p className="font-serif text-xl md:text-2xl">{sub}</p>}
      {desc && <p className={`max-w-2xl text-base md:text-[17px] ${dark ? "text-body-dark" : "text-body"}`}>{desc}</p>}
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "brass" | "outline-light" | "outline-dark" | "dark";
  external?: boolean;
};

export function Button({ href, children, variant = "brass", external }: ButtonProps) {
  const styles = {
    brass: "bg-brass text-ink font-bold hover:bg-[#d6b77f]",
    "outline-light": "border border-ivory/60 text-ivory hover:bg-ivory hover:text-ink",
    "outline-dark": "border border-ink text-ink hover:bg-ink hover:text-ivory",
    dark: "bg-ink text-ivory font-bold hover:bg-ink-soft",
  }[variant];
  const cls = `inline-flex min-h-[52px] items-center justify-center gap-2 px-8 py-3 text-[15px] tracking-wide transition-colors ${styles}`;
  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function TextLink({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 border-b pb-1 text-[15px] font-bold tracking-wide ${
        dark ? "border-brass text-brass" : "border-ink text-ink"
      }`}
    >
      {children}
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

/** 사진. src가 있으면 사진을, 없으면 회색 자리와 설명을 보여 줍니다. */
export function Photo({
  src,
  label,
  className = "",
  dark = false,
  zoom = false,
}: {
  src?: string;
  label: string;
  className?: string;
  dark?: boolean;
  zoom?: boolean;
}) {
  if (src) {
    return (
      <div className={`overflow-hidden ${dark ? "bg-ink-soft" : "bg-stone"} ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={label}
          loading="lazy"
          className={`h-full w-full object-cover ${zoom ? "transition-transform duration-700 group-hover:scale-[1.04]" : ""}`}
        />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`${label} (사진 준비 중)`}
      className={`flex items-center justify-center p-4 text-center text-sm ${
        dark ? "bg-ink-soft text-[#a9a39a]" : "bg-stone text-[#5a5650]"
      } ${className}`}
    >
      {label}
    </div>
  );
}

/** 하위 페이지 상단. 사진이 있으면 사진 위에 제목을 얹습니다. */
export function PageHero({
  eyebrow,
  title,
  desc,
  photo,
}: {
  eyebrow: string;
  title: ReactNode;
  desc?: ReactNode;
  photo?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ivory">
      {photo && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        </>
      )}
      <Container className={`flex flex-col gap-6 ${photo ? "py-28 md:py-40" : "py-20 md:py-28"}`}>
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <h1 className="font-display text-[52px] leading-[1.05] font-medium md:text-[84px]">{title}</h1>
        {desc && <p className="max-w-xl text-base text-body-dark md:text-lg">{desc}</p>}
      </Container>
    </section>
  );
}
