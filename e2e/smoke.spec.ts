import { expect, test, type Download } from "@playwright/test";

const PAGES = [
  "",
  "/about",
  "/business",
  "/branches",
  "/esg",
  "/ir",
  "/nice",
  "/careers",
  "/faq",
  "/wish",
  "/rules",
  "/rules/regulations",
  "/rules/regulations/charter",
  "/rules/updates",
  "/rules/notices",
  "/rules/search",
];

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
  const switcher = page.getByRole("button", { name: "언어 선택: 한국어" });
  await expect(switcher).toHaveAttribute("aria-expanded", "false");
  await switcher.click();
  await expect(page.getByRole("link", { name: "한국어" })).toHaveAttribute(
    "aria-current",
    "true",
  );
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en\/about\/$/);
  // 이전 화면은 숨김 상태로 DOM에 남을 수 있어서(Next.js 16), 보이는 제목만 확인
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "1,700 years",
  );
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("button", { name: "Select language: English" }),
  ).toHaveAttribute("aria-expanded", "false");
});

test("언어 목록은 Esc나 바깥을 누르면 닫힌다", async ({ page }) => {
  await page.goto("/ko/rules");
  const switcher = page.getByRole("button", { name: "언어 선택: 한국어" });
  const english = page.getByRole("link", { name: "English" });

  await switcher.click();
  await expect(english).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(english).toBeHidden();
  await expect(switcher).toBeFocused();

  await switcher.click();
  await page.getByRole("heading", { level: 1 }).click();
  await expect(english).toBeHidden();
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
    await page.getByLabel("메뉴", { exact: true }).click();
    await page.getByRole("link", { name: "사업 소개" }).click();
    await expect(page).toHaveURL(/\/ko\/business\/$/);
    // 이동 후 메뉴는 닫힌다
    await expect(
      page.getByRole("link", { name: "소원 편지 접수" }),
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
      page.getByText("전화번호와 이메일은 입력할 수 없습니다."),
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
    await page.getByLabel("닉네임").fill("순록팬");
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
    expect(await pngSize(download)).toEqual({ width: 1080, height: 1350 });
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
    const answer = page.getByText("주소지를 맡은 지역구 산타가 담당합니다", {
      exact: false,
    });
    await expect(answer).toBeHidden();
    await page.getByText("우리 집은 누가 담당하나요?").click();
    await expect(answer).toBeVisible();
    await page.getByRole("link", { name: /지부 안내 보기/ }).click();
    await expect(page).toHaveURL(/\/ko\/branches\/$/);
  });
});

/** 다운로드한 PNG의 가로·세로 크기 */
async function pngSize(download: Download) {
  const stream = await download.createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of stream) chunks.push(chunk as Buffer);
  const png = Buffer.concat(chunks);
  expect(png.subarray(1, 4).toString()).toBe("PNG");
  return { width: png.readUInt32BE(16), height: png.readUInt32BE(20) };
}

test.describe("지부 안내", () => {
  test("세계 지도에서 대륙 본부를 고르면 주요 국가 지부를 보여 준다", async ({
    page,
  }) => {
    await page.goto("/ko/branches");
    await expect(page.locator("#tiers li")).toHaveCount(5);
    const map = page.locator("#map");
    await expect(
      map.getByRole("img", { name: "산타연합 세계 지부 지도" }),
    ).toBeVisible();
    await expect(
      map.getByText("대륙 본부 5곳 · 국가 지부 195곳"),
    ).toBeVisible();

    const regions = map.getByRole("group", { name: "대륙 본부 선택" });
    await regions.getByRole("button", { name: "아시아 본부" }).click();
    await expect(
      regions.getByRole("button", { name: "아시아 본부" }),
    ).toHaveAttribute("aria-pressed", "true");
    const detail = map.getByRole("article");
    await expect(
      detail.getByRole("heading", { name: "아시아 본부" }),
    ).toBeVisible();
    await expect(detail).toContainText("국가 지부 46곳");
    await expect(detail).toContainText("싱가포르");
    await expect(detail).toContainText("외 38곳");

    await regions.getByRole("button", { name: "전체" }).click();
    await expect(map.getByRole("article")).toHaveCount(0);
  });

  test("회사소개 연합 구조에서 지부 안내로 갈 수 있다", async ({ page }) => {
    await page.goto("/ko/about#network");
    await page.getByRole("link", { name: /지부 안내 보기/ }).click();
    await expect(page).toHaveURL(/\/ko\/branches\/$/);
  });

  test("주소 변경을 신고하면 접수증이 나오고 이미지로 저장된다", async ({
    page,
  }) => {
    await page.goto("/ko/branches#address");
    await page.getByLabel("닉네임").fill("이사간어린이");
    await page.getByLabel("이전 지역구").selectOption({
      label: "핀란드 지부 · 항구 7지구",
    });
    await page.getByLabel("새 지역구").selectOption({
      label: "호주 지부 · 서핑해변 3지구",
    });
    await page.getByRole("button", { name: "주소 변경 신고하기" }).click();

    await expect(
      page.getByRole("heading", { name: "주소 변경 신고가 접수되었습니다." }),
    ).toBeVisible();
    const receipt = page.getByTestId("address-receipt-number");
    await expect(receipt).toHaveText(/^MV-\d{4}-[2-9A-HJ-NP-Z]{6}$/);
    await expect(
      page.getByText("호주 지부 · 서핑해변 3지구 담당 산타에게 인계됩니다", {
        exact: false,
      }),
    ).toBeVisible();

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "접수증 이미지로 저장" }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe(
      `산타연합-주소변경-${await receipt.textContent()}.png`,
    );
    expect(await pngSize(download)).toEqual({ width: 1080, height: 1350 });

    await page.getByRole("button", { name: "다시 신고하기" }).click();
    await expect(page.getByLabel("닉네임")).toHaveValue("");
  });

  test("같은 지역구를 고르면 이유를 알려준다", async ({ page }) => {
    await page.goto("/en/branches#address");
    await page.getByLabel("Nickname").fill("MovingKid");
    for (const label of ["Previous district", "New district"]) {
      await page.getByLabel(label).selectOption({
        label: "Kenya Branch · Waterhole District",
      });
    }
    await page.getByRole("button", { name: "File Address Change" }).click();
    await expect(
      page.getByText("The previous and new districts are the same."),
    ).toBeVisible();
    await expect(page.getByLabel("New district")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });
});

test.describe("규정집", () => {
  test("메인 메뉴에는 없고 바닥글에서 들어간다", async ({ page }) => {
    await page.goto("/ko");
    await expect(
      page.getByRole("banner").getByRole("link", { name: "규정집" }),
    ).toHaveCount(0);
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "규정집" })
      .click();
    await expect(page).toHaveURL(/\/ko\/rules\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "산타연합 규정집" }),
    ).toBeVisible();
  });

  test("분류 트리에서 규정을 열면 조문과 제재 등급표가 나온다", async ({
    page,
  }) => {
    await page.goto("/ko/rules/regulations");
    await page
      .getByRole("navigation", { name: "규정 분류" })
      .getByRole("link", { name: /행위 기준 및 제재 규정/ })
      .click();
    await expect(page).toHaveURL(/\/ko\/rules\/regulations\/conduct\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "행위 기준 및 제재 규정" }),
    ).toBeVisible();
    await expect(
      page.getByRole("table", { name: "제재 등급" }).getByRole("row"),
    ).toHaveCount(6);
    await expect(page.getByText("<신설 2025. 12. 1.>")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "부칙 <2025. 12. 1.>" }),
    ).toBeVisible();
  });

  test("첫 화면에서 검색하면 조문으로 이동할 수 있다", async ({ page }) => {
    await page.goto("/ko/rules");
    await page.getByLabel("규정 검색").fill("트렁크");
    await page.getByRole("button", { name: "검색", exact: true }).click();
    await expect(page).toHaveURL(/\/ko\/rules\/search\/\?q=/);
    await expect(page.getByTestId("rule-search-summary")).toHaveText(
      "'트렁크' 검색 결과 2건",
    );
    await page.getByRole("link", { name: /제4조 \(주소 갱신\)/ }).click();
    await expect(page).toHaveURL(/\/regulations\/delivery\/#article-4$/);
    await expect(page.locator("#article-4")).toBeInViewport();
  });

  test("검색 범위를 규정명으로 좁히고, 검색어가 없으면 가나다순 목록", async ({
    page,
  }) => {
    await page.goto("/ko/rules/search?q=블랙리스트&scope=title");
    await expect(page.getByTestId("rule-search-summary")).toHaveText(
      "'블랙리스트' 검색 결과 1건",
    );
    await expect(page.getByLabel("검색 범위")).toHaveValue("title");

    await page.goto("/ko/rules/search");
    await expect(
      page
        .getByRole("region", { name: "가나다순 규정 목록" })
        .getByRole("listitem")
        .first(),
    ).toContainText("배송 수단 및 순록 은퇴 지침");
  });

  test("최신 제·개정정보에 폐지된 규정도 나온다", async ({ page }) => {
    await page.goto("/ko/rules/updates");
    await expect(page.getByText("총 10개의 게시물")).toBeVisible();
    const repealed = page.getByRole("row", { name: /순록 비행 근무 규정/ });
    await expect(repealed).toContainText("폐지");
    await expect(repealed.getByRole("link")).toHaveCount(0);
  });

  test("블랙리스트 조회는 언제나 등재 기록 없음", async ({ page }) => {
    await page.goto("/ko/rules#blacklist");
    await page.getByRole("button", { name: "조회하기" }).click();
    await expect(page.getByText("닉네임을 적어 주세요.")).toBeVisible();

    await page.getByLabel("닉네임").fill("말썽꾸러기");
    await page.getByRole("button", { name: "조회하기" }).click();
    await expect(page.getByTestId("blacklist-result")).toHaveText(
      "등재 기록 없음",
    );
    await expect(
      page.getByText('"말썽꾸러기" 님은 블랙리스트에 없습니다.', {
        exact: false,
      }),
    ).toBeVisible();
  });

  test("FAQ의 나이 질문에서 수령 자격 조항으로 이동한다", async ({ page }) => {
    await page.goto("/ko/faq");
    await page.getByText("몇 살까지 선물을 받을 수 있나요?").click();
    await page.getByRole("link", { name: /수령 자격 보기/ }).click();
    await expect(page).toHaveURL(
      /\/ko\/rules\/regulations\/eligibility\/#article-3$/,
    );
    await expect(page.locator("#article-3")).toBeInViewport();
  });
});

test.describe("머리글 메뉴", () => {
  test("하위 메뉴는 평소에 숨어 있다가 키보드로 들어가면 펼쳐진다", async ({
    page,
  }) => {
    await page.goto("/ko");
    const nav = page.getByRole("navigation", { name: "주 메뉴" });
    const faq = nav.getByRole("link", { name: "자주 묻는 질문" });
    await expect(faq).toBeHidden();
    await nav.getByRole("link", { name: "고객센터" }).focus();
    await expect(faq).toBeVisible();
  });

  test("하위 메뉴를 누르면 마우스가 그대로 있어도 닫힌다", async ({ page }) => {
    await page.goto("/ko");
    const nav = page.getByRole("navigation", { name: "주 메뉴" });
    await nav.getByRole("link", { name: "회사소개" }).hover();
    const ir = nav.getByRole("link", { name: "투자정보" });
    await ir.click();
    await expect(page).toHaveURL(/\/ko\/ir\/$/);
    // 마우스는 아직 하위 메뉴 위에 있다
    await expect(ir).toBeHidden();

    // 그룹 밖으로 나갔다가 다시 올리면 또 열린다
    await page.mouse.move(10, 400);
    await nav.getByRole("link", { name: "회사소개" }).hover();
    await expect(ir).toBeVisible();
  });

  test("모바일 메뉴에서 같은 페이지의 #링크를 눌러도 닫힌다", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto("/ko/careers");
    await page.getByLabel("메뉴", { exact: true }).click();
    const menu = page.locator("header details nav");
    await menu.getByRole("link", { name: "엘프 적성검사" }).click();
    await expect(page).toHaveURL(/#quiz$/);
    await expect(menu).toBeHidden();
  });

  test("모바일 메뉴는 그룹별로 보여 준다", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto("/ko");
    await page.getByLabel("메뉴", { exact: true }).click();
    const menu = page.locator("header details nav");
    await expect(menu.getByText("고객센터", { exact: true })).toBeVisible();
    await menu.getByRole("link", { name: "착한아이 지수 조회" }).click();
    await expect(page).toHaveURL(/\/ko\/nice\/$/);
  });
});

test.describe("착한아이 지수", () => {
  test("모든 질문에 답해야 조회되고, 결과를 확인서로 저장한다", async ({
    page,
  }) => {
    await page.goto("/ko/business#nicelist");
    await page.getByRole("link", { name: /착한아이 지수 조회하기/ }).click();
    await expect(page).toHaveURL(/\/ko\/nice\/$/);

    await page.getByLabel("닉네임").fill("눈사람");
    const questions = page.locator("#check fieldset");
    await expect(questions).toHaveCount(7);
    await questions.first().getByText("자주 했어요").click();
    await page.getByRole("button", { name: "지수 조회하기" }).click();
    await expect(page.getByText("남은 질문: 6개")).toBeVisible();

    for (let i = 1; i < 7; i++) {
      const answer = i === 3 ? "아직이에요" : "자주 했어요";
      await questions.nth(i).getByText(answer).click();
    }
    await page.getByRole("button", { name: "지수 조회하기" }).click();

    // 70 + 자주 6개×4 + 솔직함 가산점 2
    await expect(page.getByTestId("nice-index")).toHaveText("96점");
    await expect(page.getByText("반짝반짝")).toBeVisible();
    await expect(page.getByText("솔직함 가산점 +2점")).toBeVisible();
    await expect(
      page.getByText("간식이 두 개 있는 날, 하나를 건네 보세요."),
    ).toBeVisible();

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "확인서 이미지로 저장" }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(
      /^산타연합-착한아이지수-NQ-\d{4}-[2-9A-HJ-NP-Z]{6}\.png$/,
    );
    expect(await pngSize(download)).toEqual({ width: 1080, height: 1350 });

    await page.getByRole("button", { name: "다시 조회하기" }).click();
    await expect(
      page.getByRole("button", { name: "지수 조회하기" }),
    ).toBeVisible();
  });

  test("실명 대신 연락처를 적으면 막는다", async ({ page }) => {
    await page.goto("/en/nice");
    await page.getByLabel("Nickname").fill("010-1234-5678");
    await page.getByRole("button", { name: "Check My Index" }).click();
    await expect(
      page.getByText("Phone numbers and email addresses can't be entered."),
    ).toBeVisible();
  });
});

test.describe("지속가능경영 · 투자정보", () => {
  test("회사소개 메뉴 아래에 있고, 홈의 ESG 배너에서 들어간다", async ({
    page,
  }) => {
    await page.goto("/ko");
    const nav = page.getByRole("navigation", { name: "주 메뉴" });
    await nav.getByRole("link", { name: "회사소개" }).hover();
    await expect(nav.getByRole("link", { name: "지속가능경영" })).toBeVisible();
    await nav.getByRole("link", { name: "투자정보" }).click();
    await expect(page).toHaveURL(/\/ko\/ir\/$/);
    await expect(nav.getByRole("link", { name: "회사소개" })).toHaveAttribute(
      "aria-current",
      "true",
    );

    await page.goto("/ko");

    await page.getByRole("link", { name: /지속가능경영 자세히 보기/ }).click();
    await expect(page).toHaveURL(/\/ko\/esg\/$/);
    await expect(
      page.getByRole("table", { name: "이사회 구성" }).getByRole("row"),
    ).toHaveCount(4);
    await expect(
      page.getByRole("row", { name: /어린이 개인정보 수집/ }),
    ).toContainText("0건");
  });

  test("배송 실적 차트는 값을 보여 주고 표로도 볼 수 있다", async ({
    page,
  }) => {
    await page.goto("/ko/ir");
    const bar = page.getByRole("listitem", { name: /^2026: 22\.0억 개/ });
    await bar.hover();
    await expect(bar.getByRole("tooltip")).toBeVisible();

    await page.getByText("표로 보기").click();
    await expect(
      page.getByRole("row", { name: /2026 \(잠정\)/ }),
    ).toContainText("22.0");

    await page.getByRole("link", { name: "블랙리스트 운영 세칙 개정" }).click();
    await expect(page).toHaveURL(/\/ko\/rules\/regulations\/blacklist\/$/);
  });
});

test.describe("시즌 일정", () => {
  const BEFORE = new Date(2026, 11, 16, 12);
  const RESULTS_DAY = new Date(2026, 11, 26, 12);

  test("배송 전에는 잠정 실적 발표 콘텐츠가 보이지 않는다", async ({
    page,
  }) => {
    await page.clock.setFixedTime(BEFORE);
    await page.goto("/ko");
    await expect(page.getByText("D-8")).toBeVisible();
    await expect(page.getByText(/2026 시즌 배송 완료…/)).toHaveCount(0);

    await page.goto("/ko/ir");
    await expect(page.getByText("배송 예정 선물")).toBeVisible();
    await expect(page.getByText(/2026 시즌 잠정 배송 실적/)).toHaveCount(0);
  });

  test("12월 26일이 되면 배송 완료와 잠정 실적이 저절로 공개된다", async ({
    page,
  }) => {
    await page.clock.setFixedTime(RESULTS_DAY);
    await page.goto("/ko");
    await expect(
      page.getByText("2026 시즌 배송 완료 · 다음 배송까지"),
    ).toBeVisible();
    await expect(page.getByText("D-363")).toBeVisible();
    const news = page.locator("section", {
      has: page.getByRole("heading", { name: "최신 소식" }),
    });
    await expect(news.getByRole("listitem")).toHaveCount(3);
    await expect(news.getByRole("listitem").first()).toContainText(
      "2026 시즌 배송 완료",
    );

    await page.goto("/ko/ir");
    await expect(page.getByText("배송 완료 선물")).toBeVisible();
    await expect(
      page.getByText("잠정 실적 · 2026년 12월 26일 발표"),
    ).toBeVisible();
    await expect(
      page.getByRole("cell", { name: /2026 시즌 잠정 배송 실적/ }),
    ).toBeVisible();
    const calendar = page.locator("ol", { hasText: "2026-12-24" });
    await expect(calendar.getByText("완료")).toHaveCount(1);
  });

  test("12월 25일부터 보내는 소원 편지는 다음 해 시즌으로 접수된다", async ({
    page,
  }) => {
    await page.clock.setFixedTime(RESULTS_DAY);
    await page.goto("/ko/wish");
    await expect(
      page.getByText("지금 보내는 편지는 2027 시즌으로 접수됩니다."),
    ).toBeVisible();
    await page.getByLabel("닉네임").fill("늦은어린이");
    await page.getByLabel("소원").fill("내년에는 일찍 쓸게요.");
    await page.getByRole("button", { name: "소원 편지 보내기" }).click();
    await expect(page.getByTestId("receipt-number")).toHaveText(/^SU-2027-/);
  });

  test("접수 기간에는 그해 시즌 마감일을 알린다", async ({ page }) => {
    await page.clock.setFixedTime(BEFORE);
    await page.goto("/en/wish");
    await expect(
      page.getByText("Now accepting 2026 season letters"),
    ).toBeVisible();
  });

  test("새해에는 착한아이 지수와 ESG 보고서 문구도 바뀐다", async ({
    page,
  }) => {
    await page.clock.setFixedTime(new Date(2027, 0, 5, 12));
    await page.goto("/ko/esg");
    await expect(
      page.getByText(/2027년 1월 2일 정기 이사회에서 승인되었습니다/),
    ).toBeVisible();

    await page.goto("/ko/nice");
    await page.getByLabel("닉네임").fill("새해");
    const questions = page.locator("#check fieldset");
    for (let i = 0; i < 7; i++) {
      await questions.nth(i).getByText("가끔 했어요").click();
    }
    await page.getByRole("button", { name: "지수 조회하기" }).click();
    await expect(
      page.getByRole("heading", { name: "새해 님의 2027 착한아이 지수" }),
    ).toBeVisible();
  });
});
