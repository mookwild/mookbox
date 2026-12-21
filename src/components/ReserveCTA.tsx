import { contact } from "@/content/site";
import { Button, Container } from "./ui";

export default function ReserveCTA() {
  return (
    <section className="bg-ink text-ivory">
      <Container className="flex flex-col items-center gap-5 py-20 text-center md:py-24">
        <h2 className="text-3xl font-semibold md:text-[40px]">상담 예약</h2>
        <p className="text-body-dark md:text-[17px]">미리 예약하시면 기다리지 않고 여유 있게 상담받으실 수 있습니다.</p>
        <div className="flex flex-wrap justify-center gap-3 pt-3">
          {contact.naverReservationUrl ? (
            <Button href={contact.naverReservationUrl}>네이버 예약</Button>
          ) : (
            <Button href="/reservation/">예약 안내 보기</Button>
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
