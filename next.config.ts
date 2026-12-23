import type { NextConfig } from "next";

// 질문노트는 public/q 폴더에 있는 파일 그대로 보여 줍니다. 주소: /q
const config: NextConfig = {
  async rewrites() {
    return [{ source: "/q", destination: "/q/index.html" }];
  },
  async headers() {
    const safe = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "X-Robots-Tag", value: "noindex" },
      { key: "Permissions-Policy", value: "camera=(self), geolocation=(), microphone=(self)" },
    ];
    const fresh = { key: "Cache-Control", value: "public, max-age=0, must-revalidate" };
    return [
      { source: "/q", headers: [...safe, fresh] },
      { source: "/q/:path*", headers: safe },
      { source: "/q/pic/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/q/font/:path*.woff2", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/q/sw.js", headers: [fresh, { key: "Service-Worker-Allowed", value: "/q" }] },
    ];
  },
};

export default config;
