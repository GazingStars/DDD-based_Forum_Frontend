"use client";

import { useState } from "react";
import { register } from "@/features/auth/api/register";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      await register({ email, username, password });
      router.push("/login");
    } catch {
      setError(
        "Registration failed. Check your Email and length of the password (min 3)."
      );
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Create an account</h1>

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
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="
            w-full px-3 py-2 rounded-lg bg-[#0d1117] 
            border border-[#30363d] text-gray-200
            placeholder-gray-500
            focus:outline-none focus:ring-2 focus:ring-blue-600
          "
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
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
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          className="
            w-full bg-blue-600 hover:bg-blue-500 
            text-white font-medium px-3 py-2 rounded-lg shadow
          "
        >
          Register
        </button>

        <p className="text-gray-400 text-sm text-center">
          Already have an account?{" "}
          <a href="/login" className="text-blue-400 hover:underline">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}
