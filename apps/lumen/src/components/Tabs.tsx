import { useRef, type KeyboardEvent, type ReactNode } from "react";

// Accessible tabs: arrow keys move between tabs, Home and End jump to the
// ends, and only the selected tab is in the tab order.
export function Tabs({
  id,
  label,
  names,
  active,
  onSelect,
  className = "",
}: {
  id: string;
  label: string;
  names: ReactNode[];
  active: number;
  onSelect: (i: number) => void;
  className?: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const n = names.length;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (active + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (active - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    onSelect(next);
    refs.current[next]?.focus();
  };

  return (
    <div className={`tabs ${className}`} role="tablist" aria-label={label} onKeyDown={onKey}>
      {names.map((name, i) => (
        <button
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="tab"
          id={`${id}-tab-${i}`}
          aria-selected={i === active}
          aria-controls={`${id}-panel`}
          tabIndex={i === active ? 0 : -1}
          className={i === active ? "tabs__tab tabs__tab--on" : "tabs__tab"}
          onClick={() => onSelect(i)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
