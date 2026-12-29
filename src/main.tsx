import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// 标记 JS 已就绪，滚动出现的动效才会生效（见 index.css 的 html.js .reveal）
document.documentElement.classList.add("js");

// 中文标题字体异步加载，不挡首屏（见 fonts.css 里的说明）
void import("./fonts.css");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
