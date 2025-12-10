import { getMe } from "@/features/user/api/getMe";
import { getPostsByUser } from "@/features/posts/api/getPostsByUser";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function UserPostsPage() {
  const user = await getMe();

  if (!user) {
    redirect("/login");
  }

  const posts = await getPostsByUser(user.id);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Posts by {user.username}</h1>

      {posts.length === 0 ? (
        <p className="text-gray-500">You have not created any posts yet.</p>
      ) : (
        <ul className="space-y-3">
          {posts.map((post) => (
            <li key={post.id} className="bg-white p-4 rounded shadow">
              <Link
                href={`/posts/${post.id}`}
                className="text-blue-600 text-lg font-semibold hover:underline"
              >
                {post.title}
              </Link>
              <p className="text-gray-700">{post.content.slice(0, 150)}...</p>
              <div className="text-sm text-gray-500 mt-2">
                {new Date(post.createdAt).toLocaleString()}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
