import { useState } from "react";
export function ImageFallback({ src, alt }: { src: string; alt: string }) {
  const [bad, setBad] = useState(false);
  return bad ? (
    <div className="image-fallback" aria-label={`${alt} placeholder`}>
      <span>YA</span>
      <small>project preview</small>
    </div>
  ) : (
    <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} />
  );
}
