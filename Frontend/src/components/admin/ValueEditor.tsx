"use client";

/*
 * Edits any piece of a vehicle page's text, following its shape: text boxes for
 * words, one box per line for lists, and a group for each nested part.
 */
import { INPUT, LABEL } from "./ui";

type Path = string;

/* Lists of plain text that can be any length. Other lists keep their size. */
const LINE_LISTS = new Set(["body"]);
/* Lists where entries can be added or removed, with what a new one looks like. */
const GROWABLE: Record<Path, Record<string, unknown>> = {
  "colours.items": { key: "", name: "", swatch: "#000000" },
  "experience.items": { title: "", text: "" },
  exteriorColors: { name: "", swatch: "#000000" },
  interiorColors: { name: "", swatch: "#000000" },
  dimensions: { label: "", value: "" },
};

const HELP: Record<string, string> = { key: "Folder of the 360° pictures", swatch: "Colour like #05141f", frames: "Number of 360° pictures" };

export const labelOf = (name: string) => name.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

export default function ValueEditor({
  name,
  value,
  onChange,
  path = name,
}: {
  name: string;
  value: unknown;
  onChange: (v: unknown) => void;
  path?: Path;
}) {
  const label = /^\d+$/.test(name) ? `#${Number(name) + 1}` : labelOf(name);

  if (typeof value === "number") {
    return (
      <label className={LABEL}>
        {label}
        {HELP[name] && <span className="font-normal normal-case"> ({HELP[name]})</span>}
        <input type="number" step="any" value={value} onChange={(e) => onChange(Number(e.target.value))} className={INPUT} />
      </label>
    );
  }

  if (typeof value === "string") {
    const long = value.length > 70 || name === "text";
    return (
      <label className={`${LABEL} ${long ? "md:col-span-2" : ""}`}>
        {label}
        {HELP[name] && <span className="font-normal normal-case"> ({HELP[name]})</span>}
        {long ? (
          <textarea rows={3} value={value} onChange={(e) => onChange(e.target.value)} className={INPUT} />
        ) : (
          <input value={value} onChange={(e) => onChange(e.target.value)} className={INPUT} />
        )}
      </label>
    );
  }

  if (Array.isArray(value) && LINE_LISTS.has(name)) {
    return (
      <label className={`${LABEL} md:col-span-2`}>
        {label} <span className="font-normal normal-case">(one paragraph per line)</span>
        <textarea rows={4} value={value.join("\n")} onChange={(e) => onChange(e.target.value.split("\n"))} className={INPUT} />
      </label>
    );
  }

  const blank = GROWABLE[path];
  const entries = Object.entries(value as Record<string, unknown>);
  const set = (key: string, v: unknown) =>
    onChange(Array.isArray(value) ? value.map((old, i) => (String(i) === key ? v : old)) : { ...(value as object), [key]: v });

  return (
    <fieldset className="space-y-3 border border-midnight/15 p-4 md:col-span-2">
      <legend className="px-1 text-xs font-bold uppercase tracking-wider">{label}</legend>
      <div className="grid gap-3 md:grid-cols-2">
        {entries.map(([key, child]) => (
          <div key={key} className={typeof child === "object" || String(child).length > 70 || key === "text" ? "md:col-span-2" : ""}>
            <ValueEditor name={key} value={child} onChange={(v) => set(key, v)} path={Array.isArray(value) ? `${path}.*` : `${path}.${key}`} />
            {blank && Array.isArray(value) && (
              <button
                type="button"
                onClick={() => onChange(value.filter((_, i) => String(i) !== key))}
                className="mt-1 text-xs font-bold text-kia-red underline"
              >
                Remove #{Number(key) + 1}
              </button>
            )}
          </div>
        ))}
      </div>
      {blank && Array.isArray(value) && (
        <button type="button" onClick={() => onChange([...value, { ...blank }])} className="btn btn-sm btn-outline">
          + Add
        </button>
      )}
    </fieldset>
  );
}
