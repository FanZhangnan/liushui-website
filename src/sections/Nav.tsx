import { useEffect, useState } from "react";
import { nav, site } from "../content";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled ? "border-b border-rule bg-night/78 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="主导航" className="shell flex h-14 items-center justify-between gap-4">
        <a href="#top" className="font-serif text-[1.0625rem] font-medium tracking-wide text-ivory">
          {site.name}
        </a>
        <ul className="flex items-center gap-4 text-sm text-ash sm:gap-7">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="inline-flex min-h-11 items-center transition-colors hover:text-ivory">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
