"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#232836] bg-[#0e1016]/90 backdrop-blur shadow-sm">
      <div className="flex h-14 items-center px-4">
        <Link href="/" className="text-lg font-semibold text-white">
          Blog Wizard
        </Link>
      </div>
    </header>
  );
}
