import { getMe } from "@/features/user/api/getMe";
import { getUserById } from "@/features/user/api/getUserById";
import { getUserAvatar } from "@/features/avatar/api/getUserAvatar";
import { PublicUserProfile } from "@/features/user/components/PublicUserProfile";
import { redirect, notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function PublicProfilePage({ params }: Props) {
  const { id } = await params;

  const me = await getMe();

  if (me && me.id === id) {
    redirect("/profile");
  }

  const user = await getUserById(id);
  if (!user) notFound();

  const avatarUrl = await getUserAvatar(id);

  return (
    <div className="max-w-xl mx-auto px-6 py-10">
      <PublicUserProfile user={user} avatarUrl={avatarUrl} />
    </div>
  );
}
