import { apiFetch } from "@/lib/api";
import { Post } from "@/types/post";

export async function getPostsByUser(userId: string): Promise<Post[]> {
  return apiFetch(`/posts/user/${userId}`);
}