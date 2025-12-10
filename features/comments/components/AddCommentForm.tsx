"use client";

import { useState } from "react";
import { addComment } from "@/features/comments/api/addComment";
import { useRouter } from "next/navigation";

export function AddCommentForm({ postId }: { postId: string }) {
  const router = useRouter();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      await addComment(postId, content);
      setContent("");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mt-6">
      <textarea
        className="w-full p-3 rounded-lg bg-[#0d1117] border border-[#30363d] text-gray-200 focus:outline-none focus:border-blue-500"
        rows={3}
        placeholder="Write a comment..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />

      <button
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-lg transition"
      >
        {loading ? "Posting..." : "Post Comment"}
      </button>
    </form>
  );
}
