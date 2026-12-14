import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

// 상위 폴더(홈 디렉터리)의 package-lock.json을 프로젝트 루트로 오인하지 않도록 고정
const projectRoot = __dirname;

/**
 * 이 PC의 내부망 IPv4 주소들 (예: 192.168.x.x).
 * 개발 서버는 기본으로 localhost만 허용해서, 휴대폰이나 다른 PC에서
 * http://192.168.x.x:11001 로 열면 JS가 막혀 버튼(적성검사 등)이 동작하지 않는다.
 * 개발 모드에서만 쓰이는 설정이고 배포된 사이트에는 영향이 없다.
 */
function lanAddresses(): string[] {
  return Object.values(networkInterfaces())
    .flat()
    .filter(
      (net) => net !== undefined && net.family === "IPv4" && !net.internal,
    )
    .map((net) => net!.address);
}

/**
 * GitHub Pages 프로젝트 사이트는 https://아이디.github.io/santa-union/ 처럼 하위 경로에 열린다.
 * 배포 빌드(.github/workflows/deploy.yml)에서만 NEXT_PUBLIC_BASE_PATH=/santa-union 을 넣고,
 * 로컬 개발·테스트는 경로 없이 / 에서 연다.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // 서버 없이 HTML 파일로 내보낸다 (npm run build → out/)
  output: "export",
  basePath,
  // /ko/about → out/ko/about/index.html (GitHub Pages가 폴더 주소를 그대로 열 수 있게)
  trailingSlash: true,
  // 정적 사이트엔 이미지 최적화 서버가 없다. 사진은 미리 줄여 둔 파일을 그대로 쓴다.
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
  allowedDevOrigins: lanAddresses(),
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
