"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { getStoredAuth } from "@/services/authService";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    recoveryCellNumber: "",
    role: "User" as "User" | "BusinessOwner",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(form);
      const authData = getStoredAuth();
      if (authData?.role === "BusinessOwner") {
        router.push("/dashboard");
      } else if (authData?.role === "Admin") {
        router.push("/admin");
      } else {
        router.push("/");
      }
    } catch {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen hero-pattern flex items-center justify-center p-4 relative">
      <div className="absolute inset-0 hero-gradient opacity-10 z-0"></div>
      
      <div className="card w-full max-w-md relative z-10 animate-fade-in shadow-2xl border-green-100">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 text-green-800 rounded-xl mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-stone-900 mb-2">Create Account</h1>
          <p className="text-muted">Join the MzansiMarketplace community</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="label" htmlFor="username">Full Name / Username</label>
            <input
              id="username"
              className="input bg-cream-50"
              type="text"
              placeholder="Sipho Khumalo"
              value={form.username}
              onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
              required
            />
          </div>

          <div>
            <label className="label" htmlFor="email">Email Address</label>
            <input
              id="email"
              className="input bg-cream-50"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              required
            />
          </div>

          <div>
            <label className="label" htmlFor="recoveryCell">Recovery Cell Number (2FA Backup)</label>
            <input
              id="recoveryCell"
              className="input bg-cream-50"
              type="tel"
              placeholder="+27 82 123 4567"
              value={form.recoveryCellNumber}
              onChange={(e) => setForm((prev) => ({ ...prev, recoveryCellNumber: e.target.value }))}
            />
          </div>

          <div>
            <label className="label" htmlFor="password">Password</label>
            <input
              id="password"
              className="input bg-cream-50"
              type="password"
              placeholder="Create a strong password"
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
              required
              minLength={8}
            />
          </div>

          <div>
            <label className="label" htmlFor="role">I want to...</label>
            <div className="grid grid-cols-2 gap-3 mt-2">
              <label 
                className={`cursor-pointer border-2 rounded-xl p-4 flex flex-col items-center gap-2 transition-all ${
                  form.role === "User" 
                    ? "border-green-600 bg-green-50 shadow-sm" 
                    : "border-border bg-white hover:border-green-300"
                }`}
              >
                <input 
                  type="radio" 
                  name="role" 
                  value="User" 
                  className="sr-only"
                  checked={form.role === "User"}
                  onChange={() => setForm(prev => ({ ...prev, role: "User" }))}
                />
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${form.role === "User" ? "text-green-600" : "text-stone-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span className={`font-semibold text-sm ${form.role === "User" ? "text-green-900" : "text-stone-600"}`}>Shop & Browse</span>
              </label>

              <label 
                className={`cursor-pointer border-2 rounded-xl p-4 flex flex-col items-center gap-2 transition-all ${
                  form.role === "BusinessOwner" 
                    ? "border-green-600 bg-green-50 shadow-sm" 
                    : "border-border bg-white hover:border-green-300"
                }`}
              >
                <input 
                  type="radio" 
                  name="role" 
                  value="BusinessOwner" 
                  className="sr-only"
                  checked={form.role === "BusinessOwner"}
                  onChange={() => setForm(prev => ({ ...prev, role: "BusinessOwner" }))}
                />
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${form.role === "BusinessOwner" ? "text-green-600" : "text-stone-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className={`font-semibold text-sm text-center ${form.role === "BusinessOwner" ? "text-green-900" : "text-stone-600"}`}>Sell as Business</span>
              </label>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm font-medium border border-red-100 flex items-start gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary w-full py-3 mt-4 text-lg shadow-lg hover:shadow-xl transition-all"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating Account...
              </span>
            ) : "Create Account"}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-border pt-6">
          <p className="text-stone-600">
            Already have an account?{" "}
            <Link href="/login" className="text-green-700 hover:text-green-800 font-bold transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}