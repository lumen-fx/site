import type { ReactNode } from "react";

// One band of the page: a short kicker, a headline that carries the claim,
// a lede, then whatever proves it.
export function Section({
  id,
  kicker,
  title,
  lede,
  children,
  className = "",
}: {
  id: string;
  kicker: string;
  title: string;
  lede?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`section ${className}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="section__head">
        <p className="section__kicker">{kicker}</p>
        <h2 className="section__title" id={`${id}-title`}>
          {title}
        </h2>
        {lede ? <p className="section__lede">{lede}</p> : null}
      </div>
      {children}
    </section>
  );
}
