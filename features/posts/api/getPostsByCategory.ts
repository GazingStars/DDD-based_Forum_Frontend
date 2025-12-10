import { apiFetch } from "@/lib/api";
import { Post } from "@/types/post";

export async function getPostsByCategory(
  slug: string,
  size = 10
): Promise<Post[]> {
  return apiFetch(`/posts/category/${slug}?page=0&size=${size}`);
}