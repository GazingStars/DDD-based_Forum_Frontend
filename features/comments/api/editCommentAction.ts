"use server";

import { apiFetch } from "@/lib/api";

export async function editCommentAction(id: string, content: string) {
  return apiFetch(`/comments/${id}`, {
    method: "PUT",
    body: JSON.stringify({ content }),
  });
}