import { works } from "../content";
import type { WorkItem } from "../content";

function Row({ item, index }: { item: WorkItem; index: number }) {
  const body = (
    <>
      <span className="font-(family-name:--font-latin) text-xl text-ash-dim md:pt-1 md:text-2xl">{item.year}</span>
      <div>
        <h3 className="text-2xl leading-snug transition-colors duration-200 group-hover:text-gold md:text-[1.75rem]">
          {item.title}
        </h3>
        <p className="mt-2 max-w-[34rem] text-ash">{item.summary}</p>
      </div>
      <dl className="grid content-start gap-1 text-sm md:text-right">
        <dt className="sr-only">结果</dt>
        <dd className="text-ivory/90">{item.outcome}</dd>
        <dt className="sr-only">角色</dt>
        <dd className="text-ash-dim">{item.role}</dd>
      </dl>
      {item.href && (
        <span
          aria-hidden="true"
          className="hidden self-center text-ash-dim transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-gold md:block"
        >
          →
        </span>
      )}
    </>
  );
  const grid = "grid gap-3 py-8 md:grid-cols-[5.5rem_1fr_15rem_1.5rem] md:gap-8 md:py-10";

  return (
    <li className="reveal border-b border-rule" style={{ ["--delay" as string]: `${index * 70}ms` }}>
      {item.href ? (
        <a href={item.href} target="_blank" rel="noreferrer" className={`group ${grid}`}>
          {body}
          <span className="sr-only">（在新窗口打开）</span>
        </a>
      ) : (
        <div className={`group ${grid}`}>{body}</div>
      )}
    </li>
  );
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative border-t border-rule py-20 md:py-28">
      <div className="shell">
        <div className="reveal max-w-[36rem]">
          <h2 id="work-title" className="text-(length:--text-title) leading-tight">
            {works.title}
          </h2>
          <p className="mt-4 text-ash">{works.lead}</p>
        </div>
        <ol className="mt-10 border-t border-rule md:mt-14">
          {works.items.map((item, i) => (
            <Row key={item.title} item={item} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
