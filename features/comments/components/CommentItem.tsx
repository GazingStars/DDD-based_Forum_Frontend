"use client";

import { CommentWithAuthor } from "@/types/CommentWithAuthor";
import {
  likeCommentAction,
  unlikeCommentAction,
} from "@/features/likes/commentActions";
import { editCommentAction } from "@/features/comments/api/editCommentAction";
import { useState, useTransition } from "react";
import Link from "next/link";
import { Heart, Pencil, Save, X } from "lucide-react";

export function CommentItem({
  comment,
  me,
}: {
  comment: CommentWithAuthor;
  me: { id: string };
}) {
  const [liked, setLiked] = useState(comment.likedByMe);
  const [likes, setLikes] = useState(comment.likeCount);

  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(comment.content);

  const [isPending, startTransition] = useTransition();

  const isMine = me?.id === comment.authorId;

  const toggleLike = () => {
    startTransition(async () => {
      if (liked) {
        await unlikeCommentAction(comment.id);
        setLiked(false);
        setLikes((l) => l - 1);
      } else {
        await likeCommentAction(comment.id);
        setLiked(true);
        setLikes((l) => l + 1);
      }
    });
  };

  const saveEdit = () => {
    startTransition(async () => {
      await editCommentAction(comment.id, content);
      setEditing(false);
    });
  };

  return (
    <li className="bg-[#161b22] border border-[#30363d] rounded-xl p-4 flex gap-4 hover:bg-[#1c2230] transition">
      {/* Avatar */}
      <Link href={`/profile/${comment.authorId}`}>
        <img
          src={
            comment.avatarUrl
              ? `http://localhost:8080${comment.avatarUrl}`
              : "http://localhost:8080/static/avatars/default-avatar.png"
          }
          className="w-10 h-10 rounded-full object-cover border border-[#30363d] cursor-pointer hover:opacity-80 transition"
          alt="avatar"
        />
      </Link>

      <div className="flex-1 space-y-1">
        {/* Username */}
        <Link
          href={`/profile/${comment.authorId}`}
          className="font-semibold text-white hover:text-blue-400 transition"
        >
          {comment.author?.username}
        </Link>

        {/* ---------------------- */}
        {/*       EDIT MODE        */}
        {/* ---------------------- */}
        {editing ? (
          <div className="space-y-3 mt-2">
            <textarea
              className="w-full p-3 rounded-lg bg-[#0d1117] border border-[#30363d] text-gray-200 focus:border-blue-500 outline-none"
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            <div className="flex gap-3">
              {/* Save */}
              <button
                onClick={saveEdit}
                disabled={isPending}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition"
              >
                <Save size={16} />
                Save
              </button>

              {/* Cancel */}
              <button
                onClick={() => {
                  setEditing(false);
                  setContent(comment.content);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-[#30363d] hover:bg-[#3f444c] text-gray-200 rounded-lg transition"
              >
                <X size={16} />
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* ---------------------- */}
            {/*       VIEW MODE        */}
            {/* ---------------------- */}

            <p className="text-gray-300 whitespace-pre-line mt-1">
              {content}
            </p>

            <p className="text-xs text-gray-500 mt-1">
              {new Date(comment.createdAt).toLocaleString()}
            </p>

            {/* Edit button */}
            {isMine && (
              <button
                onClick={() => setEditing(true)}
                className="flex items-center gap-1 text-blue-400 text-sm hover:underline mt-2"
              >
                <Pencil size={14} />
                Edit
              </button>
            )}

            {/* Like button */}
            <div className="flex items-center gap-3 mt-3">
              <button
                onClick={toggleLike}
                disabled={isPending}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition ${
                  liked
                    ? "bg-red-600 hover:bg-red-500 text-white"
                    : "bg-[#21262d] hover:bg-[#30363d] text-gray-300"
                }`}
              >
                <Heart
                  size={15}
                  fill={liked ? "white" : "none"}
                />
                {liked ? "Unlike" : "Like"}
              </button>

              <span className="text-sm text-gray-400">{likes} likes</span>
            </div>
          </>
        )}
      </div>
    </li>
  );
}
