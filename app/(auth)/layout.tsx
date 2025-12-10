export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0d1117] px-4">
      <div
        className="
          w-full max-w-md 
          bg-[#161b22] border border-[#30363d] 
          rounded-xl p-8 shadow-lg
        "
      >
        {children}
      </div>
    </div>
  );
}
