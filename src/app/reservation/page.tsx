import type { Metadata } from "next";
import { Button, Container, PageHero, Photo } from "@/components/ui";
import { contact, photos } from "@/content/site";

export const metadata: Metadata = {
  title: "예약 · 오시는 길",
  description: "상의원 양복점 상담 예약 방법과 위치, 영업시간 안내.",
};

export default function ReservationPage() {
  const ways = [
    { href: contact.naverReservationUrl, label: "네이버 예약", desc: "원하는 날짜와 시간을 바로 고를 수 있습니다." },
    { href: contact.kakaoChatUrl, label: "카카오톡 문의", desc: "궁금한 점을 1:1 채팅으로 편하게 물어보세요.", qr: contact.kakaoQr },
    { href: contact.phoneDial ? `tel:${contact.phoneDial}` : "", label: `전화 ${contact.phone}`, desc: "영업시간 중 바로 상담하실 수 있습니다." },
    { href: `mailto:${contact.email}`, label: "이메일", desc: contact.email },
  ];

  return (
    <>
      <PageHero
        eyebrow="상담 예약"
        title="Reservation"
        photo={photos.reserve}
        desc="상담과 채촌에는 시간이 걸립니다. 미리 예약하시면 기다리지 않고 여유 있게 상담받으실 수 있습니다."
      />

      <section>
        <Container className="grid gap-6 py-20 sm:grid-cols-2 md:py-24 lg:grid-cols-4">
          {ways.map((w) => (
            <div key={w.label} className="flex flex-col justify-between gap-6 border-t-2 border-ink bg-sand p-6">
              <div className="flex flex-col gap-2">
                <h2 className="font-serif text-xl font-semibold">{w.label}</h2>
                <p className="text-sm break-all text-body">{w.desc}</p>
                {"qr" in w && w.qr && (
                  <div className="mt-2 hidden items-center gap-3 md:flex">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={w.qr} alt="카카오톡 채널 시우 상의원 양복점 QR 코드" width={96} height={96} className="h-24 w-24 bg-white p-1" />
                    <span className="text-xs leading-relaxed text-body">휴대폰 카메라로
                      <br />
                      스캔하세요
                    </span>
                  </div>
                )}
              </div>
              {w.href ? (
                <Button href={w.href} variant="dark">
                  바로가기
                </Button>
              ) : (
                <p className="text-sm text-body">[연결할 주소를 입력하세요]</p>
              )}
            </div>
          ))}
        </Container>
      </section>

      <section id="visit" className="bg-sand">
        <Container className="grid gap-12 py-20 md:grid-cols-[1fr_1.4fr] md:py-24">
          <div className="flex flex-col gap-7">
            <h2 className="text-3xl font-semibold md:text-[40px]">오시는 길</h2>
            <dl className="flex flex-col gap-5 md:text-[17px]">
              {[
                ["주소", contact.address],
                ["영업시간", [...contact.hours, contact.closed].join("\n")],
                ["교통", contact.transit],
                ["주차", contact.parking],
              ].filter(([, v]) => v).map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm font-bold text-brass-deep">{k}</dt>
                  <dd className="whitespace-pre-line">{v}</dd>
                </div>
              ))}
            </dl>
            {contact.naverMapUrl && (
              <div>
                <Button href={contact.naverMapUrl} variant="outline-dark">
                  네이버 지도에서 보기
                </Button>
              </div>
            )}
          </div>
          <Photo src={photos.store} label="매장 외관 또는 지도 이미지" className="aspect-[16/10] w-full" />
        </Container>
      </section>
    </>
  );
}
