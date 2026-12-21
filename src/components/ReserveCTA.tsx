import { contact, photos } from "@/content/site";
import { Button, Container, Eyebrow } from "./ui";

export default function ReserveCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ivory">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photos.reserve} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-35" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/55" />
      <Container className="flex flex-col items-center gap-6 py-28 text-center md:py-32">
        <Eyebrow dark>Reservation</Eyebrow>
        <h2 className="font-display text-[48px] leading-[1.05] font-medium md:text-[72px]">Make an Appointment</h2>
        <p className="text-ivory/80 md:text-[17px]">미리 예약하시면 기다리지 않고 여유 있게 상담받으실 수 있습니다.</p>
        <div className="flex flex-wrap justify-center gap-3 pt-4">
          {contact.naverReservationUrl ? (
            <Button href={contact.naverReservationUrl}>네이버 예약</Button>
          ) : (
            <Button href="/reservation/">상담 예약하기</Button>
          )}
          {contact.kakaoChannelUrl && (
            <Button href={contact.kakaoChannelUrl} variant="outline-light">
              카카오톡 문의
            </Button>
          )}
          {contact.phoneDial && (
            <Button href={`tel:${contact.phoneDial}`} variant="outline-light">
              전화 {contact.phone}
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
