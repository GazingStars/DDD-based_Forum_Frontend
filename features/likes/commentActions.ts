"use server";

import { apiFetch } from "@/lib/api";

export async function likeCommentAction(commentId: string) {
  await apiFetch(`/comments/${commentId}/like`, {
    method: "POST",
  });
}

export async function unlikeCommentAction(commentId: string) {
  await apiFetch(`/comments/${commentId}/like`, {
    method: "DELETE",
  });
}
