import Link from "next/link";
import { Home, FileText, Grid, PlusCircle } from "lucide-react";

export function Sidebar() {
  return (
    <aside className="hidden md:block w-64 bg-[#161b22] border-r border-[#30363d] h-screen sticky top-0 p-6">
      <nav className="space-y-6">
        <div>
          <h3 className="text-xs text-gray-500 uppercase tracking-wide mb-3">
            Overview
          </h3>
          <ul className="space-y-2">
            <li>
              <Link
                href="/"
                className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition"
              >
                <Home size={18} />
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/posts"
                className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition"
              >
                <FileText size={18} />
                Posts
              </Link>
            </li>

            <li>
              <Link
                href="/categories"
                className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition"
              >
                <Grid size={18} />
                Categories
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs text-gray-500 uppercase tracking-wide mb-3">
            Actions
          </h3>
          <ul className="space-y-2">
            <li>
              <Link
                href="/posts/create-post"
                className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition"
              >
                <PlusCircle size={18} />
                Create Post
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </aside>
  );
}
