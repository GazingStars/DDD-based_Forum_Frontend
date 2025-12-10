import { apiFetch } from "@/lib/api";

export async function getCurrentUser() {
  try {
    const user = await apiFetch("/user/me");
    return user;
  } catch {
    return null;
  }
}