"use client";

import { User } from "@/types/user";
import { uploadAvatarAction, deleteAvatarAction } from "@/features/avatar/actions";
import { logout } from "@/features/auth/api/logout";
import Link from "next/link";
import { useState, useTransition } from "react";
import { Camera, Trash2, LogOut } from "lucide-react";


export function UserProfile({
  user,
  avatarUrl: initialAvatarUrl
}: {
  user: User;
  avatarUrl: string | null;
}) {

  const [avatarUrl, setAvatarUrl] = useState(initialAvatarUrl);
  const [isPending, startTransition] = useTransition();

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    startTransition(async () => {
      const uploaded = await uploadAvatarAction(file);
      setAvatarUrl(uploaded.url);
    });
  };

  const handleDelete = () => {
    startTransition(async () => {
      await deleteAvatarAction();
      setAvatarUrl(null);
    });
  };

  async function handleLogout() {
    await logout();
  }

  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 shadow-lg flex flex-col items-center gap-6">
      
      {/* AVATAR */}
      <div className="relative">
        <img
          src={
            avatarUrl
              ? `http://localhost:8080${avatarUrl}`
              : "http://localhost:8080/static/avatars/default-avatar.png"
          }
          className="w-32 h-32 rounded-full object-cover border-2 border-[#30363d] shadow"
        />

        {/* Upload button overlay */}
        <label className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-500 p-2 rounded-full cursor-pointer shadow transition">
          <Camera size={18} className="text-white" />
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            disabled={isPending}
            className="hidden"
          />
        </label>
      </div>

      {/* Remove avatar */}
      {avatarUrl && (
        <button
          onClick={handleDelete}
          className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm"
        >
          <Trash2 size={14} /> Remove avatar
        </button>
      )}

      {/* User info */}
      <h1 className="text-3xl font-bold text-white">{user.username}</h1>

      <div className="space-y-1 text-center">
        <p className="text-gray-400">
          Email: <span className="text-gray-300">{user.email}</span>
        </p>
        <p className="text-gray-400">
          Role: <span className="text-gray-300">{user.role}</span>
        </p>
        <p className="text-gray-500 text-sm mt-2">
          Joined: {new Date(user.createdAt).toLocaleDateString()}
        </p>
      </div>

      <Link
        href="/profile/posts"
        className="text-blue-400 hover:text-blue-300 transition mt-2"
      >
        View all my posts →
      </Link>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-2 rounded-lg mt-4 transition"
      >
        <LogOut size={18} /> Logout
      </button>
    </div>
  );
}
