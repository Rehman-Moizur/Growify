import Link from "next/link";
import { Sprout } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-green-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2 text-green-700 hover:text-green-800 transition-colors">
            <Sprout className="h-8 w-8" />
            <span className="font-bold text-xl tracking-tight">WheatGuard</span>
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-600 hover:text-green-600 font-medium transition-colors">Home</Link>
            <Link href="/detect" className="text-gray-600 hover:text-green-600 font-medium transition-colors">Detect Disease</Link>
            <Link href="/about" className="text-gray-600 hover:text-green-600 font-medium transition-colors">About Project</Link>
          </div>
          <Link href="/detect">
            <button className="bg-green-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-green-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Get Started
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
