"use client";

import { useState } from "react";
import { saveProfile, type Profile } from "./profile";

const FIELD = "mt-1.5 w-full border border-midnight/20 bg-white px-3 py-2 text-sm focus:border-midnight";

export default function Settings({ profile }: { profile: Profile }) {
  const [saved, setSaved] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    saveProfile({ name: String(form.get("name")).trim(), email: String(form.get("email")).trim() });
    setSaved(true);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-light tracking-tight">Settings</h1>
      <div className="max-w-2xl">
        <form key={`${profile.name}|${profile.email}`} onSubmit={submit} onChange={() => setSaved(false)} className="space-y-4 bg-white p-6">
          <h2 className="text-base font-bold">Your Profile</h2>
          <label className="block text-xs font-bold text-ash">
            Name
            <input name="name" required pattern=".*\S.*" defaultValue={profile.name} className={FIELD} />
          </label>
          <label className="block text-xs font-bold text-ash">
            Email
            <input name="email" type="email" required defaultValue={profile.email} className={FIELD} />
          </label>
          <div className="flex items-center gap-3">
            <button type="submit" className="btn btn-dark btn-sm">
              Save Profile
            </button>
            {saved && (
              <span role="status" className="text-xs text-midnight">
                Saved.
              </span>
            )}
          </div>
        </form>

      </div>
    </div>
  );
}
