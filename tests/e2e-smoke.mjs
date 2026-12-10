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
  const metrics = await page.locator(".metric-value strong").allTextContents();
  assert.deepEqual(metrics, ["2,045", "8", "1,056", "49"]);
  await page.getByText("北京市规划和自然资源委员会", { exact: true }).first().waitFor();
});

await check("指标卡悬停交互", async () => {
  const cards = page.locator(".metric-card");
  const initial = await cards.nth(0).evaluate((element) => getComputedStyle(element).backgroundColor);
  assert.notEqual(initial, "rgb(169, 34, 37)");

  await cards.nth(0).hover();
  await page.waitForTimeout(300);
  const firstHover = await cards.nth(0).evaluate((element) => getComputedStyle(element).backgroundColor);
  assert.equal(firstHover, "rgb(169, 34, 37)");

  await cards.nth(2).hover();
  await page.waitForTimeout(300);
  const [firstAfter, thirdHover] = await Promise.all([
    cards.nth(0).evaluate((element) => getComputedStyle(element).backgroundColor),
    cards.nth(2).evaluate((element) => getComputedStyle(element).backgroundColor)
  ]);
  assert.notEqual(firstAfter, "rgb(169, 34, 37)");
  assert.equal(thirdHover, "rgb(169, 34, 37)");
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

await check("快捷时段切换", async () => {
  await page.locator('button[data-period="1y"]').click();
  assert.match(await page.locator("#heroRange").innerText(), /2025/);
  assert.equal(await page.locator(".case-card").count(), 3);
  assert.match(await page.locator(".metric-delta").first().innerText(), /2024.*29\.6%/);
  assert.equal(await page.locator("#trendTitle").innerText(), "保护对象存量结构");

  await page.locator('button[data-period="3y"]').click();
  assert.match(await page.locator("#heroRange").innerText(), /2023\s*—\s*2025/);
  assert.equal(await page.locator(".case-card").count(), 5);
  assert.match(await page.locator(".metric-delta").first().innerText(), /2023.*76\.8%/);
  assert.equal(await page.locator("#trendTitle").innerText(), "传统地名保护名录变化");

  await page.locator('button[data-period="5y"]').click();
  assert.match(await page.locator("#heroRange").innerText(), /2021\s*—\s*2025/);
  assert.equal(await page.locator(".case-card").count(), 6);
  assert.match(await page.locator(".metric-delta").first().innerText(), /2022.*242\.0%/);
  assert.match(await page.locator("#rangeCaption").innerText(), /官方快照覆盖 2022—2025/);
});

await check("自定义日期与官方快照", async () => {
  await page.locator("#startDate").fill("2024-01-01");
  await page.locator("#endDate").fill("2024-12-31");
  await page.locator("#applyDate").click();
  assert.equal(await page.locator(".metric-value strong").first().innerText(), "1,578");
  assert.match(await page.locator("#rangeCaption").innerText(), /2024\.12\.31/);
});

await check("非法日期校验", async () => {
  await page.locator("#startDate").fill("2025-01-01");
  await page.locator("#endDate").fill("2024-01-01");
  await page.locator("#applyDate").click();
  assert.equal(await page.locator("#toast").innerText(), "开始日期不能晚于结束日期");
});

await page.reload({ waitUntil: "domcontentloaded" });
await page.waitForTimeout(300);

await check("案例视图与筛选", async () => {
  await page.locator('button[data-period="3y"]').click();
  await page.locator('button[data-scene="cases"]').click();
  await page.locator("#noDataPanel").waitFor();
  assert.equal(await page.locator("#noDataPanel").isVisible(), true);
  assert.equal(await page.locator(".analysis-grid").isVisible(), false);

  await page.locator('button[data-scene="cases"]').click();
  await page.locator(".filter-chip[data-filter='保护更新']").click();
  assert.equal(await page.locator(".case-card").count(), 2);
  await page.locator(".filter-chip[data-filter='文化传播']").click();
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
