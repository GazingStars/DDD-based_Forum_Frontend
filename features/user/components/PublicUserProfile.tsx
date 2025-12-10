"use client";

import { PublicUser } from "@/types/PublicUser";

export function PublicUserProfile({
  user,
  avatarUrl
}: {
  user: PublicUser;
  avatarUrl: string | null;
}) {
  return (
    <div
      className="
        bg-[#161b22] border border-[#30363d] 
        rounded-xl p-8 shadow-lg 
        flex flex-col items-center space-y-5
      "
    >
      <img
        src={
          avatarUrl
            ? `http://localhost:8080${avatarUrl}`
            : "http://localhost:8080/static/avatars/default-avatar.png"
        }
        alt="avatar"
        className="
          w-32 h-32 rounded-full object-cover 
          border border-[#30363d] shadow-lg
        "
      />

      <h1 className="text-3xl font-bold text-white">
        {user.username}
      </h1>

      <p className="text-gray-400 text-sm">
        Role: <span className="text-blue-400">{user.role}</span>
      </p>
    </div>
  );
}
