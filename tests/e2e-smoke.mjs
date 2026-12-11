import assert from "node:assert/strict";

const playwrightModule = process.env.PLAYWRIGHT_MODULE
  || "file:///C:/Users/2021106/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs";
const { chromium } = await import(playwrightModule);

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.EDGE_PATH || "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  acceptDownloads: true
});
const page = await context.newPage();
page.setDefaultTimeout(10000);
page.setDefaultNavigationTimeout(12000);
const errors = [];
const failedResponses = [];
page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
page.on("console", (message) => {
  if (message.type() === "error") errors.push(`console: ${message.text()}`);
});
page.on("response", (response) => {
  if (response.status() >= 400) failedResponses.push(`${response.status()} ${response.url()}`);
});

const results = [];
const check = async (name, action) => {
  process.stdout.write(`TEST ${name}\n`);
  try {
    await action();
    results.push({ name, status: "PASS" });
    process.stdout.write(`PASS ${name}\n`);
  } catch (error) {
    results.push({ name, status: "FAIL", error: error.message });
    process.stdout.write(`FAIL ${name}: ${error.message}\n`);
  }
};

await page.goto("http://localhost:4173/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(300);

await check("官方指标数据", async () => {
  assert.equal(await page.title(), "北京名城体检 · 官方公开数据 MVP");
  assert.equal(await page.locator(".theme-card").count(), 11);
  assert.equal(await page.locator(".theme-card").filter({ hasText: "世界遗产" }).locator(".theme-value strong").innerText(), "8");
  assert.equal(await page.locator(".theme-card").filter({ hasText: "历史建筑和革命史迹" }).locator(".theme-value strong").innerText(), "1,056");
  assert.equal(await page.locator(".theme-card").filter({ hasText: "历史文化街区、特色地区" }).locator(".theme-value strong").innerText(), "49");
  assert.equal(await page.locator(".summary-section").count(), 0);
  await page.getByText("北京市规划和自然资源委员会", { exact: true }).first().waitFor();
});

await check("分类卡悬停交互", async () => {
  const cards = page.locator(".theme-card");
  await cards.nth(0).scrollIntoViewIfNeeded();
  const initial = await cards.nth(0).evaluate((element) => getComputedStyle(element).backgroundColor);
  assert.notEqual(initial, "rgb(169, 34, 37)");

  await cards.nth(3).hover();
  await page.waitForTimeout(300);
  const [firstAfter, fourthHover] = await Promise.all([
    cards.nth(0).evaluate((element) => getComputedStyle(element).backgroundColor),
    cards.nth(3).evaluate((element) => getComputedStyle(element).backgroundColor)
  ]);
  assert.notEqual(firstAfter, "rgb(169, 34, 37)");
  assert.equal(fourthHover, "rgb(169, 34, 37)");
});

await check("双分类视图", async () => {
  assert.equal(await page.locator(".theme-card").count(), 11);
  assert.equal(await page.locator("#themesTitle").innerText(), "11 类保护对象");
  assert.equal(await page.locator(".classification-rail").count(), 0);
  assert.equal(await page.locator("#detail .classification-tab").count(), 2);
  assert.equal(await page.locator('[data-classification="type"]').getAttribute("aria-pressed"), "true");

  await page.locator('[data-classification="region"]').click();
  assert.equal(await page.locator(".region-map-region").count(), 6);
  assert.equal(await page.locator("#themesTitle").innerText(), "重点区域");
  assert.equal(await page.locator(".region-map-svg").isVisible(), true);
  assert.equal(await page.locator(".region-map-district-base").count(), 1);
  assert.equal(await page.locator('[data-map-mode="cumulative"]').getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator(".analysis-grid").getAttribute("data-trend-view"), "type");

  await page.locator('.region-map-region[data-region-id="old-city"] .region-map-shape').click();
  assert.equal(await page.locator(".case-card").count(), 2);
  assert.match(await page.locator("#caseRegionLabel").innerText(), /老城/);
  assert.equal(await page.locator('[data-classification="region"]').getAttribute("aria-pressed"), "true");

  await page.locator("#caseRegionLabel").click();
  assert.equal(await page.locator(".case-card").count(), 3);
  await page.locator('[data-map-mode="current"]').click();
  assert.equal(await page.locator('[data-map-mode="current"]').getAttribute("aria-pressed"), "true");
  await page.locator('[data-classification="type"]').click();
  assert.equal(await page.locator(".theme-card").count(), 11);
  assert.equal(await page.locator("#themesTitle").innerText(), "11 类保护对象");
});

await check("十五五目标模块", async () => {
  await page.locator("#plan").scrollIntoViewIfNeeded();
  assert.equal(await page.locator(".plan-chart-row").count(), 11);
  assert.match(await page.getByText("2025 基期", { exact: true }).first().textContent(), /2025/);
  assert.match(await page.getByText("2030 目标", { exact: true }).first().textContent(), /2030/);
  assert.match(await page.locator(".plan-source-button").getAttribute("href"), /^https?:\/\//);
  assert.doesNotMatch(await page.locator("#plan").innerText(), /完成率\s*\d/);
  assert.equal(await page.locator(".plan-chart-group").count(), 3);

  await page.locator('[data-plan-filter="growth"]').click();
  assert.equal(await page.locator(".plan-chart-row").count(), 6);
  await page.locator('[data-plan-filter="ratio"]').click();
  assert.equal(await page.locator(".plan-chart-row").count(), 2);
  await page.locator('[data-plan-filter="cumulative"]').click();
  assert.equal(await page.locator(".plan-chart-row").count(), 3);
  await page.locator('[data-plan-filter="all"]').click();
  assert.equal(await page.locator(".plan-chart-row").count(), 11);
});

await check("四年度切换", async () => {
  assert.deepEqual(
    await page.locator(".preset-button").allTextContents(),
    ["2025", "2024", "2023", "2022"]
  );
  const placeNameCard = page.locator(".theme-card").filter({ hasText: "传统胡同、历史街巷和传统地名" });
  await page.locator('button[data-period="2022"]').click();
  assert.match(await page.locator("#heroRange").innerText(), /2022/);
  assert.equal(await placeNameCard.locator(".theme-value strong").innerText(), "598");
  assert.equal(await page.locator(".theme-card").filter({ hasText: "世界遗产" }).locator(".theme-value strong").innerText(), "—");
  assert.match(await page.locator("#selectedYearCoverage").innerText(), /部分快照/);
  assert.equal(await page.locator(".case-card").count(), 2);

  await page.locator('button[data-period="2023"]').click();
  assert.equal(await placeNameCard.locator(".theme-value strong").innerText(), "1,157");
  assert.match(await page.locator("#selectedYearCoverage").innerText(), /完整快照/);
  assert.equal(await page.locator(".case-card").count(), 2);

  await page.locator('button[data-period="2024"]').click();
  assert.equal(await placeNameCard.locator(".theme-value strong").innerText(), "1,578");
  assert.equal(await page.locator(".case-card").count(), 3);

  await page.locator('button[data-period="2025"]').click();
  assert.equal(await placeNameCard.locator(".theme-value strong").innerText(), "2,045");
  assert.equal(await page.locator(".case-card").count(), 3);
  assert.match(await page.locator("#trendTitle").innerText(), /名录总量稳中有增/);
  assert.equal(await page.locator(".change-bar-row").count(), 3);
  assert.equal(await page.locator(".stable-chip").count(), 7);
  assert.match(await page.locator(".change-summary").innerText(), /传统地名是主要增量/);
  assert.match(await page.locator(".change-summary").innerText(), /世界遗产和老字号/);
  assert.equal(await page.locator(".change-bar-row.primary").count(), 1);
});

await check("整体看板双视角", async () => {
  await page.locator('button[data-trend-view="region"]').click();
  assert.equal(await page.locator(".analysis-grid").getAttribute("data-trend-view"), "region");
  assert.match(await page.locator("#trendTitle").innerText(), /重点区域/);
  assert.equal(await page.locator(".region-trend-row").count(), 6);
  assert.equal(await page.locator('[data-classification="type"]').getAttribute("aria-pressed"), "true");

  await page.locator('button[data-trend-view="type"]').click();
  assert.equal(await page.locator(".analysis-grid").getAttribute("data-trend-view"), "type");
  assert.equal(await page.locator(".change-bar-row").count(), 3);
  assert.equal(await page.locator(".trend-detail-item").count(), 11);
  await page.locator(".trend-detail summary").click();
  assert.equal(await page.locator(".trend-detail-item").first().isVisible(), true);
  assert.equal(await page.locator('[data-classification="type"]').getAttribute("aria-pressed"), "true");
});

await page.reload({ waitUntil: "domcontentloaded" });
await page.waitForTimeout(300);

await check("案例视图与筛选", async () => {
  await page.locator('button[data-period="2024"]').click();
  assert.equal(await page.locator(".analysis-grid").isVisible(), true);

  await page.locator(".filter-chip[data-filter='文化传播']").click();
  assert.equal(await page.locator(".case-card").count(), 3);
  await page.locator(".filter-chip[data-filter='全部']").click();
  await page.locator('button[data-period="2025"]').click();
  await page.locator(".filter-chip[data-filter='保护更新']").click();
  assert.equal(await page.locator(".case-card").count(), 2);
  await page.locator(".filter-chip[data-filter='全部']").click();
});

await check("真实案例图片与来源", async () => {
  const cards = page.locator(".case-card");
  await cards.first().scrollIntoViewIfNeeded();
  const image = cards.first().locator(".case-photo");
  await image.waitFor();
  assert.equal(await image.evaluate((element) => element.naturalWidth), 1200);
  assert.match(await cards.first().locator(".scene-caption").innerText(), /图源/);
  await cards.first().click();
  await page.locator("#caseModal").waitFor();
  assert.match(await page.locator("#caseOfficialLink").getAttribute("href"), /^https?:\/\//);
  assert.match(await page.locator("#caseImageSourceLink").getAttribute("href"), /^https?:\/\//);
  await page.locator("[data-close-modal='caseModal']").click();
});

await check("演示模式退出", async () => {
  await page.locator("#presentationButton").click();
  assert.equal(await page.locator("body").evaluate((element) => element.classList.contains("presentation-mode")), true);
  await page.locator("#presentationExitButton").click();
  assert.equal(await page.locator("body").evaluate((element) => element.classList.contains("presentation-mode")), false);
});

await check("PPT 生成、预览与下载", async () => {
  await page.locator('button[data-export="ppt"]').click();
  await page.locator("#generateButton").click();
  await page.getByRole("button", { name: /打开 PPT 预览/ }).waitFor();

  const downloadPromise = page.waitForEvent("download", { timeout: 12000 });
  await page.locator("#downloadResultButton").click();
  const download = await downloadPromise;
  assert.ok(await download.path());
  assert.match(download.suggestedFilename(), /\.pptx$/i);

  await page.getByRole("button", { name: /打开 PPT 预览/ }).click();
  const slideCount = await page.frameLocator("#generatedFrame").locator(".slide").count();
  assert.equal(slideCount, 8);
  await page.locator("[data-close-modal='generatedModal']").click();
  await page.locator("[data-close-modal='exportModal']").click();
});

await check("报告生成与预览", async () => {
  await page.locator('button[data-export="report"]').click();
  await page.locator("#generateButton").click();
  await page.getByRole("button", { name: /打开报告预览/ }).waitFor();
  await page.getByRole("button", { name: /打开报告预览/ }).click();
  await page.frameLocator("#generatedFrame").locator(".page").first().waitFor();
  const pageCount = await page.frameLocator("#generatedFrame").locator(".page").count();
  assert.equal(pageCount, 7);
  await page.locator("[data-close-modal='generatedModal']").click();
  await page.locator("[data-close-modal='exportModal']").click();
});

await check("2022 部分数据导出", async () => {
  await page.locator('button[data-period="2022"]').click();
  await page.locator('button[data-export="report"]').click();
  await page.locator("#generateButton").click();
  await page.getByRole("button", { name: /打开报告预览/ }).waitFor();
  await page.getByRole("button", { name: /打开报告预览/ }).click();
  await page.frameLocator("#generatedFrame").locator(".page").first().waitFor();
  assert.equal(await page.frameLocator("#generatedFrame").locator(".page").count(), 7);
  await page.locator("[data-close-modal='generatedModal']").click();
  await page.locator("[data-close-modal='exportModal']").click();
});

await check("移动端无横向溢出", async () => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForTimeout(300);
  const dimensions = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth
  }));
  assert.ok(dimensions.scrollWidth <= dimensions.clientWidth + 1);
});

console.log(JSON.stringify(results, null, 2));
if (failedResponses.length) console.log(`FAILED_RESPONSES\n${failedResponses.join("\n")}`);
if (errors.length) console.log(`BROWSER_ERRORS\n${errors.join("\n")}`);
const exitCode = failedResponses.length || errors.length || results.some((result) => result.status === "FAIL") ? 1 : 0;
void browser.close();
process.exit(exitCode);
