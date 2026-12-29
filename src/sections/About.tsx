import { about } from "../content";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-20 md:py-28">
      <div className="shell grid gap-12 md:grid-cols-[1fr_20rem] md:gap-20">
        <div>
          <h2 id="about-title" className="reveal text-(length:--text-title) leading-tight">
            {about.title}
          </h2>
          <div className="mt-8 max-w-[38rem] space-y-5 text-[1.0625rem] text-ivory/85">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="reveal" style={{ ["--delay" as string]: `${i * 80}ms` }}>
                {p}
              </p>
            ))}
          </div>
        </div>
        <aside className="reveal md:pt-3">
          {about.portrait && (
            <img
              src={about.portrait}
              alt={about.portraitAlt}
              loading="lazy"
              className="mb-8 aspect-[4/5] w-full rounded-lg object-cover"
            />
          )}
          <dl className="border-t border-rule">
            {about.facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[4rem_1fr] gap-4 border-b border-rule py-4 text-[0.9375rem]">
                <dt className="text-ash-dim">{fact.label}</dt>
                <dd className="text-ivory/90">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
