import { Header } from "@/components/layout/Header";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-gray-300">
      <Header />

      <main className="px-6 py-12 max-w-5xl mx-auto">

        {/* Hero */}
        <section className="bg-[#161b22] border border-[#30363d] rounded-2xl p-10 mb-10 shadow">
          <h1 className="text-4xl font-bold text-white mb-4">
            Welcome to the Forum
          </h1>

          <p className="text-gray-400 text-lg mb-6">
            Обсуждайте темы, задавайте вопросы и делитесь своими знаниями.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/posts"
              className="bg-blue-600 text-white px-5 py-3 rounded-lg font-medium hover:bg-blue-500 transition"
            >
              Browse posts
            </Link>

            <Link
              href="/categories"
              className="bg-[#21262d] text-gray-300 px-5 py-3 rounded-lg hover:bg-[#30363d] transition"
            >
              Browse categories
            </Link>

            <Link
              href="/search"
              className="bg-[#21262d] text-gray-300 px-5 py-3 rounded-lg hover:bg-[#30363d] transition"
            >
              Search
            </Link>
          </div>
        </section>

        {/* Info cards */}
        <section className="grid gap-6 md:grid-cols-3">
          <InfoCard
            title="Latest posts"
            text="Список свежих обсуждений доступен на странице /posts."
          />
          <InfoCard
            title="Categories"
            text="Откройте структуру форума в разделе /categories."
          />
          <InfoCard
            title="Profile"
            text="Ваш профиль после авторизации — /profile."
          />
        </section>
      </main>
    </div>
  );
}

function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 shadow">
      <h2 className="font-semibold text-lg text-white mb-2">{title}</h2>
      <p className="text-gray-400 text-sm">{text}</p>
    </div>
  );
}
