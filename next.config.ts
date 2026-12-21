import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 문의 게시판(데이터베이스)을 쓰기 위해 서버 기능을 켭니다. 나머지 페이지는 그대로 미리 만들어 둡니다.
  trailingSlash: true,
  images: { unoptimized: true },
  // 로컬 테스트용 메모리 데이터베이스. 실제 사이트(Vercel)에서는 Neon을 씁니다.
  serverExternalPackages: ["@electric-sql/pglite"],
};

export default nextConfig;
