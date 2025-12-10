"use server";

import { apiFetch } from "@/lib/api";
import { Avatar } from "@/types/avatar";

export async function getUserAvatar(userId: string): Promise<string | null> {
  const avatar: Avatar | null = await apiFetch(`/user/${userId}/avatar`, {
    method: "GET",
  });

  return avatar ? avatar.url : null;
}