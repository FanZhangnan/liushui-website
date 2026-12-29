import BlurText from "../components/BlurText";
import { hero } from "../content";

export default function Hero() {
  const chars = hero.headline.replace(/\n/g, "").length;
  // 最长一行的字数：字号按它缩放，保证手机上每一行都不折行
  const longest = Math.max(...hero.headline.split("\n").map((line) => Array.from(line).length));
  // 标题逐字出完之后，下面的内容再依次浮上来
  const after = (step: number) => ({ ["--delay" as string]: `${150 + chars * 55 + step * 140}ms` });

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center pb-24 pt-28">
      <div className="shell text-center">
        <p className="eyebrow fade-up" style={{ ["--delay" as string]: "0ms" }}>
          {hero.kicker}
        </p>
        <h1
          className="hero-title mx-auto mt-7 leading-[1.16] tracking-[0.01em]"
          style={{ ["--longest" as string]: longest }}
        >
          <BlurText text={hero.headline} />
        </h1>
        <p className="fade-up mx-auto mt-9 max-w-[34rem] text-[1.0625rem] text-ash" style={after(0)}>
          {hero.intro}
        </p>
        <div className="fade-up mt-10 flex flex-wrap items-center justify-center gap-3" style={after(1)}>
          <a href={hero.primary.href} className="btn btn-solid">
            {hero.primary.label}
            <span aria-hidden="true">→</span>
          </a>
          <a href={hero.secondary.href} className="btn btn-ghost">
            {hero.secondary.label}
          </a>
        </div>
      </div>
    </section>
  );
}
