"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/clients",   label: "Clients"   },
  { href: "/analytics", label: "Analytics" },
] as const;

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-1 list-none m-0 p-0">
      {links.map(({ href, label }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <li key={href}>
            <Link
              href={href}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-200 ${
                active
                  ? "bg-white/30 text-white"
                  : "text-white/70 hover:bg-white/20 hover:text-white"
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
