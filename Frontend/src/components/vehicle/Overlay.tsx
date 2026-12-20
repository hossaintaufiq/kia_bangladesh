"use client";

import { useEffect, useRef } from "react";

type Props = {
  label: string;
  onClose: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  children: React.ReactNode;
};

/** Full-screen popup: Escape closes, arrow keys step, focus returns on close. */
export default function Overlay({ label, onClose, onPrevious, onNext, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.querySelector("button")?.focus();
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowLeft") onPrevious?.();
    if (e.key === "ArrowRight") onNext?.();
    if (e.key !== "Tab") return;
    const items = ref.current?.querySelectorAll("button");
    if (!items?.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const arrow = "btn-close absolute top-1/2 -translate-y-1/2";

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-midnight/95 px-4 py-20 md:px-24"
    >
      <button type="button" onClick={onClose} aria-label="Close" className="btn-close absolute right-4 top-4">
        ×
      </button>
      {children}
      {onPrevious && (
        <button type="button" onClick={onPrevious} aria-label="Previous" className={`${arrow} left-2 md:left-6`}>
          ‹
        </button>
      )}
      {onNext && (
        <button type="button" onClick={onNext} aria-label="Next" className={`${arrow} right-2 md:right-6`}>
          ›
        </button>
      )}
    </div>
  );
}
