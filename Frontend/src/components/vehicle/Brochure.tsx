"use client";

import { useRef, useState } from "react";

const FIELD =
  "w-full border bg-transparent px-[10px] text-base text-midnight placeholder:text-midnight/60 focus:!border-midnight focus-visible:!outline-none";

type Errors = Partial<Record<"name" | "email" | "phone" | "address", string>>;

function check(d: Record<string, string>): Errors {
  const errors: Errors = {};
  if (d.name.length < 2) errors.name = "Please enter your name";
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) errors.email = "Please enter a valid email address";
  if (d.phone && d.phone.length < 6) errors.phone = "Please enter a valid phone number";
  if (!d.email && !d.phone) errors.phone = "Please enter a phone number or an email address";
  if (d.address.length < 5) errors.address = "Please enter your address";
  return errors;
}

/** "View a Brochure" link plus the form (Kia WSG form elements) that unlocks the download. */
export default function Brochure({
  slug,
  name,
  className,
  children,
}: {
  slug: string;
  name: string;
  className: string;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [failure, setFailure] = useState("");

  const open = () => {
    setErrors({});
    setFailure("");
    setState("idle");
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(
      [...new FormData(form)].map(([k, v]) => [k, String(v).trim()]),
    ) as Record<string, string>;
    const found = check(data);
    setErrors(found);
    setFailure("");
    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      (form.elements.namedItem(firstBad) as HTMLElement).focus();
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/brochure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, vehicleSlug: slug, vehicleName: name }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.error);
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = `kia-${slug}-brochure.pdf`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      setState("done");
    } catch (err) {
      setFailure((err instanceof Error && err.message) || "Unable to send the brochure. Please try again.");
      setState("idle");
    }
  };

  const props = (field: keyof Errors) => ({
    name: field,
    "aria-invalid": !!errors[field],
    "aria-describedby": errors[field] ? `brochure-${field}` : undefined,
    className: `${FIELD} ${errors[field] ? "border-[#EA0029]" : "border-midnight/20"}`,
  });
  const message = (field: keyof Errors) =>
    errors[field] && (
      <p id={`brochure-${field}`} className="mt-[5px] text-xs text-[#EA0029]">
        {errors[field]}
      </p>
    );

  return (
    <>
      <button type="button" onClick={open} aria-haspopup="dialog" className={className}>
        {children}
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="brochure-title"
        onClose={() => (document.body.style.overflow = "")}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto w-[min(480px,calc(100vw-2rem))] bg-white p-0 text-left font-normal text-midnight backdrop:bg-midnight/80"
      >
        <div className="relative px-6 pb-8 pt-14 md:px-10">
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="btn-close absolute right-0 top-0">
            ×
          </button>
          <h2 id="brochure-title" className="text-3xl font-light tracking-tight">
            Kia {name} Brochure
          </h2>

          {state === "done" ? (
            <div role="status">
              <p className="mt-4 text-base">Thank you. Your brochure has been downloaded.</p>
              <button type="button" onClick={() => dialog.current?.close()} className="btn btn-dark mt-6">
                Close
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="mt-4 space-y-4">
              <p className="text-sm text-midnight/75">
                Enter your details to download. Fields marked * are required; give a phone number, an email, or both.
              </p>
              <div>
                <input {...props("name")} style={{ height: 30 }} placeholder="Name *" aria-label="Name" autoComplete="name" />
                {message("name")}
              </div>
              <div>
                <input {...props("phone")} style={{ height: 30 }} type="tel" placeholder="Phone" aria-label="Phone" autoComplete="tel" />
                {message("phone")}
              </div>
              <div>
                <input {...props("email")} style={{ height: 30 }} type="email" placeholder="Email" aria-label="Email" autoComplete="email" />
                {message("email")}
              </div>
              <div>
                <textarea {...props("address")} rows={3} placeholder="Address *" aria-label="Address" autoComplete="street-address" style={{ paddingBlock: 10, display: "block" }} />
                {message("address")}
              </div>
              {failure && (
                <p role="alert" className="text-xs text-[#EA0029]">
                  {failure}
                </p>
              )}
              <button type="submit" disabled={state === "sending"} className="btn btn-dark w-full disabled:opacity-40">
                {state === "sending" ? "Preparing…" : "Download Brochure"}
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
