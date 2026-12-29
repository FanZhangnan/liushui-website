/**
 * 把一段文字拆成单字，逐字从虚到实出现。
 * 读屏软件读到的是完整的一句（sr-only），拆开的单字对它隐藏。
 * 文字里的 \n 会变成换行。
 */
export default function BlurText({ text }: { text: string }) {
  let i = 0;
  return (
    <>
      <span className="sr-only">{text.replace(/\n/g, "")}</span>
      {text.split("\n").map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {Array.from(line).map((ch, ci) => (
            <span key={ci} className="blur-char" style={{ ["--i" as string]: i++ }}>
              {ch === " " ? "\u00a0" : ch}
            </span>
          ))}
        </span>
      ))}
    </>
  );
}
