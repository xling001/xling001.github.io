// 本地预览截图：用系统 Edge 渲染构建后的静态站（不参与上线站点构建）。
// 用法：node scripts/preview-shots.mjs [baseUrl] [outDir]
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const base = process.argv[2] ?? "http://127.0.0.1:4399";
const outDir = process.argv[3] ?? path.resolve(".preview-shots");
await mkdir(outDir, { recursive: true });

const edge = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const browser = await chromium.launch({ headless: true, executablePath: edge });

async function shoot(name, url, { width = 1440, height = 1000, scheme = "light", fullPage = false } = {}) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    colorScheme: scheme,
    locale: "zh-CN",
    timezoneId: "Asia/Shanghai",
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  await page.goto(base + url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(outDir, name), fullPage });
  const info = await page.evaluate(() => ({
    title: document.title,
    lang: document.documentElement.lang,
    theme: document.documentElement.dataset.theme,
    h1: document.querySelector("h1")?.innerText,
    bodyFont: getComputedStyle(document.body).fontFamily,
    bg: getComputedStyle(document.body).backgroundColor,
    fg: getComputedStyle(document.body).color,
    notoLoaded: [...document.fonts].filter(f => f.family.includes("Noto") && f.status === "loaded").length,
  }));
  console.log(name, JSON.stringify(info));
  await context.close();
}

const article = "/posts/zhan-you-gong-ju-bu-deng-yu-zi-you/";
await shoot("01_首页_亮色_桌面.png", "/", { width: 1440, height: 1080, scheme: "light" });
await shoot("02_文章页_亮色_桌面.png", article, { width: 1440, height: 1100, scheme: "light" });
await shoot("03_文章页_亮色_往下读.png", article + "#article", { width: 1440, height: 1100, scheme: "light" });
await shoot("04_首页_暗色_桌面.png", "/", { width: 1440, height: 1080, scheme: "dark" });
await shoot("05_文章页_暗色_桌面.png", article, { width: 1440, height: 1100, scheme: "dark" });
await shoot("06_首页_亮色_手机.png", "/", { width: 390, height: 844, scheme: "light" });
await shoot("07_文章页_亮色_手机.png", article, { width: 390, height: 844, scheme: "light" });
await shoot("08_归档页_亮色_桌面.png", "/archives/", { width: 1440, height: 900, scheme: "light" });
await shoot("09_标签页_亮色_桌面.png", "/tags/", { width: 1440, height: 900, scheme: "light" });
await shoot("10_关于页_亮色_桌面.png", "/about/", { width: 1440, height: 900, scheme: "light" });
await shoot("11_搜索页_亮色_桌面.png", "/search/", { width: 1440, height: 900, scheme: "light" });
await shoot("12_404页_亮色_桌面.png", "/404.html", { width: 1440, height: 900, scheme: "light" });

// Bottom of a long article: share row, adjacent-post navigation and footer.
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1, colorScheme: "light", locale: "zh-CN" });
  const page = await context.newPage();
  await page.goto(base + article, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, document.documentElement.scrollHeight);
  });
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(outDir, "03b_文章页_亮色_文末.png") });
  // TOC scroll-spy: bring the third section heading to the reading line.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);
  await page.locator("#article h2").nth(2).evaluate(el => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 180));
  await page.waitForTimeout(650);
  console.log("TOC active:", await page.locator(".toc-rail a[aria-current='location']").allInnerTexts());
  await page.screenshot({ path: path.join(outDir, "03c_文章页_亮色_ScrollSpy.png") });
  await context.close();
}

// Search with a Chinese query.
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, colorScheme: "light", locale: "zh-CN" });
  const page = await context.newPage();
  await page.goto(base + "/search/", { waitUntil: "networkidle" });
  await page.waitForSelector(".pagefind-ui__search-input");
  await page.fill(".pagefind-ui__search-input", "开源");
  await page.waitForSelector(".pagefind-ui__result", { timeout: 10000 });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, "11b_搜索页_搜索开源.png") });
  await context.close();
}

await browser.close();
