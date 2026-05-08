import Link from "next/link";
import NavLinks from "./NavLinks";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="bg-slate-800 border-b border-slate-700">
      <nav className="max-w-7xl mx-auto px-6 h-14 flex items-center gap-8">
        <Link href="/clients">
          <Image src="/logo.png" alt="KnightOwl" width={32} height={32} />
        </Link>
        <NavLinks />
      </nav>
    </header>
  );
}
