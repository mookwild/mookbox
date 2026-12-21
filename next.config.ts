import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 정적 사이트로 내보냅니다. Vercel, Netlify 등 어디에나 올릴 수 있습니다.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
