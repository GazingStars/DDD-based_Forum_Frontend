"use server";

import { apiFetch } from "@/lib/api";

export async function editPostAction(
  id: string,
  title: string,
  content: string
) {
  return apiFetch(`/posts/${id}`, {
    method: "PUT",
    body: JSON.stringify({ title, content }),
  });
}
