import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 text-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-8 py-4">
        
        {/* Left: Profile */}
        <div className="flex items-center gap-3">
          <Image
            src="/picture.png"
            alt="Profile"
            width={42}
            height={42}
            className="rounded-full border-2 border-white"
          />
          <span className="font-bold text-lg">Sania Shafqat</span>
        </div>

        {/* Right: Links */}
        <div className="flex gap-6 font-medium">
          <Link href="/" className="hover:text-yellow-200 transition">Home</Link>
          <Link href="/about" className="hover:text-yellow-200 transition">About</Link>
          <Link href="/projects" className="hover:text-yellow-200 transition">Projects</Link>
          <Link href="/contact" className="hover:text-yellow-200 transition">Contact</Link>
        </div>

      </div>
    </nav>
  );
}
