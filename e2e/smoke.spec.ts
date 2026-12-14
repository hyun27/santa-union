import { expect, test } from "@playwright/test";

const PAGES = ["", "/about", "/business", "/careers", "/faq", "/wish"];

test.describe("언어 자동 이동", () => {
  test("한국어 브라우저로 / 접속 시 /ko/로 이동", async ({ browser }) => {
    const context = await browser.newContext({ locale: "ko-KR" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/ko\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "ko");
    await context.close();
  });

  test("영어 브라우저로 / 접속 시 /en/으로 이동", async ({ browser }) => {
    const context = await browser.newContext({ locale: "en-US" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/en\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await context.close();
  });
});

for (const locale of ["ko", "en"]) {
  for (const path of PAGES) {
    test(`/${locale}${path} 페이지가 열린다`, async ({ page }) => {
      const response = await page.goto(`/${locale}${path}`);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    });
  }
}

test("언어 전환 시 같은 페이지의 다른 언어로 이동", async ({ page }) => {
  await page.goto("/ko/about");
  await page.getByRole("link", { name: "EN", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/about\/$/);
  // 이전 화면은 숨김 상태로 DOM에 남을 수 있어서(Next.js 16), 보이는 제목만 확인
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "1,700 years",
  );
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("없는 페이지는 404", async ({ page }) => {
  const response = await page.goto("/ko/no-such-page");
  expect(response?.status()).toBe(404);
});

test.describe("홈 화면", () => {
  test("주요 섹션이 모두 보인다", async ({ page }) => {
    await page.goto("/ko");
    for (const name of [
      "숫자로 보는 산타연합",
      "사업영역",
      "최신 소식",
      "올해의 소원, 아직 안 보내셨나요?",
    ]) {
      await expect(page.getByRole("heading", { name })).toBeVisible();
    }
  });

  test("12월 14일에는 D-10을 보여준다", async ({ page }) => {
    await page.clock.setFixedTime(new Date(2026, 11, 14, 12));
    await page.goto("/ko");
    await expect(page.getByText("D-10")).toBeVisible();
  });

  test("12월 24일에는 배송 중이라고 보여준다", async ({ page }) => {
    await page.clock.setFixedTime(new Date(2026, 11, 24, 21));
    await page.goto("/en");
    await expect(page.getByText("Delivering worldwide now")).toBeVisible();
  });
});

test.describe("모바일", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("메뉴로 다른 페이지에 갈 수 있다", async ({ page }) => {
    await page.goto("/ko");
    await page.getByLabel("메뉴").click();
    await page.getByRole("link", { name: "사업영역" }).first().click();
    await expect(page).toHaveURL(/\/ko\/business\/$/);
    // 이동 후 메뉴는 닫힌다
    await expect(
      page.getByRole("link", { name: "소원 편지", exact: true }),
    ).toBeHidden();
  });
});

test.describe("회사소개", () => {
  test("인사말·비전·연혁·지부·기업 개요가 모두 보인다", async ({ page }) => {
    await page.goto("/ko/about");
    for (const name of [
      "회장 인사말",
      "비전 · 핵심가치",
      "연혁",
      "연합 구조 · 글로벌 네트워크",
      "기업 개요",
    ]) {
      await expect(page.getByRole("heading", { name })).toBeVisible();
    }
  });

  test("홈의 '인사말 전문 보기'가 인사말 위치로 이동한다", async ({ page }) => {
    await page.goto("/ko");
    await page.getByRole("link", { name: /인사말 전문 보기/ }).click();
    await expect(page).toHaveURL(/\/ko\/about\/#message$/);
    await expect(page.locator("#message")).toBeInViewport();
  });
});

test.describe("사업영역", () => {
  test("세 가지 사업이 모두 보인다", async ({ page }) => {
    await page.goto("/en/business");
    for (const name of [
      "Gift R&D & Manufacturing",
      "Global Sleigh Logistics",
      "Nice-List Data Center",
    ]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
  });

  test("홈 사업 카드가 해당 사업 위치로 이동한다", async ({ page }) => {
    await page.goto("/ko");
    await page.getByRole("link", { name: /착한아이 데이터센터/ }).click();
    await expect(page).toHaveURL(/\/ko\/business\/#nicelist$/);
    await expect(page.locator("#nicelist")).toBeInViewport();
  });
});

test.describe("소원 편지", () => {
  test("편지를 보내면 접수번호가 나온다", async ({ page }) => {
    await page.goto("/ko/wish");
    await page.getByLabel("닉네임").fill("테스트어린이");
    await page.getByLabel("소원").fill("눈썰매를 타고 싶어요. 꼭이요!");
    await page.getByRole("button", { name: "소원 편지 보내기" }).click();

    await expect(
      page.getByRole("heading", { name: "소원 편지가 접수되었습니다." }),
    ).toBeVisible();
    await expect(page.getByTestId("receipt-number")).toHaveText(
      /^SU-\d{4}-[2-9A-HJ-NP-Z]{6}$/,
    );

    await expect(page.getByText("눈썰매를 타고 싶어요. 꼭이요!")).toBeVisible();

    await page.getByRole("button", { name: "한 통 더 쓰기" }).click();
    await expect(page.getByLabel("닉네임")).toHaveValue("");
  });

  test("잘못 입력하면 이유를 알려주고 쓴 내용은 그대로 남는다", async ({
    page,
  }) => {
    await page.goto("/ko/wish");
    await page.getByLabel("닉네임").fill("엄마폰");
    await page.getByLabel("소원").fill("010-1234-5678로 연락 주세요");
    await page.getByRole("button", { name: "소원 편지 보내기" }).click();

    await expect(
      page.getByText("전화번호나 이메일은 적지 말아 주세요", { exact: false }),
    ).toBeVisible();
    await expect(page.getByLabel("소원")).toHaveValue(
      "010-1234-5678로 연락 주세요",
    );
    await expect(page.getByLabel("소원")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  test("접수증을 PNG 이미지로 저장할 수 있다", async ({ page }) => {
    await page.goto("/ko/wish");
    await page.getByLabel("닉네임").fill("루돌프팬");
    await page
      .getByLabel("소원")
      .fill("순록 인형을 받고 싶어요.\n그리고 동생이랑 안 싸울게요!");
    await page.getByRole("button", { name: "소원 편지 보내기" }).click();
    const receipt = await page.getByTestId("receipt-number").textContent();

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "접수증 이미지로 저장" }).click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe(
      `산타연합-소원편지-${receipt}.png`,
    );
    const stream = await download.createReadStream();
    const chunks: Buffer[] = [];
    for await (const chunk of stream) chunks.push(chunk as Buffer);
    const png = Buffer.concat(chunks);
    // PNG 파일 서명 + 1080×1350 크기
    expect(png.subarray(1, 4).toString()).toBe("PNG");
    expect(png.readUInt32BE(16)).toBe(1080);
    expect(png.readUInt32BE(20)).toBe(1350);
  });

  test("영어 페이지에서도 접수된다", async ({ page }) => {
    await page.goto("/en/wish");
    await page.getByLabel("Nickname").fill("NiceKid");
    await page.getByLabel("Your wish").fill("A telescope to see the stars");
    await page.getByRole("button", { name: "Send Wish Letter" }).click();
    await expect(page.getByTestId("receipt-number")).toBeVisible();
  });
});

test("회사소개에 회장과 엘프 경영진 네 명의 사진이 나온다", async ({
  page,
}) => {
  await page.goto("/ko/about");
  await expect(page.getByRole("heading", { name: "경영진" })).toBeVisible();
  for (const name of [
    "산타클로스",
    "알더 틴슬",
    "마렌 앤틀러스",
    "시더 린",
    "로잘린 레저우드",
  ]) {
    const photo = page.getByRole("img", { name: new RegExp(`^${name} ·`) });
    await photo.first().scrollIntoViewIfNeeded();
    await expect(photo.first()).toBeVisible();
  }
});

test("사업영역마다 총괄 엘프가 나온다", async ({ page }) => {
  await page.goto("/en/business");
  for (const [section, name] of [
    ["#workshop", "Alder Tinsel"],
    ["#logistics", "Maren Antlers"],
    ["#nicelist", "Cedar Lin"],
  ]) {
    await expect(page.locator(section).getByText(name)).toBeVisible();
  }
});

test("연합 구조에 대륙 본부 5곳이 나오고 지부 수 합계가 195곳이다", async ({
  page,
}) => {
  await page.goto("/ko/about");
  const regions = page.locator("#network li");
  await expect(regions).toHaveCount(5);
  const counts = await regions.locator(".font-serif").allTextContents();
  expect(counts.reduce((sum, n) => sum + Number(n), 0)).toBe(195);
});

test.describe("인재채용", () => {
  test("장점·하는 일·복리후생·채용 공고가 보인다", async ({ page }) => {
    await page.goto("/ko/careers");
    for (const name of [
      "산타연합에서 일한다는 것",
      "우리는 이런 일을 합니다",
      "인재상",
      "복리후생",
      "채용 중인 포지션",
      "채용 절차",
    ]) {
      await expect(page.getByRole("heading", { name })).toBeVisible();
    }
  });

  test("적성검사 다섯 문제에 모두 순록 답을 고르면 순록 운항 본부", async ({
    page,
  }) => {
    await page.goto("/ko/careers#quiz");
    const reindeerAnswers = [
      "썰매 출발 활주로에서 순록을 배웅한다",
      '"동물들이 너를 좋아해"',
      "순록과 나눠 먹는 당근",
      "밖에서 오래 산책한다",
      "순록 상태부터 확인한다",
    ];
    for (const [i, answer] of reindeerAnswers.entries()) {
      await expect(page.getByText(`문제 ${i + 1} / 5`)).toBeVisible();
      await page.getByRole("button", { name: answer }).click();
    }
    await expect(page.getByTestId("quiz-result")).toHaveText("순록 운항 본부");
    await expect(page.getByText("마렌 앤틀러스").last()).toBeVisible();

    await page.getByRole("button", { name: "다시 검사하기" }).click();
    await expect(page.getByText("문제 1 / 5")).toBeVisible();
  });
});

test.describe("FAQ", () => {
  test("질문을 누르면 답이 펼쳐지고 링크로 이동할 수 있다", async ({
    page,
  }) => {
    await page.goto("/ko/faq");
    const answer = page.getByText("각 나라의 국가 지부 산타가 담당합니다", {
      exact: false,
    });
    await expect(answer).toBeHidden();
    await page.getByText("우리 집은 누가 담당하나요?").click();
    await expect(answer).toBeVisible();
    await page.getByRole("link", { name: /연합 구조 보기/ }).click();
    await expect(page).toHaveURL(/\/ko\/about\/#network$/);
  });
});
