"use server";

import { apiFetch } from "@/lib/api";
import { Post } from "@/types/post";

export async function searchPosts(query: string): Promise<Post[]> {
  return apiFetch(`/search/posts?query=${encodeURIComponent(query)}`);
}