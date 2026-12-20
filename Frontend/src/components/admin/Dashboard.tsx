"use client";

import { useEffect, useRef, useState } from "react";
import type { Overview } from "@/data/admin";

/* One series per chart, so one hue (the validated default blue). Text stays ink. */
const BLUE = "#2a78d6";
const STATUS = {
  critical: { color: "#d03b3b", icon: "!", word: "Urgent" },
  warning: { color: "#fab219", icon: "▲", word: "To do" },
} as const;

const fmt = (n: number) => n.toLocaleString("en-US");
const CARD = "bg-white p-6";

function Heading({ title, note }: { title: string; note: string }) {
  return (
    <div className="mb-5">
      <h3 className="text-base font-bold text-midnight">{title}</h3>
      <p className="text-xs text-ash">{note}</p>
    </div>
  );
}

function Bars({ rows, suffix = "", share }: { rows: { label: string; value: number }[]; suffix?: string; share?: boolean }) {
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <ul className="space-y-2.5">
      {rows.map((r) => (
        <li key={r.label} title={`${r.label}: ${fmt(r.value)}${suffix}`} className="group grid grid-cols-[9.5rem_1fr] items-center gap-3 text-xs">
          <span className="truncate text-midnight/80">{r.label}</span>
          <span className="flex items-center gap-2">
            <span className="h-3 rounded-r group-hover:opacity-75" style={{ width: `${(r.value / max) * 75}%`, background: BLUE }} />
            <span className="font-bold tabular-nums text-midnight">
              {fmt(r.value)}
              {suffix}
              {share && <span className="ml-1 font-normal text-ash">({Math.round((r.value / max) * 100)}%)</span>}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Trend({ labels, values }: { labels: string[]; values: number[] }) {
  const [hover, setHover] = useState<number | null>(null);
  // Draw at the card's real width, so text stays one size on wide screens.
  const box = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(1000);
  useEffect(() => {
    const ro = new ResizeObserver(([entry]) => setW(Math.max(320, Math.round(entry.contentRect.width))));
    ro.observe(box.current!);
    return () => ro.disconnect();
  }, []);
  const H = 240;
  const top = Math.ceil(Math.max(...values) / 500) * 500;
  const x = (i: number) => 50 + (i * (W - 110)) / (values.length - 1);
  const y = (v: number) => H - 28 - (v / top) * (H - 48);
  const shown = hover ?? values.length - 1;
  return (
    <div ref={box}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Weekly visitors, from ${fmt(values[0])} to ${fmt(values[values.length - 1])}`}
        className="w-full"
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          const px = ((e.clientX - box.left) / box.width) * W;
          const i = Math.round((px - 50) / ((W - 110) / (values.length - 1)));
          setHover(Math.max(0, Math.min(values.length - 1, i)));
        }}
        onPointerLeave={() => setHover(null)}
      >
        {[0, 0.5, 1].map((f) => (
          <g key={f}>
            <line x1="50" x2={W - 60} y1={y(top * f)} y2={y(top * f)} stroke="#05141f" strokeOpacity="0.1" />
            <text x="42" y={y(top * f) + 4} textAnchor="end" fontSize="12" fill="#5d666d">
              {fmt(top * f)}
            </text>
          </g>
        ))}
        {labels.map((l, i) =>
          i % 2 === 1 ? (
            <text key={l} x={x(i)} y={H - 6} textAnchor="middle" fontSize="12" fill="#5d666d">
              {l}
            </text>
          ) : null,
        )}
        <polyline points={values.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke={BLUE} strokeWidth="2" strokeLinejoin="round" />
        {hover !== null && <line x1={x(hover)} x2={x(hover)} y1="20" y2={H - 28} stroke="#05141f" strokeOpacity="0.3" />}
        <circle cx={x(shown)} cy={y(values[shown])} r="5" fill={BLUE} stroke="#fff" strokeWidth="2" />
      </svg>
      <p className="mt-2 text-xs text-midnight" aria-live="polite">
        Week of {labels[shown]}: <strong>{fmt(values[shown])}</strong> visitors
      </p>
      <details className="mt-2 text-xs text-ash">
        <summary className="cursor-pointer">View as table</summary>
        <table className="mt-2">
          <tbody>
            {labels.map((l, i) => (
              <tr key={l}>
                <td className="pr-6">Week of {l}</td>
                <td className="text-right tabular-nums">{fmt(values[i])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}

export default function Dashboard({ data }: { data: Overview }) {
  const { engagement: e, website: w } = data;
  const total = (key: "trims" | "photos") => w.models.reduce((n, m) => n + m[key], 0);
  const sample = e.sample && (
    <span className="border border-midnight/30 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-midnight">
      Sample data
    </span>
  );
  return (
    <div className="space-y-10">
      <header>
        <p className="text-xs font-bold uppercase tracking-widest text-kia-red">Meghna Automobiles Ltd.</p>
        <h1 className="mt-1 text-3xl font-light tracking-tight">Dashboard</h1>
        <p className="mt-3 max-w-3xl text-sm text-midnight/80">
          The website presents <strong>{w.models.length} models</strong> with <strong>{total("trims")} trims</strong>,{" "}
          <strong>{total("photos")} gallery photos</strong> and a brochure for{" "}
          <strong>{w.models.filter((m) => m.brochure).length}</strong> of them. Visitors can book a test drive or service,
          send an enquiry and download a brochure.
        </p>
      </header>

      <section aria-labelledby="attention" className={CARD}>
        <h2 id="attention" className="mb-4 text-lg font-bold">
          Needs Attention
        </h2>
        <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2">
          {w.attention.map((a) => {
            const s = STATUS[a.level as keyof typeof STATUS];
            return (
              <li key={a.title} className="flex gap-3 text-sm">
                <span aria-hidden className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-midnight" style={{ boxShadow: `inset 0 0 0 2px ${s.color}` }}>
                  {s.icon}
                </span>
                <span>
                  <strong>
                    {s.word}: {a.title}.
                  </strong>{" "}
                  <span className="text-midnight/70">{a.text}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="engagement" className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <h2 id="engagement" className="text-lg font-bold">
            Engagement
          </h2>
          {sample}
          {e.sample && <p className="text-xs text-ash">Illustrative figures only. No visitor tracking is connected.</p>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {e.kpis.map((k) => (
            <div key={k.label} className={CARD}>
              <p className="text-xs text-ash">{k.label}</p>
              <p className="mt-2 text-3xl font-bold">{k.value}</p>
              <p className="mt-1 text-xs" style={{ color: k.change < 0 ? "#b02a2a" : "#006300" }}>
                {k.change < 0 ? "▼" : "▲"} {Math.abs(k.change)}% <span className="text-ash">{k.note}</span>
              </p>
            </div>
          ))}
        </div>
        <div className={CARD}>
          <Heading title="Weekly Visitors" note="Sample data · last 12 weeks" />
          <Trend labels={e.weeks} values={e.visitors} />
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className={CARD}>
            <Heading title="Most Viewed Models" note="Sample data · page views, last 4 weeks" />
            <Bars rows={e.models} />
          </div>
          <div className="space-y-4">
            <div className={CARD}>
              <Heading title="Visitor Journey" note="Sample data · how far visitors go, last 4 weeks" />
              <Bars rows={e.journey} share />
            </div>
            <div className={CARD}>
              <Heading title="Where Visitors Come From" note="Sample data · share of visits, last 4 weeks" />
              <Bars rows={e.sources} suffix="%" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="website" className="space-y-4">
        <h2 id="website" className="text-lg font-bold">
          Website Content
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className={CARD}>
            <Heading title="Models by Category" note="Vehicles on the website" />
            <Bars rows={w.categories} />
          </div>
          <div className={CARD}>
            <Heading title="News by Category" note="Published articles" />
            <Bars rows={w.news} />
          </div>
        </div>
        <div className={`${CARD} overflow-x-auto`}>
          <Heading title="Model Coverage" note="What each vehicle page offers" />
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-ash">
              <tr>
                {["Model", "Category", "Trims", "360° colours", "Gallery photos", "Brochure"].map((h) => (
                  <th key={h} className="border-b border-midnight/20 py-2 pr-4 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {w.models.map((m) => (
                <tr key={m.name} className="border-b border-midnight/10">
                  <td className="py-2 pr-4 font-bold">Kia {m.name}</td>
                  <td className="pr-4">{m.category}</td>
                  <td className="pr-4">{m.trims}</td>
                  <td className="pr-4">{m.colours360 || "Still image"}</td>
                  <td className="pr-4">{m.photos}</td>
                  <td>{m.brochure ? "Demo PDF" : "Missing"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
