import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700 bg-slate-900 px-[6%] py-5">
      <h2 className="text-2xl font-bold text-blue-400">
        SmartStudy
      </h2>

      <div className="flex flex-wrap gap-5 text-white">
        <Link href="/">Home</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/resources">Resources</Link>
        <Link href="/assistant">AI Assistant</Link>
      </div>
    </nav>
  );
}