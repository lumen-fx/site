import { Highlighted } from "../lib/highlight";

// An editable code area that keeps the syntax colours. The highlighted copy is
// drawn underneath and a transparent textarea with the same metrics sits on
// top, so the caret, selection, undo and paste are the browser's own.
export function Editor({
  id,
  value,
  label,
  onChange,
  onRun,
  onIntent,
}: {
  id: string;
  value: string;
  label: string;
  onChange: (next: string) => void;
  onRun: () => void;
  onIntent: () => void;
}) {
  const lines = value.split("\n");
  const widest = lines.reduce((w, line) => Math.max(w, line.length), 0);
  // Wide enough for the longest line, so the wrapper scrolls sideways and the
  // two layers never disagree about wrapping.
  const size = { width: `max(100%, ${widest + 3}ch)` };

  return (
    <div className="editor">
      <div className="editor__layers">
        <pre className="editor__paint" aria-hidden="true" style={size}>
          <code>
            <Highlighted code={value + "\n"} />
          </code>
        </pre>
        <textarea
          id={id}
          className="editor__input"
          style={size}
          value={value}
          rows={lines.length}
          wrap="off"
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          aria-label={label}
          onChange={(event) => onChange(event.target.value)}
          onFocus={onIntent}
          onPointerDown={onIntent}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
              event.preventDefault();
              onRun();
            }
          }}
        />
      </div>
    </div>
  );
}
