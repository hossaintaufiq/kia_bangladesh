"use client";

import { useEffect, useRef } from "react";

/** Popup for editors, so editing starts where you are without scrolling. */
export default function Modal({
  label,
  message,
  onClose,
  children,
}: {
  label: string;
  /** Result of the last action, shown inside the popup. */
  message?: string | null;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      // Escape closes; a click outside does not, so typing is not lost by accident.
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[90vh] w-[min(64rem,calc(100vw-3rem))] overflow-y-auto overscroll-contain bg-white p-0 text-midnight backdrop:bg-midnight/70"
    >
      {children}
      {message && (
        <p role="status" className="sticky bottom-0 border-l-4 border-kia-red bg-stone px-6 py-3 text-sm font-bold">
          {message}
        </p>
      )}
    </dialog>
  );
}
