import { getMe } from "@/features/user/api/getMe";
import { getUserAvatar } from "@/features/avatar/api/getUserAvatar";
import { UserProfile } from "@/features/user/components/UserProfile";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const user = await getMe();
  if (!user) redirect("/login");

  const avatarUrl = await getUserAvatar(user.id);

  return (
    <div className="max-w-xl mx-auto px-6 py-10">
      <UserProfile user={user} avatarUrl={avatarUrl} />
    </div>
  );
}

