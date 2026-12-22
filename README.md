# 苓的草园

> 在纸上种一些字，等它们自己长。

一个安静的、文字先行的中文长文博客。宣纸色调、墨绿宋体、苔绿点缀，支持明暗两套阅读主题。

**博客地址：** <https://xling001.github.io/>

## 设计

- **取色**：亮色——宣纸 `#F5F0E3`、墨绿 `#22332A`、正文墨 `#2F3E34`、苔灰 `#56665A`、深苔绿 `#4E6C53`、苔绿 `#637F69`、草金 `#C9A25F`；暗色——墨绿夜读底 `#22332A`、暖米白字 `#F3ECD9`、月下浅苔绿 `#A8C3A0`。草金只用于细线、菱形与引号，不承担小字；小字链接使用深苔绿。
- **排印**：中文标题与正文为自托管思源宋体（Noto Serif SC Variable）；拉丁字母与数字为 Newsreader；界面小字为思源黑体（Noto Sans SC Variable）。正文 18px、行高 1.92，行宽约 32–36 个全角字。不使用中文假斜体。
- **版式**：宽屏时左侧阅读列约 576–648px，右侧为随滚动高亮的「篇目」；窄屏折叠为可展开目录。首页为刊头、题记与文章列表，没有卡片、阴影和渐变。具体文章可以自行插入 Markdown 配图，博客本身不预置植物插画等装饰资源。
- **轻装**：无评论、无追踪脚本、无第三方字体 CDN；评论与引用功能关闭。文章页客户端 JavaScript 只有几 KB（文末复制链接与目录高亮）。

## 目录

```
apps/demo/                 博客站点
  sage.config.ts           站名、作者、时区、导航与功能开关
  src/content/posts/       文章（Markdown）
  src/content/pages/       页面（about.md）
  public/                  favicon.svg、og.png、.nojekyll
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

构建产物在 `apps/demo/dist/`。发布到 GitHub Pages 时，`dist/` 的全部文件（含 `.nojekyll`）被放到 `gh-pages` 分支；GitHub Pages 从该分支根目录提供服务。

## 写一篇文章

在 `apps/demo/src/content/posts/` 新建 `.md`：

```md
---
title: "文章标题"
description: "一句副题或摘要"
pubDatetime: 2026-12-20T09:00:00+08:00
tags:
  - "随笔"
# featured: true      # 可选：首页「选读」
# draft: true         # 可选：开发模式预览，不进入正式构建
# toc: false          # 可选：隐藏篇目
math: false
cite: false
---

正文从这里开始。`## 二级标题` 会自动进入右侧「篇目」。
```

- 标题、副题、日期、标签和阅读时长由 frontmatter 与字数自动生成，不要在正文重复写 `# 标题`。
- 图片直接使用 Markdown：`![图注](./flowers.jpg)`；主题还支持 `"wide"` / `"full"` 宽图与自动图注。图片放在 `public/` 或文章同目录，按实际需要加入。
- 阅读时长按中文约 380 字/分钟估算。
- 站名、简介等在 `apps/demo/sage.config.ts`；关于页在 `apps/demo/src/content/pages/about.md`。
- 发布后需重新构建，并把新的 `apps/demo/dist/` 更新到 `gh-pages` 分支。

## 已实现的中文主题微调

- 新增完整 `zh-CN` 界面语言包；导航、归档、标签、搜索提示、404、分享按钮与无障碍标签均中文化；Pagefind UI 使用中文提示，索引由 Pagefind 1.6.0 生成。
- 中文正文、标题、副标题行高与字距单独调整；去掉引用、副题、图注、小标题的中文假斜体（`font-synthesis: none`）。
- 标签为淡苔绿纸签；归档页去掉上标计数；阅读时长改用中文字数估算；手机端标题自适应，短标题不尴尬断行。
- 分享图为静态纯排印图 `public/og.png`（上游动态 OG 仅含拉丁字体，中文标题会缺字，故关闭动态生成）；favicon 为墨绿底暖纸色「苓」字。
- 页面 `lang="zh-CN"`，时区 `Asia/Shanghai`，canonical、RSS、sitemap 均指向 <https://xling001.github.io/>。

## 质量检查

本地曾以 Edge 无头浏览器检查：10 个页面 HTTP 200、站内链接可达、无控制台错误；390px 手机宽度无横向溢出；明暗切换与刷新后保持；中文搜索、篇目 scroll-spy、手机菜单均正常。axe-core 可访问性与颜色对比度检查覆盖亮色、暗色的首页、文章页、归档、标签、关于页，0 违规。

`scripts/` 内保留了相应脚本（需要 Playwright 与 Microsoft Edge；默认截图输出到 `.preview-shots/`）。

## 致谢与许可

- 主题：[AstroSage](https://github.com/chintak/astro-sage)，MIT，© Chintak Sheth。`packages/astro-sage/` 保留原 MIT 许可并做了中文与视觉微调（原 `LICENSE` 见仓库根目录）。
- 字体：Noto Serif SC / Noto Sans SC（Google，SIL Open Font License 1.1），经 Fontsource 自托管；Newsreader、JetBrains Mono 随原主题附带。
- 文章与站点文字：苓。未经许可请勿转载文章。
