import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="bg-ink text-ivory">
      <Container className="flex flex-col items-start gap-6 py-32">
        <p className="text-sm tracking-[0.3em] text-brass">404</p>
        <h1 className="text-4xl font-semibold">찾으시는 페이지가 없습니다</h1>
        <p className="text-body-dark">주소가 바뀌었거나 삭제된 페이지입니다.</p>
        <Button href="/">홈으로 가기</Button>
      </Container>
    </section>
  );
}
