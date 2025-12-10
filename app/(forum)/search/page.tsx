import { searchPosts } from "@/features/search/api/searchPosts";
import { searchUsers } from "@/features/search/api/searchUsers";
import Link from "next/link";

import { Post } from "@/types/post";
import { User } from "@/types/user";

type SearchPageProps = {
  searchParams: Promise<{ query?: string; type?: "posts" | "users" }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const sp = await searchParams;

  const query = sp.query ?? "";
  const type = sp.type === "users" ? "users" : "posts";

  let posts: Post[] = [];
  let users: User[] = [];

  if (query.trim().length > 0) {
    if (type === "posts") {
      posts = await searchPosts(query);
    } else {
      users = await searchUsers(query);
    }
  }

  return (
    <div className="max-w-3xl mx-auto py-6 space-y-6">
      <h1 className="text-2xl font-bold">
        Search {type === "posts" ? "Posts" : "Users"}
      </h1>

      {!query && <p>Enter query above.</p>}

      {query && type === "posts" && (
        <section>
          {posts.length === 0 && <p>No posts found.</p>}

          <ul className="space-y-3">
            {posts.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/posts/${p.id}`}
                  className="text-blue-600 hover:underline"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {query && type === "users" && (
        <section>
          {users.length === 0 && <p>No users found.</p>}

          <ul className="space-y-3">
            {users.map((u) => (
              <li key={u.id}>
                <Link
                  href={`/profile/${u.id}`}
                  className="text-blue-600 hover:underline"
                >
                  {u.username} ({u.role})
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
