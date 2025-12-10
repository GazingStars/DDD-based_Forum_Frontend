"use client";

import { CommentWithAuthor } from "@/types/CommentWithAuthor";
import { CommentItem } from "./CommentItem";

export function CommentList({ comments, me }: { comments: CommentWithAuthor[]; me: { id: string } }) {
  return (
    <ul className="space-y-4">
      {comments.map((c) => (
        <CommentItem key={c.id} comment={c} me={me} />
      ))}
    </ul>
  );
}
