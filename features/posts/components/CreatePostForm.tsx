"use client";

import { useState } from "react";
import { createPost } from "../api/createPost";
import { CreatePostRequest } from "@/types/post";
import { useRouter } from "next/navigation";

export function CreatePostForm({
  categories,
}: {
  categories: { id: string; name: string }[];
}) {
  const router = useRouter();

  const [form, setForm] = useState<CreatePostRequest>({
    title: "",
    content: "",
    categoryId: categories[0]?.id ?? "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const newPost = await createPost(form);
      router.push(`/posts/${newPost.id}`);
    } catch (err) {
      console.error("Failed to create post", err);
      alert("Failed to create post");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Title */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Title</label>
        <input
          className="
            w-full px-3 py-2 rounded-lg border border-[#30363d]
            bg-[#0d1117] text-gray-200 
            focus:outline-none focus:ring-2 focus:ring-blue-600
          "
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
      </div>

      {/* Content */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Content</label>
        <textarea
          rows={8}
          className="
            w-full px-3 py-2 rounded-lg border border-[#30363d]
            bg-[#0d1117] text-gray-200 resize-none
            focus:outline-none focus:ring-2 focus:ring-blue-600
          "
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          required
        />
      </div>

      {/* Category */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Category</label>
        <select
          className="
            w-full px-3 py-2 rounded-lg border border-[#30363d]
            bg-[#0d1117] text-gray-200 
            focus:outline-none focus:ring-2 focus:ring-blue-600
          "
          value={form.categoryId}
          onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="
          bg-blue-600 hover:bg-blue-500 
          text-white px-5 py-2.5 rounded-lg 
          font-medium transition shadow
        "
      >
        Create Post
      </button>
    </form>
  );
}
