"use server";

import { apiFetch } from "@/lib/api";

export async function likePostAction(postId: string) {
  await apiFetch(`/posts/${postId}/like`, {
    method: "POST",
  });
}

export async function unlikePostAction(postId: string) {
  await apiFetch(`/posts/${postId}/like`, {
    method: "DELETE",
  });
}
