import { apiFetch } from "@/lib/api";
import { User } from "@/types/user";

export async function getMe(): Promise<User | null> {
  try {
    return await apiFetch("/user/me");
  } catch {
    return null;
  }
}