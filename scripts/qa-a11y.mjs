// 可访问性与对比度自动检查（axe-core，明暗两套各查主要页面）。
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const base = process.argv[2] ?? "http://127.0.0.1:4399";
const edge = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const browser = await chromium.launch({ headless: true, executablePath: edge });
const routes = ["/", "/posts/zhan-you-gong-ju-bu-deng-yu-zi-you/", "/archives/", "/tags/", "/about/", "/tags/ai-%E7%BB%98%E7%94%BB/"];
let total = 0;
for (const scheme of ["light", "dark"]) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, colorScheme: scheme, locale: "zh-CN" });
  const page = await ctx.newPage();
  for (const r of routes) {
    await page.goto(base + r, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page }).analyze();
    total += results.violations.length;
    console.log(`${scheme} ${r} violations=${results.violations.length}`);
    for (const v of results.violations) {
      console.log(`  [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length})`);
      for (const n of v.nodes.slice(0, 3)) console.log(`    ${n.target.join(" ")} :: ${n.failureSummary?.replace(/\n/g, " ")}`);
    }
  }
  await ctx.close();
}
await browser.close();
console.log(total === 0 ? "AXE OK — 0 violations" : `AXE TOTAL ${total}`);
process.exit(total ? 1 : 0);
