import type { Shot } from "../data";

// A screenshot of a Lumen app in a plain window frame. The frame is drawn by
// the page; the picture inside it is what Lumen rendered. Below the fold the
// image loads lazily.
export function Window({
  shot,
  eager = false,
  className = "",
  sizes = "(max-width: 760px) 100vw, 760px",
}: {
  shot: Shot;
  eager?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`window ${className}`}>
      <div className="window__bar" aria-hidden="true">
        <span className="window__title">{shot.title}</span>
      </div>
      <img
        className="window__img"
        src={`${shot.src}-1x.webp`}
        srcSet={`${shot.src}-1x.webp ${shot.w}w, ${shot.src}-2x.webp ${shot.w * 2}w`}
        sizes={sizes}
        width={shot.w}
        height={shot.h}
        alt={shot.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        {...(eager ? { fetchpriority: "high" } : {})}
      />
    </div>
  );
}
