"use server";

import { cookies } from "next/headers";
import { API_URL } from "@/lib/config";
import { Avatar } from "@/types/avatar";

export async function uploadAvatarAction(file: File): Promise<Avatar> {
  const formData = new FormData();
  formData.append("file", file);

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const res = await fetch(`${API_URL}/user/me/avatar`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });

  if (!res.ok) throw new Error("Failed to upload avatar");

  return res.json();
}

export async function deleteAvatarAction() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const res = await fetch(`${API_URL}/user/me/avatar`, {
    method: "DELETE",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (!res.ok) throw new Error("Failed to delete avatar");
}
