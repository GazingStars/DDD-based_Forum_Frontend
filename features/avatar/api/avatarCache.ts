import { getUserAvatar } from "@/features/avatar/api/getUserAvatar";

const avatarCache = new Map<string, string | null>();

export async function getCachedAvatarUrl(userId: string) {
  if (avatarCache.has(userId)) {
    return avatarCache.get(userId)!;
  }

  const res = await getUserAvatar(userId);
  avatarCache.set(userId, res);
  return res;
}
