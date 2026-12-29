import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-4 shadow-md">
      <h1 className="text-2xl font-bold text-blue-600">
        SmartStudy
      </h1>

      <div className="flex flex-wrap gap-4 text-gray-700">
        <Link href="/">Home</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/resources">Resources</Link>
        <Link href="/assistant">AI Assistant</Link>
      </div>
    </nav>
  );
}