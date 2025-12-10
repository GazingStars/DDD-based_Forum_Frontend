import "./globals.css";

export const metadata = {
  title: "Forum",
  description: "Next.js Forum App",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0d1117] text-gray-300 antialiased">
        {children}
      </body>
    </html>
  );
}
