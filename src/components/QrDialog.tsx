import { useEffect, useRef } from "react";
import type { ContactLink } from "../content";

/** 二维码弹窗。用原生 <dialog>：Esc 关闭、焦点管理都由浏览器负责 */
export default function QrDialog({ link, onClose }: { link: ContactLink | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (link && !dialog.open) dialog.showModal();
    if (!link && dialog.open) dialog.close();
  }, [link]);

  return (
    <dialog
      ref={ref}
      className="qr"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {link?.qr && (
        <div className="flex flex-col items-center gap-4 text-center">
          <h3 className="text-lg">{link.label}</h3>
          <img src={link.qr} alt={`${link.label}二维码`} width={240} height={240} className="rounded-lg bg-white p-2" />
          <p className="text-sm text-ash">{link.value}</p>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            关闭
          </button>
        </div>
      )}
    </dialog>
  );
}
