import { now } from "../content";

export default function Now() {
  return (
    <section id="now" aria-labelledby="now-title" className="relative border-t border-rule py-20 md:py-28">
      <div className="shell grid gap-10 md:grid-cols-[14rem_1fr] md:gap-16">
        <div className="reveal">
          <h2 id="now-title" className="text-(length:--text-title) leading-tight">
            {now.title}
          </h2>
          <p className="mt-3 text-sm text-ash-dim">{now.updated}</p>
        </div>
        <ol className="max-w-[40rem]">
          {now.items.map((item, i) => (
            <li
              key={i}
              className="reveal flex gap-5 border-b border-rule py-5 first:pt-0 last:border-b-0"
              style={{ ["--delay" as string]: `${i * 90}ms` }}
            >
              <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span className="text-[1.0625rem] text-ivory/90">{item}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
