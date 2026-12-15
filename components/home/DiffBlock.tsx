import type { DiffLine } from "@/content/types";

const signs: Record<DiffLine["kind"], string> = {
  file: "",
  hunk: "",
  ctx: " ",
  add: "+",
  del: "−",
  note: "#",
};

/**
 * Diff set straight on the page, like a terminal: a `# file · +n −n` comment
 * line, then red/green rows. Colour is never the only cue (+/− signs).
 */
export function DiffBlock({ lines, label }: { lines: DiffLine[]; label: string }) {
  const file = lines.find((line) => line.kind === "file")?.text ?? "";
  const rows = lines.filter((line) => line.kind !== "file");
  const added = rows.filter((line) => line.kind === "add").length;
  const removed = rows.filter((line) => line.kind === "del").length;

  return (
    <figure className="min-w-0">
      <figcaption className="font-mono text-[0.8rem] text-diff-ctx">
        # {file} · <span className="text-diff-add">+{added}</span>
        {removed > 0 ? <span className="text-diff-del"> −{removed}</span> : null}
      </figcaption>
      <pre
        tabIndex={0}
        aria-label={`${label} — ${file}`}
        className="mt-3 overflow-x-auto pb-2 font-mono text-[0.78rem] leading-[1.75] md:text-[0.8125rem]"
      >
        <code className="diff-plain block min-w-max">
          {rows.map((line, index) => (
            <span key={index} className="diff-row" data-kind={line.kind}>
              <span className="select-none">{signs[line.kind]}</span>
              <span>{line.text || " "}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
