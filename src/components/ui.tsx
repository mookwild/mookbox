import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-6 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`text-[13px] tracking-[0.3em] uppercase ${dark ? "text-brass" : "text-brass-deep"}`}>{children}</p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
  center = false,
  dark = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  desc?: ReactNode;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-4 ${center ? "items-center text-center" : ""}`}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2 className="text-3xl font-semibold md:text-[40px]">{title}</h2>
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
    "outline-light": "border border-[#6b7078] text-ivory hover:border-ivory",
    "outline-dark": "border border-ink text-ink hover:bg-ink hover:text-ivory",
    dark: "bg-ink text-ivory font-bold hover:bg-ink-soft",
  }[variant];
  const cls = `inline-flex min-h-12 items-center justify-center px-7 py-3 text-[15px] transition-colors ${styles}`;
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

/** 사진 자리. src가 있으면 사진을, 없으면 회색 자리와 설명을 보여 줍니다. */
export function Photo({
  src,
  label,
  className = "",
  dark = false,
}: {
  src?: string;
  label: string;
  className?: string;
  dark?: boolean;
}) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={label} className={`object-cover ${className}`} />;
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

export function PageHero({ eyebrow, title, desc }: { eyebrow: string; title: ReactNode; desc?: ReactNode }) {
  return (
    <section className="bg-ink text-ivory">
      <Container className="flex flex-col gap-5 py-20 md:py-28">
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <h1 className="text-4xl font-semibold md:text-[56px]">{title}</h1>
        {desc && <p className="max-w-2xl text-base text-body-dark md:text-lg">{desc}</p>}
      </Container>
    </section>
  );
}
