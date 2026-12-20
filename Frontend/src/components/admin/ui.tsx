"use client";

/* Pieces every admin screen shares. */
import { useCallback, useEffect, useState } from "react";
import { api } from "@/data/admin";

export const INPUT = "mt-1 w-full border border-midnight/20 bg-white px-3 py-2 text-sm font-normal normal-case text-midnight";
export const LABEL = "block text-xs font-bold uppercase text-ash";

export const messageOf = (err: unknown) => (err instanceof Error ? err.message : "Something went wrong.");

/** Loads a CMS address, and again when `reload` is called. */
export function useData<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      setData(await api<T>(path));
      setError(null);
    } catch (err) {
      setError(messageOf(err));
    }
  }, [path]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    reload();
  }, [reload]);

  return { data, error, reload };
}

/** A short message after an action. `run` shows the error if the action fails. */
export function useToast() {
  const [toast, setToast] = useState<string | null>(null);

  const flash = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => setToast((current) => (current === message ? null : current)), 4000);
  }, []);

  const run = useCallback(
    async (action: () => Promise<unknown>, success?: string) => {
      try {
        await action();
        if (success) flash(success);
        return true;
      } catch (err) {
        flash(messageOf(err));
        return false;
      }
    },
    [flash],
  );

  return { toast, flash, run };
}

export function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p role="status" className="border-l-4 border-kia-red bg-white px-4 py-2.5 text-sm font-bold shadow-sm">
      {message}
    </p>
  );
}

export function PageTitle({ title, intro, children }: { title: string; intro: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-light tracking-tight">{title}</h1>
        <p className="text-sm text-ash">{intro}</p>
      </div>
      {children}
    </div>
  );
}

export const Notice = ({ children }: { children: React.ReactNode }) => (
  <p className="bg-white p-8 text-center text-sm text-ash">{children}</p>
);
