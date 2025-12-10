import Link from "next/link";
import { getCurrentUser } from "@/features/auth/api/getCurrentUser";
import { SearchBox } from "@/features/search/components/SearchBox";
import { Menu, PlusCircle } from "lucide-react";
import { getUserAvatar } from "@/features/avatar/api/getUserAvatar";

export async function Header() {
  const currentUser = await getCurrentUser();
  const avatarUrl = currentUser ? await getUserAvatar(currentUser.id) : null;

  return (
    <header className="sticky top-0 z-50 w-full bg-[#161b22] border-b border-[#30363d] shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-6">

        <Link href="/" className="text-2xl font-bold tracking-tight text-white">
          Forum<span className="text-blue-500">.</span>
        </Link>

        <div className="flex-1 max-w-xl hidden md:block">
          <SearchBox />
        </div>

        <nav className="hidden md:flex items-center gap-6 text-gray-300">

          <Link href="/posts" className="hover:text-blue-400 transition">
            Posts
          </Link>

          <Link href="/categories" className="hover:text-blue-400 transition">
            Categories
          </Link>

          {currentUser && (
            <Link
              href="/posts/create-post"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg transition shadow"
            >
              <PlusCircle size={18} className="text-white" />
              <span className="text-sm">Create</span>
            </Link>
          )}

          {currentUser ? (
            <Link
              href="/profile"
              className="flex items-center gap-2 hover:text-blue-300 transition"
            >
              <span className="text-blue-400">{currentUser.username}</span>

              <img
                src={
                  avatarUrl
                    ? `http://localhost:8080${avatarUrl}`
                    : "http://localhost:8080/static/avatars/default-avatar.png"
                }
                className="w-8 h-8 rounded-full object-cover border border-[#30363d]"
                alt="avatar"
              />
            </Link>
          ) : (
            <>
              <Link href="/login" className="hover:text-blue-400 transition">
                Login
              </Link>
              <Link href="/register" className="hover:text-blue-400 transition">
                Register
              </Link>
            </>
          )}
        </nav>

        <button className="md:hidden text-gray-300 hover:text-white transition">
          <Menu size={26} />
        </button>

      </div>
    </header>
  );
}
