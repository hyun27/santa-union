# 산타연합 (Santa Union)

[![Deploy to GitHub Pages](https://github.com/hyun27/santa-union/actions/workflows/deploy.yml/badge.svg)](https://github.com/hyun27/santa-union/actions/workflows/deploy.yml)

> 1년에 하룻밤, 전 세계에 단 한 번의 실수도 없이.

산타클로스가 회장으로 있는 **가상의** 글로벌 물류 기업 "산타연합"의 홈페이지입니다. 진짜 대기업 홈페이지처럼 회사소개·사업영역·인재채용·ESG·IR 말투를 흉내 낸 크리스마스 패러디로, 아이와 어른이 함께 즐길 수 있게 만들었습니다.

**🎄 사이트: https://hyun27.github.io/santa-union/**

_A parody corporate homepage for Santa Claus's (fictional) global logistics company — in Korean and English._

![산타연합 홈 화면](docs/images/home.jpg)

## 사이트 둘러보기

| 메뉴               | 내용                                                                                                              |
| ------------------ | ----------------------------------------------------------------------------------------------------------------- |
| **홈**             | 크리스마스 D-day, 숫자로 보는 산타연합, 회장 인사말, ESG("화석연료 0"), 최신 소식                                 |
| **회사소개**       | 회장 인사말(친필 서명), 엘프 경영진 4인, 1,700년 연혁, 북극 본사 → 5개 대륙 본부 → 195개 국가 지부                |
| **사업영역**       | 선물 R&D·제조, 글로벌 썰매 물류, 착한아이 데이터센터                                                              |
| **인재채용**       | 복지(12/26~1/6 전사 휴무, 핫초코 무제한…), 채용공고, 그리고 **엘프 적성검사** — 다섯 문제로 나에게 맞는 본부 찾기 |
| **자주 묻는 질문** | "굴뚝이 없는 집은 어떻게 하나요?" 등 10가지                                                                       |
| **소원 편지**      | 소원을 쓰면 접수번호가 찍힌 **접수증 이미지**(회장 서명·접수 도장)를 내려받을 수 있습니다                         |

<img src="docs/images/wish-receipt.jpg" alt="소원 편지 접수증 이미지 예시" width="320">

- 한국어·영어 지원. 처음 접속하면 브라우저 언어에 맞춰 이동합니다.
- **개인정보를 저장하지 않습니다.** 서버가 없는 정적 사이트라 소원 편지와 적성검사 답은 방문자의 브라우저 안에서만 처리되고 어디에도 보내지 않습니다.
- 실존 기업·단체와 관계없는 창작물입니다. 산타 회장·엘프 경영진의 인물 사진과 회장 서명은 **Google Gemini로 생성한 이미지**이며, 모두 가상의 인물입니다.

## 기술 스택

Next.js 16 (App Router, 정적 내보내기) · React 19 · TypeScript · Tailwind CSS 4 · Zod · Vitest · Playwright · GitHub Pages

기획 문서: [docs/santa.md](docs/santa.md)

## 라이선스 ☕

**[산타연합 핫초코웨어 라이선스](LICENSE)** — 꿈이 있는 누구나 이 코드를 마음대로 쓰고, 고치고, 나눠도 됩니다. 안내문만 남겨 주세요. 언젠가 만나게 되고 쓸 만했다 싶으면, 개발자에게 핫초코(또는 커피) 한 잔 사 주세요.

단, **인물 사진과 회장 서명은 Google Gemini로 생성한 이미지라 라이선스에서 제외**됩니다(`src/assets/people/`, `src/assets/signature/`, `docs/images/wish-receipt.jpg`). 사이트에서 내려받은 내 소원 편지 접수증은 자유롭게 간직하고 공유해도 됩니다.

---

# 개발 안내

## 시작하기

```bash
nvm use            # Node 22 (.nvmrc). Next.js 16은 Node 20.9 이상 필요
npm install
npm run dev        # http://localhost:11001 → /ko/ 또는 /en/ 으로 자동 이동
```

## 명령어

| 명령               | 하는 일                                                    |
| ------------------ | ---------------------------------------------------------- |
| `npm run dev`      | 개발 서버 http://localhost:11001 (저장하면 바로 반영)      |
| `npm run check`    | **커밋 전 한 번에 확인**: 린트 + 타입 + 포맷 + 단위 테스트 |
| `npm run test:e2e` | 정적 빌드(out/)를 띄워 브라우저로 전체 페이지 확인         |
| `npm run format`   | 코드 포맷 자동 정리                                        |
| `npm run build`    | 배포용 정적 파일 만들기 → `out/`                           |
| `npm start`        | 빌드한 `out/`을 http://localhost:11001 로 열어 보기        |
| `npm test`         | 단위 테스트만                                              |

브라우저 테스트를 처음 돌릴 때는 `npx playwright install chromium`이 한 번 필요합니다.

## 폴더 구조

```
src/
├─ app/[lang]/          페이지 (언어별 경로: /ko/..., /en/...)
│  ├─ layout.tsx        공통 레이아웃 (헤더·푸터·메타데이터)
│  ├─ page.tsx          홈
│  ├─ about/            회사소개
│  ├─ business/         사업영역
│  ├─ careers/          인재채용
│  ├─ faq/              자주 묻는 질문
│  └─ wish/             소원 편지
├─ app/(entry)/         첫 화면(/) → 브라우저 언어에 맞춰 /ko/·/en/으로 이동
├─ app/global-not-found.tsx  없는 주소용 404 (out/404.html)
├─ components/          공통 컴포넌트 (헤더, 푸터, 언어 전환 등)
├─ i18n/                언어 설정·감지·문구 불러오기
└─ messages/            문구 사전 (ko.json, en.json)
tests/unit/             단위 테스트 (Vitest)
e2e/                    브라우저 테스트 (Playwright)
```

## 자주 하는 작업

**문구 수정·추가**: `src/messages/ko.json`과 `en.json`을 **둘 다** 고칩니다. 한쪽에만 키가 있으면 `npm test`가 실패해서 번역 누락을 알려줍니다.

**페이지 추가** (예: 인재채용 `/careers`):

1. `src/app/[lang]/careers/page.tsx` 생성
2. `src/messages/*.json`에 `careers` 문구와 `nav.careers` 추가
3. 메뉴에 노출하려면 `src/components/nav-items.ts`에 한 줄 추가
4. `e2e/smoke.spec.ts`의 `PAGES`에 `"/careers"` 추가

**브랜드 색·글꼴**: `src/app/globals.css`의 `@theme` (`santa-red`, `ivory`, `gold`, `ink`). Tailwind 클래스로 `bg-santa-red`, `text-gold`처럼 씁니다.

## 소원 편지

서버가 없는 정적 사이트라 편지는 **어디에도 보내거나 저장하지 않습니다.** 브라우저 안에서만 처리합니다.

- 닉네임·소원을 검사(전화번호·이메일·링크 거부)한 뒤 접수번호 `SU-2026-XXXXXX`를 만들어 접수증을 보여 줍니다.
- **접수증 이미지로 저장**: 1080×1350 PNG(회장 서명·접수 도장 포함)를 내려받습니다. 그리는 코드는 `src/components/wish/receipt-image.ts`.
- 새로고침하면 화면의 편지는 사라집니다. 그래서 이미지 저장을 안내합니다.

## 배포 (GitHub Pages)

주소: https://hyun27.github.io/santa-union/

`main`에 push하면 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)이 검사(`npm run check`) → 빌드 → 배포를 자동으로 합니다. 진행 상황은 저장소의 **Actions** 탭에서 봅니다. (저장소 **Settings > Pages**의 Source는 **GitHub Actions**로 설정되어 있습니다.)

- 사이트가 `/santa-union/` 아래에 열리기 때문에 배포 빌드에서만 `NEXT_PUBLIC_BASE_PATH`를 넣습니다(워크플로가 저장소 이름에 맞춰 자동으로 넣음). 로컬에서 똑같이 확인하려면 `NEXT_PUBLIC_BASE_PATH=/santa-union npm run build`.
- 링크는 `next/link`, 이미지는 `import`한 파일을 쓰면 경로가 자동으로 맞춰집니다. `<a href="/ko">`처럼 직접 주소를 쓰면 배포 사이트에서 깨지니 주의하세요.

## 이미지

인물 사진(산타·엘프 경영진)과 회장 서명은 **Google Gemini로 생성한 이미지**입니다. 코드와 달리 라이선스 대상이 아니니 이 사이트 밖에서는 쓰지 않습니다([LICENSE](LICENSE) 참고).

- 원본(PNG, 장당 약 8MB): `images/` — 용량 때문에 저장소에는 올리지 않습니다(`.gitignore`).
- README 스크린샷: `docs/images/`
- 사이트용 축소본(JPG 960×1280, 장당 약 180KB): `src/assets/people/`
- 회장 서명: `images/santa_sign.png` → `src/assets/signature/santa-claus.png` (흰 배경을 투명하게, 잉크색 #1c1a17, 가로 720px). 다시 만들 때:
  ```bash
  python3 -c "
  from PIL import Image, ImageOps
  a = ImageOps.invert(Image.open('images/santa_sign.png').convert('L')).point(lambda v: 0 if v < 40 else min(255, int((v-40)*255/180)))
  x0, y0, x1, y1 = a.getbbox(); a = a.crop((x0-20, y0-20, x1+20, y1+20))
  out = Image.new('RGBA', a.size, (28,26,23,255)); out.putalpha(a)
  out.resize((720, round(a.height*720/a.width)), Image.LANCZOS).save('src/assets/signature/santa-claus.png', optimize=True)
  "
  ```
- 사진과 인물 연결: `src/components/people.ts`, 이름·직함·소개 문구: `messages/*.json`의 `people`

원본을 바꿨다면 축소본과 얼굴 크롭(`faces/`)도 다시 만들어 주세요. 얼굴이 원 안에서 어긋나면 크롭 좌표를 조정하세요:

```bash
python3 -c "
from PIL import Image
for src, dst in [('santa','santa'),('elf_1','elf-1'),('elf_2','elf-2'),('elf_3','elf-3'),('elf_4','elf-4')]:
    im = Image.open(f'images/{src}.png').convert('RGB')
    im.resize((960,1280), Image.LANCZOS).save(f'src/assets/people/{dst}.jpg', quality=85, optimize=True, progressive=True)
    k = im.width / 960  # 얼굴 크롭: 960 기준 (240,58)-(720,538)
    im.crop(tuple(round(v*k) for v in (240,58,720,538))).resize((480,480), Image.LANCZOS).save(f'src/assets/people/faces/{dst}.jpg', quality=88, optimize=True, progressive=True)
"
```
