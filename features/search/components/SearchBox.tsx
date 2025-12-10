"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function SearchBox() {
  const router = useRouter();

  const [type, setType] = useState<"posts" | "users">("posts");
  const [query, setQuery] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    router.push(`/search?type=${type}&query=${encodeURIComponent(query)}`);
  };

  return (
    <form
      onSubmit={submit}
      className="flex items-center gap-2 bg-[#0d1117] border border-[#30363d] rounded-lg px-3 py-1.5 focus-within:border-blue-500 transition"
    >
      <select
        value={type}
        onChange={(e) => setType(e.target.value as "posts" | "users")}
        className="bg-[#0d1117] text-gray-300 text-sm outline-none"
      >
        <option value="posts">Posts</option>
        <option value="users">Users</option>
      </select>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
        className="flex-1 bg-transparent text-gray-200 placeholder-gray-500 outline-none text-sm"
      />

      <button
        type="submit"
        className="text-gray-400 hover:text-gray-200 transition"
      >
        <Search size={18} />
      </button>
    </form>
  );
}
