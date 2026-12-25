# 苓的草园

> 在纸上种一些字，等它们自己长。

一个安静的、文字先行的中文长文博客，采用「昼夜压花册（*Herbier de Ling*）」视觉语言：白昼为温润草纸与墨绿宋体，入夜化作普鲁士月夜蓝与月白夜读册。

**博客地址：** <https://xling001.github.io/>

## 设计

- **昼夜双世界**：
  - **昼 `jour · 纸上花园`**：温润草纸 `#F3EDE0`、压花纸面 `#FAF6EC`、墨绿主字 `#203229`、正文墨 `#2C3D34`、苔灰 `#54645A`、深苔绿链接 `#44624D`、干蔷薇红线 `#9C4045`、枯金编号 `#7F6333`。
  - **夜 `nuit · 月下花园`**：普鲁士月夜蓝 `#131E29`、月夜纸面 `#192836`、月白字 `#F0EFE6`、月银灰 `#9BB1BF`、月光浅苔绿 `#A6C6AE`、月下干蔷薇 `#E2969B`、淡星金 `#D8B979`。
- **排印**：中文标题与正文为自托管思源宋体（Noto Serif SC Variable）；拉丁字母、学名与编号为 Newsreader；界面文字为思源黑体（Noto Sans SC Variable）。正文 18px、行高 1.94，行宽约 32–36 个全角字；开启中西文自动留白（`text-autospace`），禁用中文假斜体（`font-synthesis: none`）。
- **版式**：
  - 首页为对开式「压花册」结构：左侧为水仙与鼠尾草压花扉页，右侧为带标签筛选与 `N°` 编号的「草园目录（*sommaire*）」。
  - 文章页采用轻纸笺阅读容器（窄屏自动无框铺满），保留随滚动红线高亮的右侧「篇目」、细红线小菱形分隔与文末素净落款；归档、标签、搜索与关于页统一延续同一套编目秩序。
- **轻装**：无评论、无追踪脚本、无第三方字体 CDN；纯静态构建，支持明暗切换持久化与 Pagefind 中文全文检索。

## 目录

```
apps/demo/                 博客站点
  sage.config.ts           站名、作者、时区、导航与功能开关
  src/content/posts/       文章（Markdown）
  src/content/pages/       页面（about.md）
  public/                  favicon.svg、og.png、.nojekyll、images/herbarium-specimen.jpg
  dist/                    构建产物（进入 gh-pages 发布，不提交在 main）
packages/astro-sage/       随站点维护的主题源码（基于 AstroSage 0.2.1，MIT）
scripts/                   本地预览截图与无障碍/交互检查脚本（开发用）
```

站点由 [Astro](https://astro.build/) 静态生成，全文搜索由 [Pagefind](https://pagefind.app/) 提供。

## 本地开发

需要 Node.js ≥ 22.12。仓库用 pnpm 管理依赖（`packageManager` 为 pnpm 10.34.7）：

```bash
npx --yes pnpm@10.34.7 install
npx --yes pnpm@10.34.7 --filter @astro-sage/demo build    # 类型检查 → 静态构建 → 生成搜索索引
npx --yes pnpm@10.34.7 --filter @astro-sage/demo dev --host 127.0.0.1 --port 4321
```

构建产物在 `apps/demo/dist/`。发布到 GitHub Pages 时，`dist/` 的全部文件（含 `.nojekyll`）发布至 `gh-pages` 分支根目录。

## 写一篇文章

在 `apps/demo/src/content/posts/` 新建 `.md`：

```md
---
title: "文章标题"
description: "一句副题或摘要"
pubDatetime: 2026-12-20T09:00:00+08:00
tags:
  - "随笔"
# featured: true      # 可选：目录中标为「✦ 选读」
# draft: true         # 可选：开发模式预览，不进入正式构建
# toc: false          # 可选：隐藏篇目
math: false
cite: false
---

正文从这里开始。`## 二级标题` 会自动进入右侧「篇目」。
```

- 标题、副题、日期、编号、标签和阅读时长由 frontmatter 与字数自动生成，不要在正文重复写 `# 标题`。
- 图片直接使用 Markdown：`![图注](./flowers.jpg)`；主题支持 `"wide"` / `"full"` 宽图与自动图注。
- 阅读时长按中文约 380 字/分钟估算。
- 站名、简介等在 `apps/demo/sage.config.ts`；关于页在 `apps/demo/src/content/pages/about.md`。
- 更新后重新构建，并将新的 `apps/demo/dist/` 部署到 `gh-pages` 分支。

## 质量检查

本地以 Edge 无头浏览器复验：10 个主要路由 HTTP 200、站内链接可达、无控制台错误；390px 手机端横向溢出 0px；昼夜切换与刷新持久化正常；中文全文检索、首页目录标签筛选、篇目 scroll-spy、手机菜单均正常；axe-core 明暗双模式 12 项页面无障碍与颜色对比度检查 0 违规。

`scripts/` 内保留了相应检查脚本（需要 Playwright 与 Microsoft Edge）。

## 致谢与许可

- 主题底座：[AstroSage](https://github.com/chintak/astro-sage)，MIT，© Chintak Sheth。`packages/astro-sage/` 保留原 MIT 许可并按「昼夜压花册」方向做了完整中文与视觉定制（原 `LICENSE` 见仓库根目录）。
- 字体：Noto Serif SC / Noto Sans SC（Google，SIL Open Font License 1.1），经 Fontsource 自托管；Newsreader、JetBrains Mono 随原主题附带。
- 文章与站点文字：苓。未经许可请勿转载文章。
