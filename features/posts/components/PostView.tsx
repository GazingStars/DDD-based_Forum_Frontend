"use client";

import { Post } from "@/types/post";
import { useState, useTransition } from "react";
import { likePostAction, unlikePostAction } from "@/features/likes/actions";
import { UserLink } from "@/features/user/components/UserLink";
import { User } from "@/types/user";
import { PublicUser } from "@/types/PublicUser";
import { editPostAction } from "@/features/posts/api/editPost";
import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { Trash } from "lucide-react";
import { apiFetch } from "@/lib/api";

export function PostView({
  post,
  user,
  me,
}: {
  post: Post;
  user: PublicUser;
  me: User;
}) {
  const [liked, setLiked] = useState(post.likedByMe);
  const [likes, setLikes] = useState(post.likes);
  const [isPending, startTransition] = useTransition();

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);
  const router = useRouter();

  const isMine = me?.id === user.id;

  const toggleLike = () => {
    startTransition(async () => {
      if (liked) {
        await unlikePostAction(post.id);
        setLiked(false);
        setLikes((l) => l - 1);
      } else {
        await likePostAction(post.id);
        setLiked(true);
        setLikes((l) => l + 1);
      }
    });
  };

  async function handleDel() {
    const ok = confirm("Are you sure?");
    if (ok) {
      await apiFetch(`/posts/${post.id}`, {
        method: "DELETE",
      });

      router.push(`/posts`);
    }
  }

  const saveEdit = () => {
    startTransition(async () => {
      await editPostAction(post.id, title, content);
      setEditing(false);
    });
  };

  return (
    <div className="relative bg-[#161b22] border border-[#30363d] rounded-xl p-6 space-y-5 shadow-md">
      {isMine && (
        <button
          onClick={handleDel}
          className="
          absolute top-4 right-4 flex items-center gap-1
          bg-red-700/30 hover:bg-red-700/50 
          text-red-400 hover:text-red-300
          border border-red-800/50 hover:border-red-700/60
          px-3 py-1.5 rounded-md
          transition
        "
        >
          <Trash size={16} />
          Delete
        </button>
      )}
      {/* Режим редактирования */}
      {editing ? (
        <div className="space-y-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 bg-[#0d1117] border border-[#30363d] rounded text-white"
          />

          <textarea
            rows={6}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-2 bg-[#0d1117] border border-[#30363d] rounded text-gray-200"
          />

          <div className="flex gap-4">
            <button
              onClick={saveEdit}
              disabled={isPending}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded"
            >
              Save
            </button>

            <button
              onClick={() => {
                setEditing(false);
                setTitle(post.title);
                setContent(post.content);
              }}
              className="px-4 py-2 bg-[#30363d] hover:bg-[#3f444c] rounded text-gray-200"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <h1 className="text-3xl font-bold text-white">{title}</h1>

          <div className="text-gray-400 text-sm">
            <UserLink user={user} /> •{" "}
            {new Date(post.createdAt).toLocaleString()}
          </div>

          <p className="text-gray-300 whitespace-pre-line leading-relaxed">
            {content}
          </p>

          {isMine && (
            <button
              onClick={() => setEditing(true)}
              className="text-blue-400 text-sm hover:underline"
            >
              Edit Post
            </button>
          )}

          <div className="flex items-center gap-3 pt-4 border-t border-[#30363d]">
            <button
              onClick={toggleLike}
              disabled={isPending}
              className={`flex items-center gap-2 px-4 py-2 rounded-md transition font-medium
      ${
        liked
          ? "bg-red-600 hover:bg-red-500 text-white"
          : "bg-[#21262d] hover:bg-[#30363d] text-gray-300"
      }`}
            >
              <Heart size={18} className={liked ? "fill-white" : ""} />
              {liked ? "Unlike" : "Like"}
            </button>

            <span className="text-gray-400 text-sm">{likes} likes</span>
          </div>
        </>
      )}
    </div>
  );
}
