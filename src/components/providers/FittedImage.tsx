'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * A photo slot that does not chop logos (2026-12-11).
 *
 * Shops upload whatever they have for the wide photo: a workshop shot, a
 * portrait, or very often their logo. `object-cover` is right for the first
 * and wrong for the last, where it left "e's Forei" in the banner. Nothing in
 * the row says which is which, so the image itself is asked once it loads:
 *
 *   a border that is one flat colour, or has any transparency -> a logo. Shown whole,
 *     on that same colour, so the slot reads as the logo's own ground.
 *   anything else -> a photo. Fills the slot around the focus point; a
 *     portrait with no focus set is held near the top, where the face is.
 *
 * The image fades in once it has been read, so a logo is never seen cropped
 * first. If the read fails for any reason the image shows as a photo, which
 * is what every slot did before.
 */
type Fit =
  | { kind: 'pending' }
  | { kind: 'photo'; portrait: boolean }
  | { kind: 'logo'; ground: string };

const SAMPLE = 40;

function readFit(img: HTMLImageElement): Fit {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const photo: Fit = { kind: 'photo', portrait: h > w * 1.15 };
  if (!w || !h) return photo;
  try {
    const cw = w >= h ? SAMPLE : Math.max(4, Math.round((SAMPLE * w) / h));
    const ch = h > w ? SAMPLE : Math.max(4, Math.round((SAMPLE * h) / w));
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return photo;
    ctx.drawImage(img, 0, 0, cw, ch);
    const d = ctx.getImageData(0, 0, cw, ch).data;
    const at = (x: number, y: number) => (y * cw + x) * 4;

    const edge: number[] = [];
    for (let x = 0; x < cw; x++) edge.push(at(x, 0), at(x, ch - 1));
    for (let y = 1; y < ch - 1; y++) edge.push(at(0, y), at(cw - 1, y));

    const solid = edge.filter((i) => d[i + 3] >= 24);
    if (solid.length < edge.length * 0.98) {
      // Any transparency at the edge means artwork, not a photograph. Pick
      // the ground it can be seen on: white lettering gets a dark one.
      let lum = 0;
      let n = 0;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] < 128) continue;
        lum += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        n++;
      }
      return { kind: 'logo', ground: n && lum / n > 150 ? '#1A1A18' : '#FFFFFF' };
    }
    let r = 0, g = 0, b = 0;
    for (const i of solid) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
    r /= solid.length; g /= solid.length; b /= solid.length;
    const near = solid.filter(
      (i) => Math.abs(d[i] - r) < 22 && Math.abs(d[i + 1] - g) < 22 && Math.abs(d[i + 2] - b) < 22,
    ).length;
    if (near >= solid.length * 0.94) {
      return { kind: 'logo', ground: `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})` };
    }
    return photo;
  } catch {
    return photo;
  }
}

export function FittedImage({
  src,
  alt,
  sizes,
  preload = false,
  focus,
  fallbackFocus = '50% 35%',
}: {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  /** A focus point the shop chose. Wins over everything for a photo. */
  focus?: string | null;
  fallbackFocus?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<Fit>({ kind: 'pending' });

  const settle = useCallback((img: HTMLImageElement | null | undefined) => {
    if (!img) return;
    setFit((cur) => (cur.kind === 'pending' ? readFit(img) : cur));
  }, []);

  useEffect(() => {
    // An image served from cache can be complete before React attaches onLoad.
    const img = wrap.current?.querySelector('img');
    const raf = img?.complete && img.naturalWidth ? window.requestAnimationFrame(() => settle(img)) : 0;
    // Never leave a slot empty because a load event went missing.
    const t = window.setTimeout(() => setFit((cur) => (cur.kind === 'pending' ? { kind: 'photo', portrait: false } : cur)), 1500);
    return () => {
      window.clearTimeout(t);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [settle]);

  const logo = fit.kind === 'logo';
  const position = focus || (fit.kind === 'photo' && fit.portrait ? '50% 22%' : fallbackFocus);
  return (
    <div
      ref={wrap}
      className="absolute inset-0 transition-colors duration-200"
      style={logo ? { background: fit.ground } : undefined}
    >
      <div className="absolute" style={{ inset: logo ? '9% 7%' : 0 }}>
        <Image
          src={src}
          alt={alt}
          fill
          preload={preload}
          sizes={sizes}
          onLoad={(e) => settle(e.currentTarget)}
          onError={() => setFit({ kind: 'photo', portrait: false })}
          className={`${logo ? 'object-contain' : 'object-cover'} transition-opacity duration-200 ${fit.kind === 'pending' ? 'opacity-0' : 'opacity-100'}`}
          style={logo ? undefined : { objectPosition: position }}
        />
      </div>
    </div>
  );
}
