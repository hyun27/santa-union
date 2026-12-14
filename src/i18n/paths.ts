/**
 * 배포 경로(basePath). GitHub Pages에서는 "/santa-union", 로컬에서는 "".
 * next/link·next/image는 알아서 붙이지만, location.replace처럼 직접 주소를 만들 땐 이걸 쓴다.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
