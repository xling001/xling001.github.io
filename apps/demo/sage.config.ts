import { defineSageConfig } from "astro-sage";

export default defineSageConfig({
  site: {
    url: "https://xling001.github.io/",
    title: "苓的草园",
    description: "苓的草园：在纸上种一些字，等它们自己长。",
    author: "苓",
    profile: "https://github.com/xling001",
    ogImage: "og.png",
    lang: "zh-CN",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  home: {
    title: "苓的草园",
    intro: "在纸上种一些字，等它们自己长。",
  },
  typography: {
    serif: "newsreader",
    fallbacks: {
      serif: [
        "Noto Serif SC Variable",
        "Noto Serif SC",
        "Songti SC",
        "STSong",
        "SimSun",
        "Iowan Old Style",
        "Palatino Linotype",
        "Georgia",
        "serif",
      ],
      mono: [
        "ui-monospace",
        "SF Mono",
        "Cascadia Mono",
        "Consolas",
        "Menlo",
        "monospace",
      ],
    },
  },
  citation: { enabled: false },
  posts: { perPage: 8, perIndex: 6 },
  features: {
    lightAndDarkMode: true,
    // Latin-only in the upstream theme. A static, typographic share card keeps
    // Chinese titles intact until a custom Chinese OG renderer is built.
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: false,
    editPost: { enabled: false },
    search: "pagefind",
  },
  socials: [
    { name: "github", url: "https://github.com/xling001", linkTitle: "苓的 GitHub" },
  ],
  shareLinks: [
    { name: "bluesky", url: "https://bsky.app/intent/compose?text={title}%20{url}", linkTitle: "分享到 Bluesky" },
    { name: "x", url: "https://x.com/intent/post?text={title}&url={url}", linkTitle: "分享到 X" },
    { name: "mail", url: "mailto:?subject={title}&body={url}", linkTitle: "通过邮件分享" },
  ],
});
