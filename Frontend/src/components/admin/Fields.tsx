"use client";

/* Form fields described by data, so every editor looks and behaves the same. */
import { useState } from "react";
import { uploadMedia } from "@/data/admin";
import { INPUT, LABEL, messageOf } from "./ui";

export type FieldSpec = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "lines" | "paragraphs" | "csv" | "number" | "checkbox" | "select" | "media";
  options?: readonly string[];
  wide?: boolean;
};

export type Values = Record<string, unknown>;

/* Lists are joined for editing and split again; the server removes blank entries. */
const SEPARATORS = { lines: "\n", paragraphs: "\n\n", csv: "," } as const;

export function MediaInput({ value, onChange, accept = "image/*" }: { value: string; onChange: (v: string) => void; accept?: string }) {
  const [status, setStatus] = useState("");

  const upload = async (file: File) => {
    setStatus("Uploading…");
    try {
      onChange(await uploadMedia(file));
      setStatus("Uploaded. Save to publish.");
    } catch (err) {
      setStatus(messageOf(err));
    }
  };

  return (
    <>
      <input value={value} onChange={(e) => onChange(e.target.value)} className={INPUT} />
      <span className="mt-1 flex flex-wrap items-center gap-2">
        <input
          type="file"
          accept={accept}
          onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
          className="text-xs font-normal normal-case"
        />
        <span role="status" className="text-xs font-normal normal-case text-midnight">
          {status}
        </span>
      </span>
    </>
  );
}

function Input({ field, value, onChange }: { field: FieldSpec; value: unknown; onChange: (v: unknown) => void }) {
  const type = field.type ?? "text";
  if (type === "checkbox") {
    return <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="ml-2 align-middle" />;
  }
  if (type === "select") {
    return (
      <select value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} className={INPUT}>
        {field.options!.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  }
  if (type === "media") {
    const video = field.name === "video";
    // An optional video is stored as "none", not as an empty address.
    return (
      <MediaInput
        value={String(value ?? "")}
        onChange={(v) => onChange(video ? v || null : v)}
        accept={video ? "video/mp4,video/webm" : "image/*"}
      />
    );
  }
  if (type === "number") {
    return <input type="number" step="any" value={String(value ?? 0)} onChange={(e) => onChange(Number(e.target.value))} className={INPUT} />;
  }
  if (type === "lines" || type === "paragraphs" || type === "csv") {
    const separator = SEPARATORS[type];
    const list = Array.isArray(value) ? value : [];
    return (
      <textarea
        rows={type === "csv" ? 1 : Math.min(10, Math.max(3, list.length + 1))}
        value={list.join(separator)}
        onChange={(e) => onChange(e.target.value.split(separator))}
        className={INPUT}
      />
    );
  }
  if (type === "textarea") {
    return <textarea rows={3} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} className={INPUT} />;
  }
  return <input value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} className={INPUT} />;
}

export default function Fields({ fields, values, onChange }: { fields: readonly FieldSpec[]; values: Values; onChange: (v: Values) => void }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {fields.map((field) => {
        const Wrapper = field.type === "media" ? "div" : "label";
        return (
          <Wrapper key={field.name} className={`${LABEL} ${field.wide ? "md:col-span-2" : ""}`}>
            {field.label}
            {field.type === "lines" && <span className="font-normal normal-case"> (one per line)</span>}
            {field.type === "paragraphs" && <span className="font-normal normal-case"> (blank line between paragraphs)</span>}
            <Input field={field} value={values[field.name]} onChange={(v) => onChange({ ...values, [field.name]: v })} />
          </Wrapper>
        );
      })}
    </div>
  );
}
