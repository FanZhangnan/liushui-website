import { principles } from "../content";

/** 「信念」放在一整条纸色横幅上，和前后的夜色拉开节奏 */
export default function Principles() {
  return (
    <section id="principles" aria-labelledby="principles-title" className="relative z-10 bg-paper py-24 text-ink md:py-36">
      <div className="shell grid gap-12 md:grid-cols-[16rem_1fr] md:gap-20">
        <div className="reveal md:sticky md:top-28 md:self-start">
          <h2 id="principles-title" className="text-(length:--text-title) leading-tight">
            {principles.title}
          </h2>
          <p className="mt-4 text-[0.9375rem] text-ink-soft">{principles.lead}</p>
        </div>
        <ol className="max-w-[40rem]">
          {principles.items.map((item, i) => {
            const major = !item.no.includes(".");
            return (
              <li
                key={item.no}
                className={`reveal grid grid-cols-[3.25rem_1fr] items-baseline gap-4 md:grid-cols-[4.5rem_1fr] ${
                  major ? (i === 0 ? "" : "mt-12 border-t border-rule-ink pt-12") : "mt-5"
                }`}
              >
                <span
                  className={`font-(family-name:--font-latin) italic ${
                    major ? "text-2xl text-gold-deep md:text-3xl" : "text-lg text-ink-soft md:text-xl"
                  }`}
                >
                  {item.no}
                </span>
                <p
                  className={
                    major
                      ? "font-serif text-(length:--text-prop) font-medium leading-[1.4]"
                      : "font-serif text-lg leading-[1.7] text-ink-soft md:text-xl"
                  }
                >
                  {item.text}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
