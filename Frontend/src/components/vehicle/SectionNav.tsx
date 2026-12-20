"use client";

import { useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";

const TABS = [
  { id: "features", label: "Features" },
  { id: "gallery", label: "Gallery" },
  { id: "specifications", label: "Specification" },
];

/** Sticky Features / Gallery / Specification tabs. */
export default function SectionNav({ name }: { name: string }) {
  const { scrollY } = useScroll();
  const [active, setActive] = useState("");
  const [underHeader, setUnderHeader] = useState(true);

  useMotionValueEvent(scrollY, "change", (y) => {
    // Mirrors the header, which hides while scrolling down.
    setUnderHeader(!(y > (scrollY.getPrevious() ?? 0) && y > 260));
    const current = TABS.filter(
      (t) => (document.getElementById(t.id)?.getBoundingClientRect().top ?? Infinity) <= 200,
    ).pop();
    setActive(current?.id ?? "");
  });

  return (
    <nav
      aria-label={`Kia ${name} sections`}
      className={`sticky z-40 border-b border-midnight/10 bg-white/95 backdrop-blur transition-[top] duration-500 ${
        underHeader ? "top-[72px] md:top-[84px]" : "top-0"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1300px] items-stretch justify-between px-6 min-[375px]:px-[31px] md:px-16 lg:px-12">
        <p className="hidden self-center text-base font-bold text-midnight md:block">Kia {name}</p>
        <ul className="flex w-full justify-between gap-6 md:w-auto md:justify-end md:gap-10">
          {TABS.map((t) => (
            <li key={t.id} className="flex">
              <a
                href={`#${t.id}`}
                aria-current={active === t.id ? "true" : undefined}
                className={`flex items-center border-t-2 text-sm transition-colors ${
                  active === t.id
                    ? "border-midnight font-bold text-midnight"
                    : "border-transparent text-midnight/60 hover:text-midnight"
                }`}
              >
                {t.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
