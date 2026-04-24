import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center">
        <Link href="/athletes" className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gray-900 flex items-center justify-center">
            <span className="text-white text-xs font-bold">A</span>
          </div>
          <span className="font-semibold text-gray-900 text-sm tracking-wide uppercase">
            Athlete Index
          </span>
        </Link>
      </div>
    </header>
  );
}
