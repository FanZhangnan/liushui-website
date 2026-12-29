import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  phase: number;
  speed: number;
  depth: number;
  gold: boolean;
}

const IVORY = "243, 239, 230";
const GOLD = "201, 164, 92";

/**
 * 铺满视口的星尘背景。纯 canvas，不依赖任何库。
 * - 星星缓慢漂移、明暗呼吸，跟随鼠标和滚动有一点视差
 * - 标签页不可见时停止绘制
 * - 用户要求减少动效时只画一帧静态星空
 */
export default function StarField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let pointerX = 0;
    let pointerY = 0;
    let easedX = 0;
    let easedY = 0;

    // 固定种子的伪随机，每次刷新星空位置一致，截图和分享卡片才稳定
    let seed = 20261230;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      seed = 20261230;
      const count = Math.min(260, Math.round((width * height) / 6500));
      stars = Array.from({ length: count }, () => {
        const depth = rand();
        return {
          x: rand() * width,
          y: rand() * height,
          r: 0.35 + depth * depth * 1.25,
          alpha: 0.18 + depth * 0.6,
          phase: rand() * Math.PI * 2,
          speed: 0.25 + rand() * 0.9,
          depth,
          gold: rand() < 0.07,
        };
      });
    };

    const draw = (time: number) => {
      const t = time / 1000;
      easedX += (pointerX - easedX) * 0.04;
      easedY += (pointerY - easedY) * 0.04;
      const scroll = window.scrollY;

      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        const drift = t * (2 + s.depth * 5);
        let x = s.x - drift * 0.6 + easedX * s.depth * 18;
        let y = s.y - drift * 0.25 - scroll * s.depth * 0.12 + easedY * s.depth * 18;
        x = ((x % width) + width) % width;
        y = ((y % height) + height) % height;
        const twinkle = 0.62 + 0.38 * Math.sin(t * s.speed + s.phase);
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.gold ? GOLD : IVORY}, ${(s.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }
    };

    const loop = (time: number) => {
      draw(time);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce.matches) draw(0);
      else if (!document.hidden) raf = requestAnimationFrame(loop);
    };

    const onResize = () => {
      build();
      start();
    };
    const onPointer = (e: PointerEvent) => {
      pointerX = e.clientX / width - 0.5;
      pointerY = e.clientY / height - 0.5;
    };

    build();
    start();
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", start);
    reduce.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", start);
      reduce.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />;
}
