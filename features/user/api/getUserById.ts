import { apiFetch } from "@/lib/api";
import { PublicUser } from "@/types/PublicUser";

export async function getUserById(id: string): Promise<PublicUser | null> {
  try {
    return await apiFetch(`/user/${id}`);
  } catch {
    return null;
  }
}
