import Link from "next/link";
import { business, contact, site } from "@/content/site";

export default function Footer() {
  const sns = [
    { href: contact.instagramUrl, label: "Instagram" },
    { href: contact.kakaoChannelUrl, label: "카카오톡 채널" },
    { href: contact.naverMapUrl, label: "네이버 지도" },
  ].filter((s) => s.href);

  return (
    <footer className="bg-ink-deep text-[#a9a39a]">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 text-sm md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/seal.png" alt="" width={46} height={46} className="h-[46px] w-[46px] bg-ivory p-[3px]" />
            <p className="flex flex-col gap-1.5 leading-none">
              <span className="font-serif text-[22px] font-bold tracking-[0.06em] text-ivory">{site.name}</span>
              <span className="font-display text-[11px] tracking-[0.22em] text-brass">{site.english}</span>
            </p>
          </div>
          <p>{site.tagline}</p>
          <p className="mt-2 leading-7">
            {contact.address}
            <br />
            전화 {contact.phone} · {contact.email}
            <br />
            대표 {business.owner} · 사업자등록번호 {business.registrationNumber}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-bold text-ivory">바로가기</p>
          <Link href="/reservation/" className="hover:text-ivory">예약 · 오시는 길</Link>
          <Link href="/price/" className="hover:text-ivory">가격 안내</Link>
          <Link href="/wedding/" className="hover:text-ivory">웨딩</Link>
          <Link href="/b2b/" className="hover:text-ivory">기업 유니폼</Link>
          <Link href="/faq/" className="hover:text-ivory">자주 묻는 질문</Link>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-bold text-ivory">안내</p>
          {sns.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
              {s.label}
            </a>
          ))}
          <Link href="/privacy/" className="hover:text-ivory">개인정보처리방침</Link>
          <Link href="/terms/" className="hover:text-ivory">이용약관</Link>
        </div>
      </div>
      <div className="border-t border-line-dark/60">
        <p className="mx-auto max-w-[1200px] px-6 py-5 text-xs">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
