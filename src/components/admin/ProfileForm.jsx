"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/client";
export default function ProfileForm() {
  const [me, setMe] = useState(null), [name, setName] = useState(""), [pw, setPw] = useState({ currentPassword: "", newPassword: "" }), [busy, setBusy] = useState(false);
  useEffect(() => { api("/api/auth/profile").then((d) => { setMe(d); setName(d.name); }).catch((e) => toast.error(e.message)); }, []);
  const run = async (body, ok) => { setBusy(true); try { await api("/api/auth/profile", { method: "PUT", body }); toast.success(ok); setPw({ currentPassword: "", newPassword: "" }); } catch (e) { toast.error(e.message); } setBusy(false); };
  return (
    <div className="mx-auto max-w-xl space-y-6"><h1 className="font-display text-3xl font-bold">My Profile</h1>
      <form onSubmit={(e) => { e.preventDefault(); run({ name }, "Profile updated"); }} className="space-y-4 rounded-3xl bg-white p-6"><h2 className="font-display text-xl text-brand">Basic Details</h2>
        <label className="block"><span className="lbl">Email (cannot be changed)</span><input disabled className="field bg-soft" value={me?.email || ""} readOnly /></label>
        <label className="block"><span className="lbl">Name</span><input required minLength={2} className="field" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <button disabled={busy} className="btn btn-dark">Save Name</button></form>
      <form onSubmit={(e) => { e.preventDefault(); run(pw, "Password changed"); }} className="space-y-4 rounded-3xl bg-white p-6"><h2 className="font-display text-xl text-brand">Change Password</h2>
        <label className="block"><span className="lbl">Current Password</span><input required type="password" autoComplete="current-password" className="field" value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} /></label>
        <label className="block"><span className="lbl">New Password (8 or more characters)</span><input required minLength={8} type="password" autoComplete="new-password" className="field" value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} /></label>
        <button disabled={busy} className="btn btn-brand">Change Password</button></form></div>
  );
}
