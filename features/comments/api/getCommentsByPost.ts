import { apiFetch } from "@/lib/api";
import { Comment } from "@/types/comment";

export async function getCommentsByPost(postId: string): Promise<Comment[]> {
  return apiFetch(`/posts/${postId}/comments`);
}