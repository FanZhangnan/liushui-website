// ============================================================
// 整站内容都在这一个文件里。改这里，网站就变成你的。
// 现在填的是一位虚构人物「陆知行」的演示内容，请全部换掉。
// 标了「可选」的字段不想要就删掉，对应的区块会自动消失。
// ============================================================

export interface WorkItem {
  year: string;
  title: string;
  /** 一句话说清它是什么 */
  summary: string;
  /** 结果，尽量带数字 */
  outcome: string;
  role: string;
  /** 可选：项目链接 */
  href?: string;
}

export interface Proposition {
  /** 编号，仿《逻辑哲学论》的写法：1、1.1、2 … */
  no: string;
  text: string;
}

export interface ContactLink {
  label: string;
  /** 显示出来的账号或地址 */
  value: string;
  href?: string;
  /** 可选：二维码图片路径（放在 public/ 下），填了会出现「扫码」按钮 */
  qr?: string;
}

export const site = {
  name: "陆知行",
  /** 用在浏览器标题、页脚和结构化数据里 */
  nameLatin: "Lu Zhixing",
  role: "独立开发者，也写点东西",
  /** 部署后的正式网址，用于分享卡片和搜索引擎 */
  url: "https://example.com",
  /** 搜索结果和分享卡片里的那句介绍，建议 60 到 80 个字 */
  description:
    "陆知行的个人网站。这里收着他做过的东西、信的道理，和此刻正在忙的事。",
  /** 可选：分享卡片图片，1200×630，放在 public/ 下 */
  ogImage: "/og.png",
};

export const nav = [
  { label: "此刻", href: "#now" },
  { label: "作品", href: "#work" },
  { label: "信念", href: "#principles" },
  { label: "联系", href: "#contact" },
];

export const hero = {
  kicker: "想，都是问题 · 做，才有答案",
  /** 首屏大标题。用 \n 手动断行。字号会按最长的一行自动缩放，一行别超过 10 个字 */
  headline: "我把想不通的事\n做成作品",
  intro:
    "我是陆知行，独立开发者，也写点东西。这里收着我做过的东西、信的道理，和此刻正在忙的事。",
  primary: { label: "看作品", href: "#work" },
  secondary: { label: "写信给我", href: "#contact" },
};

/** 「此刻」：最近在忙什么。灵感来自 nownownow.com，记得常更新 */
export const now = {
  title: "此刻",
  updated: "2026 年 12 月更新",
  items: [
    "在做一个给独立书店用的库存工具，已经有三家店在试用。",
    "每周写一篇长文，写的都是做东西时踩过的坑。",
    "在重读《匠人》，读到第三章。",
  ],
};

export const works: { title: string; lead: string; items: WorkItem[] } = {
  title: "作品",
  lead: "简历写不出一个人，作品可以。下面四件，是我最愿意拿出来的。",
  items: [
    {
      year: "2026",
      title: "拾页",
      summary: "给独立书店用的库存工具，手机扫码就能盘点。",
      outcome: "三家书店在用，盘点从两天缩到半天",
      role: "设计与开发",
      href: "https://example.com/shiye",
    },
    {
      year: "2025",
      title: "慢信",
      summary: "一个延迟送达的邮件服务，写给一年后的自己。",
      outcome: "上线一年，寄出 4,200 封信",
      role: "独立开发",
      href: "https://example.com/manxin",
    },
    {
      year: "2024",
      title: "《把事做完》",
      summary: "写给总在开头的人的一本小册子，十二篇短文。",
      outcome: "免费发布，被下载 9,000 多次",
      role: "写作与排版",
      href: "https://example.com/finish",
    },
    {
      year: "2023",
      title: "两百行博客",
      summary: "一个只有两百行代码的静态博客生成器，开源。",
      outcome: "GitHub 上有 1,300 颗星",
      role: "开源作者",
      href: "https://example.com/blog200",
    },
  ],
};

/** 「信念」：把你相信的事写成带编号的命题，越短越好 */
export const principles: { title: string; lead: string; items: Proposition[] } = {
  title: "信念",
  lead: "做事时反复用到的几句话。编号的写法借自维特根斯坦，大的在前，小的是它的注脚。",
  items: [
    { no: "1", text: "想，都是问题。" },
    { no: "1.1", text: "做，才有答案。" },
    { no: "1.2", text: "答案不一定对，但它能被检验。" },
    { no: "2", text: "一个人，是他反复做的事。" },
    { no: "2.1", text: "所以先别急着介绍自己，先把东西做出来。" },
    { no: "3", text: "工具会过时，判断不会。" },
    { no: "3.1", text: "判断是在一次次做错里长出来的。" },
    { no: "4", text: "留得下来的东西，才算数。" },
  ],
};

export const about = {
  title: "关于",
  paragraphs: [
    "我在杭州，做了八年软件。前五年在公司里写后端，后三年自己接活、做自己的小产品。",
    "我喜欢小而完整的东西：一个人能想明白，一个季度能做完，用的人说得出它好在哪儿。",
    "不写代码的时候，我在跑步，或者在旧书店里找不到路。",
  ],
  facts: [
    { label: "常驻", value: "杭州" },
    { label: "方向", value: "小型产品 · 工具 · 写作" },
    { label: "常用", value: "TypeScript · Python · SQLite" },
    { label: "合作", value: "接受短期项目，一次只接一个" },
  ],
  /** 可选：照片路径（放在 public/ 下）。不填就只显示文字 */
  portrait: undefined as string | undefined,
  portraitAlt: "陆知行的照片",
};

export const contact: { title: string; lead: string; email: string; links: ContactLink[] } = {
  title: "有事想聊，写信最快。",
  lead: "合作、提问，或者只是想说一句你也喜欢旧书店，都可以。我一般三天内回。",
  email: "hello@example.com",
  links: [
    { label: "GitHub", value: "@luzhixing", href: "https://github.com/" },
    { label: "X", value: "@luzhixing", href: "https://x.com/" },
    { label: "小红书", value: "陆知行" },
    // 想放微信二维码，就把图片放到 public/ 下，再写成：
    // { label: "微信", value: "扫码加我", qr: "/qr-wechat.jpg" },
  ],
};

export const footer = {
  note: "想，都是问题。做，才有答案。",
};
