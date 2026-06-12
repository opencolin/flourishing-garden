// A real duotone plate: SVG feComponentTransfer maps a generated grayscale scene
// (a glass orb over a receding horizon — the Nous "uncanny landscape" surrogate)
// to navy shadows -> pale-cyan highlights. No stock photo, no gradient-mesh slop.
// Swap seam: drop a real curated AVIF into <image> behind the same filter later.
export function DuotonePlate({ className = "" }: { className?: string }) {
  const horizon = Array.from({ length: 14 }, (_, i) => {
    const t = i / 13;
    const y = 300 + Math.pow(t, 1.7) * 198; // perspective: lines bunch toward the base
    return <line key={i} x1="0" x2="800" y1={y} y2={y} stroke="#2b2b2b" strokeWidth={1 + t * 1.4} />;
  });

  return (
    <figure className={`card-hard overflow-hidden ${className}`}>
      <svg viewBox="0 0 800 500" className="block w-full" role="img" aria-label="Duotone plate: a glass orb over a receding horizon">
        <defs>
          <filter id="duo" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 1 0"
            />
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.004 0.72" />
              <feFuncG type="table" tableValues="0.039 0.90" />
              <feFuncB type="table" tableValues="0.149 0.94" />
            </feComponentTransfer>
          </filter>
          <radialGradient id="orb" cx="42%" cy="36%" r="68%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#9a9a9a" />
            <stop offset="100%" stopColor="#0e0e0e" />
          </radialGradient>
        </defs>

        <g filter="url(#duo)">
          <rect x="0" y="0" width="800" height="500" fill="#8c8c8c" />
          {horizon}
          {/* orb + its faint reflection */}
          <circle cx="400" cy="250" r="132" fill="url(#orb)" />
          <ellipse cx="400" cy="430" rx="120" ry="26" fill="#1c1c1c" opacity="0.5" />
          <circle cx="400" cy="250" r="132" fill="none" stroke="#efefef" strokeWidth="1" opacity="0.5" />
        </g>
      </svg>
      <figcaption className="flex items-center justify-between border-t-2 border-frame px-4 py-2 eyebrow">
        <span>Plate 01 · Duotone</span>
        <span>Navy → Cyan · SVG</span>
      </figcaption>
    </figure>
  );
}

// A real photo under the theme-aware duotone treatment (.duo in globals.css).
// Blacks → --duo-shadow, whites → --duo-highlight; flips with the pole.
export function DuotoneImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`duo ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}
