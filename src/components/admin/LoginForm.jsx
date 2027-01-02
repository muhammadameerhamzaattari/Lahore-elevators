"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { ArrowUpDown, Lock } from "lucide-react";
import { api } from "@/lib/client";
export default function LoginForm() {
  const [f, setF] = useState({ email: "", password: "" }), [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true);
    try { await api("/api/auth/login", { method: "POST", body: f }); toast.success("Login successful"); window.location.assign("/admin"); } // full page load so the new login cookie is used
    catch (err) { toast.error(err.message); setBusy(false); }
  };
  return (
    <main className="grid min-h-screen place-items-center bg-ink p-4">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-[28px] bg-white p-8 shadow-2xl">
        <div className="text-center"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand text-white"><ArrowUpDown /></span><h1 className="mt-4 font-display text-3xl font-bold">Admin Login</h1><p className="text-sm text-steel">Lahore Elevators</p></div>
        <label className="block"><span className="lbl">Email</span><input required type="email" autoComplete="username" className="field" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
        <label className="block"><span className="lbl">Password</span><input required type="password" autoComplete="current-password" className="field" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></label>
        <button disabled={busy} className="btn btn-brand w-full"><Lock size={16} />{busy ? "Please wait..." : "Login"}</button>
      </form>
    </main>
  );
}
