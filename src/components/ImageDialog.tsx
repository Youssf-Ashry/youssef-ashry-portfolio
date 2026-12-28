import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export function ImageDialog({ image, title, onClose }: { image: string; title: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { dialog?.close(); document.body.style.overflow = previous; };
  }, []);
  return <dialog ref={ref} className="image-dialog" aria-label={title} onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="dialog-inner">
      <div className="dialog-heading"><h2>{title}</h2><button type="button" className="icon-button" aria-label="Close preview" onClick={onClose}><X /></button></div>
      <img src={image} alt={title} />
      <a className="text-link" href={image} target="_blank" rel="noreferrer">Open full-size image ↗</a>
    </div>
  </dialog>;
}
