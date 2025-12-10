"use server";

import { revalidatePath } from "next/cache";
import { apiRequest } from "@/lib/apiRequest";

export async function addComment(postId: string, content: string) {
  const res = await apiRequest(`/posts/${postId}/comments`, {
    method: "POST",
    body: JSON.stringify({ content }),
  });

  if (!res.ok) {
    throw new Error(`Failed to add comment: ${res.status}`);
  }

  revalidatePath(`/posts/${postId}`);
}