import { footer, site } from "../content";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-rule py-10 text-sm text-ash-dim">
      <div className="shell flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p className="font-serif">{footer.note}</p>
      </div>
    </footer>
  );
}
