"use client";

import { adminFetch } from "@/data/admin";
import { useCallback, useEffect, useState } from "react";
import type { UserRole } from "@/data/admin-types";

type StaffUser = {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  active: boolean;
  createdAt: string;
};

export default function UsersManager() {
  const [users, setUsers] = useState<StaffUser[]>([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "marketing_editor" as UserRole,
  });
  const [toast, setToast] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await adminFetch("/api/admin/users");
    if (res.ok) {
      const data = await res.json();
      setUsers(data.users || []);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const createStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await adminFetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ name: "", email: "", password: "", role: "marketing_editor" });
      await load();
      flash("Staff user created.");
    } else {
      const d = await res.json();
      flash(d.error || "Unable to create user.");
    }
  };

  const updateUser = async (id: number, patch: { role?: UserRole; active?: boolean }) => {
    const res = await adminFetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    if (res.ok) {
      await load();
      flash("Permissions updated.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-midnight">
          Users &amp; Role-Based Access (RBAC)
        </h2>
        <p className="text-sm text-ash">
          Assign dedicated accounts for Marketing Editors, Sales Desk, and
          Service Advisors at Meghna Automobiles Ltd.
        </p>
      </div>

      {toast && (
        <div className="border-l-4 border-kia-red bg-white px-4 py-2.5 text-sm font-bold text-midnight shadow-sm">
          {toast}
        </div>
      )}

      <form
        onSubmit={createStaff}
        className="grid gap-4 border border-midnight/15 bg-white p-6 md:grid-cols-5"
      >
        <input
          required
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border border-midnight/20 px-3 py-2 text-sm"
        />
        <input
          required
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border border-midnight/20 px-3 py-2 text-sm"
        />
        <input
          required
          type="password"
          minLength={8}
          placeholder="Password (8+ chars)"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="border border-midnight/20 px-3 py-2 text-sm"
        />
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}
          className="border border-midnight/20 bg-white px-3 py-2 text-sm"
        >
          <option value="super_admin">Super Admin</option>
          <option value="marketing_editor">Marketing Editor</option>
          <option value="sales_desk">Sales Desk</option>
          <option value="service_advisor">Service Advisor</option>
        </select>
        <button type="submit" className="btn btn-sm btn-dark">
          + Add staff user
        </button>
      </form>

      <div className="divide-y divide-midnight/10 border border-midnight/15 bg-white">
        {users.map((u) => (
          <div
            key={u.id}
            className="flex flex-wrap items-center justify-between gap-4 p-5"
          >
            <div>
              <p className="font-bold text-midnight">{u.name}</p>
              <p className="text-xs text-ash">{u.email}</p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={u.role}
                onChange={(e) =>
                  updateUser(u.id, { role: e.target.value as UserRole })
                }
                className="border border-midnight/20 bg-white px-3 py-1.5 text-xs font-bold"
              >
                <option value="super_admin">Super Admin</option>
                <option value="marketing_editor">Marketing Editor</option>
                <option value="sales_desk">Sales Desk</option>
                <option value="service_advisor">Service Advisor</option>
              </select>
              <button
                type="button"
                onClick={() => updateUser(u.id, { active: !u.active })}
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  u.active
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {u.active ? "Active" : "Disabled"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
