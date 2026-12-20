"use client";

import { useState } from "react";
import { api, type Profile } from "@/data/admin";
import { INPUT, LABEL, PageTitle, Toast, useToast } from "./ui";

export default function Settings({ profile, onSaved }: { profile: Profile; onSaved: (p: Profile) => void }) {
  const { toast, run } = useToast();
  const [draft, setDraft] = useState(profile);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    run(async () => onSaved((await api<{ profile: Profile }>("/profile", "PUT", draft)).profile), "Saved.");
  };

  return (
    <div className="max-w-2xl space-y-4">
      <PageTitle title="Settings" intro="The name and email shown in this panel. They do not change the sign-in." />
      <form onSubmit={submit} className="space-y-4 bg-white p-6">
        <label className={LABEL}>
          Name
          <input required value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className={INPUT} />
        </label>
        <label className={LABEL}>
          Email
          <input required type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} className={INPUT} />
        </label>
        <button type="submit" className="btn btn-dark btn-sm">
          Save profile
        </button>
        <Toast message={toast} />
      </form>
    </div>
  );
}
