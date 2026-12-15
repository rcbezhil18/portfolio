"use client";

import { useEffect, useRef, useState } from "react";
import { ImageOff } from "lucide-react";

/**
 * Progressive image wrapper displaying a shimmer frame while decoding
 * and a non-broken fallback tile if a dynamic URL fails to load.
 */
export default function MediaFrame({
  src,
  alt,
  className = "",
  containerClassName = "",
  fallbackText = "Preview Unavailable",
}: {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackText?: string;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setErrored(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  if (errored || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-1.5 bg-slate-900 text-white/45 p-3 text-center ${containerClassName}`}
      >
        <ImageOff className="w-5 h-5 text-violet-400 shrink-0" />
        <span className="text-[10px] font-medium line-clamp-2">{fallbackText}</span>
      </div>
    );
  }

  return (
    <div className={`relative ${containerClassName}`}>
      {!loaded && <div aria-hidden="true" className="skeleton-shimmer absolute inset-0" />}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`${className} transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
