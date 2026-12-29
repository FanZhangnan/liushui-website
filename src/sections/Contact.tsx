import { useState } from "react";
import QrDialog from "../components/QrDialog";
import { contact } from "../content";
import type { ContactLink } from "../content";

export default function Contact() {
  const [qr, setQr] = useState<ContactLink | null>(null);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // 剪贴板不可用（比如非 HTTPS），退回到直接打开邮件客户端
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <>
      <section id="contact" aria-labelledby="contact-title" className="relative border-t border-rule py-24 md:py-36">
        <div className="shell">
          <h2 id="contact-title" className="reveal max-w-[14em] text-(length:--text-title) leading-tight md:text-5xl md:leading-[1.2]">
            {contact.title}
          </h2>
          <p className="reveal mt-6 max-w-[34rem] text-ash">{contact.lead}</p>

          <div className="reveal mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={`mailto:${contact.email}`}
              className="link-quiet font-(family-name:--font-latin) text-3xl text-ivory md:text-4xl"
            >
              {contact.email}
            </a>
            <button type="button" onClick={copyEmail} className="btn btn-ghost" aria-live="polite">
              {copied ? "已复制" : "复制邮箱"}
            </button>
          </div>

          <ul className="reveal mt-14 grid max-w-[40rem] border-t border-rule">
            {contact.links.map((link) => (
              <li key={link.label} className="flex items-center justify-between gap-4 border-b border-rule py-4 text-[0.9375rem]">
                <span className="text-ash-dim">{link.label}</span>
                {link.qr ? (
                  <button type="button" className="link-quiet text-ivory/90" onClick={() => setQr(link)}>
                    {link.value}
                  </button>
                ) : link.href ? (
                  <a href={link.href} target="_blank" rel="noreferrer" className="link-quiet text-ivory/90">
                    {link.value}
                  </a>
                ) : (
                  <span className="text-ivory/90">{link.value}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QrDialog link={qr} onClose={() => setQr(null)} />
    </>
  );
}
