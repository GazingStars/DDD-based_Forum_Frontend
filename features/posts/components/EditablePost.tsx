"use client";

import { useState, useTransition } from "react";
import { editPostAction } from "@/features/posts/api/editPost";
import { Post } from "@/types/post";

export function EditablePost({ post }: { post: Post }) {
  const [editing, setEditing] = useState(false);

  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);

  const [isPending, startTransition] = useTransition();

  const save = () => {
    startTransition(async () => {
      await editPostAction(post.id, title, content);
      setEditing(false);
    });
  };

  if (!editing) {
    return (
      <button
        className="text-blue-600 underline text-sm"
        onClick={() => setEditing(true)}
      >
        Edit Post
      </button>
    );
  }

  return (
    <div className="space-y-3 border p-3 rounded bg-gray-50">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 border rounded"
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={6}
        className="w-full p-2 border rounded"
      />

      <button
        disabled={isPending}
        onClick={save}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Save
      </button>
    </div>
  );
}
