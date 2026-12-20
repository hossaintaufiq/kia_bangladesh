"use client";

import { useState } from "react";
import { api } from "@/data/admin";
import type { UserRole } from "@/data/admin-types";
import { INPUT, PageTitle, Toast, useData, useToast } from "./ui";

type StaffUser = { id: number; email: string; name: string; role: UserRole; active: boolean };

const ROLES: { value: UserRole; label: string }[] = [
  { value: "super_admin", label: "Super Admin" },
  { value: "marketing_editor", label: "Marketing Editor" },
  { value: "sales_desk", label: "Sales Desk" },
  { value: "service_advisor", label: "Service Advisor" },
];

const EMPTY = { name: "", email: "", password: "", role: "marketing_editor" as UserRole };

const options = ROLES.map((r) => (
  <option key={r.value} value={r.value}>
    {r.label}
  </option>
));

export default function UsersManager() {
  const { data, error, reload } = useData<{ users: StaffUser[] }>("/users");
  const { toast, run } = useToast();
  const [form, setForm] = useState(EMPTY);

  const change = async (action: () => Promise<unknown>, message: string) => {
    const ok = await run(action, message);
    if (ok) await reload();
    return ok;
  };

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    if (await change(() => api("/users", "POST", form), "Staff user added.")) setForm(EMPTY);
  };

  return (
    <div className="space-y-6">
      <PageTitle title="Users & Roles" intro="Records of staff and their roles. For now only the main admin account can sign in." />
      <Toast message={toast ?? error} />

      <form onSubmit={create} className="grid gap-4 border border-midnight/15 bg-white p-6 md:grid-cols-5">
        <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={INPUT} />
        <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={INPUT} />
        <input
          required
          type="password"
          minLength={8}
          autoComplete="new-password"
          placeholder="Password (8+ characters)"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className={INPUT}
        />
        <select aria-label="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })} className={INPUT}>
          {options}
        </select>
        <button type="submit" className="btn btn-sm btn-dark">
          + Add staff user
        </button>
      </form>

      <ul className="divide-y divide-midnight/10 border border-midnight/15 bg-white empty:hidden">
        {data?.users.map((user) => (
          <li key={user.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              <p className="font-bold">{user.name}</p>
              <p className="text-xs text-ash">{user.email}</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-bold">
              <select
                aria-label={`Role of ${user.name}`}
                value={user.role}
                onChange={(e) => change(() => api(`/users/${user.id}`, "PATCH", { role: e.target.value }), "Role updated.")}
                className="border border-midnight/20 bg-white px-3 py-1.5"
              >
                {options}
              </select>
              <button
                type="button"
                onClick={() => change(() => api(`/users/${user.id}`, "PATCH", { active: !user.active }), "Updated.")}
                className={`rounded-full px-3 py-1 ${user.active ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"}`}
              >
                {user.active ? "Active" : "Disabled"}
              </button>
              <button
                type="button"
                onClick={() => window.confirm(`Delete ${user.name}?`) && change(() => api(`/users/${user.id}`, "DELETE"), "Deleted.")}
                className="text-kia-red underline"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
