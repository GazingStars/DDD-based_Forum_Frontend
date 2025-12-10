import Link from "next/link";
import { Category } from "@/types/category";
import { ArrowRight } from "lucide-react";

export function CategoryList({ categories }: { categories: Category[] }) {
  if (categories.length === 0) {
    return <p className="text-gray-500">No categories yet.</p>;
  }

  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {categories.map((c) => (
        <li
          key={c.id}
          className="
            bg-[#161b22] border border-[#30363d] rounded-xl 
            p-5 shadow hover:border-blue-600 transition
          "
        >
          <h2 className="text-xl font-semibold text-white mb-2">
            <Link
              href={`/categories/${c.slug}`}
              className="hover:text-blue-400 transition"
            >
              {c.name}
            </Link>
          </h2>

          {c.description && (
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              {c.description}
            </p>
          )}

          <Link
            href={`/categories/${c.slug}`}
            className="flex items-center gap-1 text-blue-500 hover:text-blue-400 text-sm font-medium transition"
          >
            View posts <ArrowRight size={16} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
