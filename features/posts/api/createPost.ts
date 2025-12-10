import { apiFetch } from "@/lib/api";
import { Post } from "@/types/post";
import { CreatePostRequest } from "@/types/post";

export async function createPost(data: CreatePostRequest): Promise<Post> {
  return apiFetch("/posts", {
    method: "POST",
    body: JSON.stringify(data),
  });
}