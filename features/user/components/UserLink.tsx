"use client";

import Link from "next/link";
import { PublicUser } from "@/types/PublicUser";

export function UserLink({ user }: { user: PublicUser }) {
  if (!user) return null;

  return (
    <Link
      href={`/profile/${user.id}`}
      className="text-blue-600 hover:underline font-medium"
    >
      {user.username}
    </Link>
  );
}
