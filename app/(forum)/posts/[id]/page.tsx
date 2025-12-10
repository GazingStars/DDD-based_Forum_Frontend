import { getPost } from "@/features/posts/api/getPost";
import { getCommentsByPost } from "@/features/comments/api/getCommentsByPost";

import { PostView } from "@/features/posts/components/PostView";
import { CommentList } from "@/features/comments/components/CommentList";
import { AddCommentForm } from "@/features/comments/components/AddCommentForm";
import { getUserById } from "@/features/user/api/getUserById";
import { CommentWithAuthor } from "@/types/CommentWithAuthor";
import { getUserAvatar } from "@/features/avatar/api/getUserAvatar";
import { getMe } from "@/features/user/api/getMe";

type PostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;

  const [post, comments] = await Promise.all([
    getPost(id),
    getCommentsByPost(id),
  ]);

  const commentAuthors = await Promise.all(
    comments.map((c) => getUserById(c.authorId))
  );

  const avatars = await Promise.all(
    comments.map((c) => getUserAvatar(c.authorId))
  );

  const me = await getMe();
  const user = await getUserById(post.authorId);

  const commentsWithAuthors: CommentWithAuthor[] = comments.map((c, i) => ({
    ...c,
    author: commentAuthors[i],
    avatarUrl: avatars[i],
  }));

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-10">

      <PostView post={post} user={user!} me={me!} />

      <section className="space-y-6">
        <h2 className="text-xl font-semibold text-white">Comments</h2>

        <CommentList comments={commentsWithAuthors} me={me!} />

        <AddCommentForm postId={id} />
      </section>

    </div>
  );
}
