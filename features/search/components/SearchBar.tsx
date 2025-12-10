"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function SearchBar() {
  const [text, setText] = useState("");
  const router = useRouter();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length === 0) return;

    router.push(`/search?query=${encodeURIComponent(text)}`);
  };

  return (
    <form onSubmit={submit} className="flex gap-2 mb-6">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search posts or users..."
        className="flex-1 border rounded p-2"
      />

      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Search
      </button>
    </form>
  );
}
