import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import type { Plugin } from "vite";
import { contact, site } from "./src/content";

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * 把 src/content.ts 里的名字和介绍写进 index.html：
 * 标题、描述、分享卡片（Open Graph）和结构化数据（JSON-LD）。
 * 这样搜索引擎和聊天软件的链接预览不用等 JS 跑完就能读到。
 */
function seoFromContent(): Plugin {
  const title = `${site.name} · ${site.role}`;
  const origin = site.url.replace(/\/$/, "");
  const image = site.ogImage ? `${origin}${site.ogImage}` : "";
  const sameAs = contact.links.map((link) => link.href).filter((href): href is string => Boolean(href));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    alternateName: site.nameLatin,
    description: site.description,
    url: origin,
    email: `mailto:${contact.email}`,
    ...(image ? { image } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(site.description)}" />`,
    `<link rel="canonical" href="${escapeHtml(origin)}/" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(site.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(origin)}/" />`,
    ...(image
      ? [
          `<meta property="og:image" content="${escapeHtml(image)}" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
        ]
      : []),
    // JSON 里的 < 换成 \u003c，防止内容里出现 </script> 把标签提前关掉
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");

  return {
    name: "seo-from-content",
    transformIndexHtml: (html) => html.replace("<!--seo-->", tags),
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFromContent()],
});
