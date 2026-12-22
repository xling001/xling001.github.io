// 本地预览的交互与可读性检查（不参与站点构建）。
// 用法：node scripts/qa-preview.mjs [baseUrl]
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://127.0.0.1:4399";
const edge = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const browser = await chromium.launch({ headless: true, executablePath: edge });
const problems = [];

const ctx = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
  colorScheme: "light",
  locale: "zh-CN",
  timezoneId: "Asia/Shanghai",
});
const page = await ctx.newPage();
page.on("pageerror", e => problems.push(`pageerror: ${e.message}`));
page.on("console", m => {
  if (m.type() === "error") problems.push(`console: ${m.text()}`);
});

const routes = ["/", "/posts/", "/posts/zhan-you-gong-ju-bu-deng-yu-zi-you/", "/posts/ban-zhong-jie-fang/", "/archives/", "/tags/", "/tags/ai-%E7%BB%98%E7%94%BB/", "/about/", "/search/", "/404.html"];
const internalLinks = new Set();
for (const r of routes) {
  const res = await page.goto(base + r, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const info = await page.evaluate(() => {
    const h1 = document.querySelector("h1")?.innerText ?? "";
    const main = document.querySelector("main")?.innerText ?? "";
    const hasEnglishUI = /(?:Recent Posts|Featured|All Posts|On this page|min read|Cite this post|Set in)\b/.test(main);
    const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
    const links = [...document.querySelectorAll("a[href]")].map(a => a.getAttribute("href"));
    const imgs = [...document.querySelectorAll("img")].map(i => ({ src: i.getAttribute("src"), alt: i.getAttribute("alt") }));
    return { h1, hasEnglishUI, overflow, links, imgs };
  });
  info.links.forEach(h => { if (h && h.startsWith("/") && !h.startsWith("//")) internalLinks.add(h.split("#")[0]); });
  console.log(`PAGE ${res.status()} ${r} | h1=${info.h1} | englishLeftover=${info.hasEnglishUI} | overflow=${info.overflow}`);
}
for (const href of internalLinks) {
  const r = await ctx.request.get(base + href);
  if (!r.ok()) problems.push(`broken link ${href}: ${r.status()}`);
}
console.log("internal links checked:", internalLinks.size);

// Theme toggle
await page.goto(base + "/", { waitUntil: "networkidle" });
const t0 = await page.evaluate(() => document.documentElement.dataset.theme);
await page.click("#theme-btn");
const t1 = await page.evaluate(() => document.documentElement.dataset.theme);
await page.reload({ waitUntil: "networkidle" });
const t2 = await page.evaluate(() => document.documentElement.dataset.theme);
console.log("theme toggle:", t0, "->", t1, "| persisted after reload:", t2);
if (t0 !== "light" || t1 !== "dark" || t2 !== "dark") problems.push("theme toggle failed");
await page.evaluate(() => localStorage.removeItem("theme"));

// Search: type a Chinese phrase
await page.goto(base + "/search/", { waitUntil: "networkidle" });
await page.waitForSelector(".pagefind-ui__search-input");
console.log("search placeholder:", await page.getAttribute(".pagefind-ui__search-input", "placeholder"));
await page.fill(".pagefind-ui__search-input", "开源");
await page.waitForSelector(".pagefind-ui__result", { timeout: 10000 });
const searchInfo = await page.evaluate(() => ({
  summary: document.querySelector(".pagefind-ui__message")?.textContent?.trim(),
  titles: [...document.querySelectorAll(".pagefind-ui__result-title")].map(e => e.textContent?.trim()),
}));
console.log("search '开源':", JSON.stringify(searchInfo));
if (!searchInfo.titles.length || !searchInfo.titles[0].includes("占有工具不等于自由")) problems.push("Chinese search did not rank the right essay first");

// TOC scroll spy: third section should light up when it crosses the reading line
await page.goto(base + "/posts/zhan-you-gong-ju-bu-deng-yu-zi-you/", { waitUntil: "networkidle" });
const tocLinks = await page.locator(".toc-rail a").allInnerTexts();
await page.evaluate(() => {
  document.documentElement.style.scrollBehavior = "auto";
  const el = document.querySelectorAll("#article h2")[2];
  window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 180);
});
await page.waitForTimeout(700);
const active = await page.locator(".toc-rail a[aria-current='location']").allInnerTexts().catch(() => []);
console.log("toc headings:", tocLinks.length);
console.log("toc active at section 3:", JSON.stringify(active));
if (!active.length || !active[0].startsWith("三、")) problems.push("TOC scroll spy did not highlight section 3");

// Reading time should be CJK-aware
const times = await page.evaluate(() => [...document.querySelectorAll(".post-meta")].map(e => e.textContent.replace(/\s+/g, " ").trim()));
console.log("post meta:", JSON.stringify(times));

// Mobile: overflow and menu
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: "light", locale: "zh-CN" });
const mp = await mctx.newPage();
mp.on("pageerror", e => problems.push(`mobile pageerror: ${e.message}`));
for (const r of ["/", "/posts/zhan-you-gong-ju-bu-deng-yu-zi-you/", "/archives/", "/tags/", "/about/", "/search/"]) {
  await mp.goto(base + r, { waitUntil: "networkidle" });
  await mp.evaluate(() => document.fonts.ready);
  const over = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log("MOBILE", r, "horizontal overflow px:", over);
  if (over > 1) problems.push(`mobile overflow on ${r}: ${over}`);
}
await mp.goto(base + "/", { waitUntil: "networkidle" });
await mp.click(".mobile-menu summary");
const menuOpen = await mp.evaluate(() => document.querySelector(".mobile-menu")?.hasAttribute("open"));
console.log("mobile menu opens:", menuOpen);
if (!menuOpen) problems.push("mobile menu failed");
await mp.screenshot({ path: "../苓的草园_素材/预览截图/13_首页_手机_展开菜单.png" });
await mctx.close();

console.log(problems.length ? "\nPROBLEMS:\n" + problems.join("\n") : "\nQA OK — no console errors, broken links, or overflow detected.");
await ctx.close();
await browser.close();
process.exit(problems.length ? 1 : 0);
