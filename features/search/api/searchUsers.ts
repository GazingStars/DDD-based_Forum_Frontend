"use server";

import { apiFetch } from "@/lib/api";
import { User } from "@/types/user";

export async function searchUsers(query: string): Promise<User[]> {
  return apiFetch(`/search/users?query=${encodeURIComponent(query)}`);
}