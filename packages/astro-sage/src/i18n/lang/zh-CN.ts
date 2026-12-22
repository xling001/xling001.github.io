import type { UIStrings } from "../types";

export default {
  nav: {
    home: "首页",
    posts: "文章",
    series: "合集",
    tags: "标签",
    about: "关于",
    archives: "归档",
    search: "搜索",
  },
  post: {
    publishedAt: "发布于",
    updatedAt: "修订于",
    sharePostIntro: "分享这篇文章：",
    sharePostOn: "分享到 {{platform}}",
    sharePostViaEmail: "通过邮件分享这篇文章",
    tagLabel: "标签",
    backToTop: "回到顶部",
    goBack: "返回",
    editPage: "编辑本页",
    previousPost: "上一篇",
    nextPost: "下一篇",
    draft: "草稿",
  },
  pagination: {
    prev: "较新",
    next: "较早",
    page: "第",
  },
  home: {
    socialLinks: "订阅与链接",
    featured: "选读",
    recentPosts: "近期文章",
    allPosts: "全部文章",
  },
  footer: {
    copyright: "版权所有",
    allRightsReserved: "保留所有权利。",
  },
  pages: {
    tagTitle: "标签",
    tagDesc: "带有这个标签的全部文章",

    tagsTitle: "标签",
    tagsDesc: "园中文章的全部标签",

    postsTitle: "文章",
    postsDesc: "苓写下的全部文章",

    archivesTitle: "归档",
    archivesDesc: "按年月整理的旧文",

    seriesTitle: "合集",
    seriesDesc: "按顺序阅读的系列文章",

    searchTitle: "搜索",
    searchDesc: "在草园里找一篇文章…",
  },
  a11y: {
    skipToContent: "跳至正文",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    toggleTheme: "切换明暗",
    searchPlaceholder: "搜索文章…",
    noResults: "没有找到文章",
    goToPreviousPage: "上一页",
    goToNextPage: "下一页",
  },
  notFound: {
    title: "404 · 空页",
    message: "这条小径还没有长出文字。",
    goHome: "回到草园",
  },
} satisfies UIStrings;
