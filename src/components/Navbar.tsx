import Link from "next/link";
import NavLinks from "./NavLinks";

export default function Navbar() {
  return (
    <header className="bg-slate-800 border-b border-slate-700">
      <nav className="max-w-7xl mx-auto px-6 h-14 flex items-center gap-8">
        <Link href="/" className="font-bold text-white text-lg tracking-tight">
          KnightOwl
        </Link>
        <NavLinks />
      </nav>
    </header>
  );
}
