"use client";

import { useState } from "react";
import { login } from "@/features/auth/api/login";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setError(null);
    setLoading(true);

    try {
      await login({ email, password });
      router.push("/");
      router.refresh();
    } catch {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Sign in</h1>

      {error && (
        <p className="text-red-500 text-sm bg-red-500/10 p-2 rounded border border-red-500/30">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          className="
            w-full px-3 py-2 rounded-lg bg-[#0d1117] 
            border border-[#30363d] text-gray-200
            placeholder-gray-500
            focus:outline-none focus:ring-2 focus:ring-blue-600
          "
          placeholder="Email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="
            w-full px-3 py-2 rounded-lg bg-[#0d1117] 
            border border-[#30363d] text-gray-200
            placeholder-gray-500
            focus:outline-none focus:ring-2 focus:ring-blue-600
          "
          placeholder="Password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="
            w-full bg-blue-600 hover:bg-blue-500 
            text-white font-medium px-3 py-2 rounded-lg shadow
          "
          disabled={loading}
        >
          {loading ? "Signing in..." : "Login"}
        </button>

        <p className="text-gray-400 text-sm text-center">
          Dont have an account?{" "}
          <a href="/register" className="text-blue-400 hover:underline">
            Register
          </a>
        </p>
      </form>
    </div>
  );
}
