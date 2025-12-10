import { apiFetch } from "@/lib/api";
import { Post } from "@/types/post";

export async function getPost(id: string): Promise<Post> {
  return apiFetch(`/posts/${id}`);
}