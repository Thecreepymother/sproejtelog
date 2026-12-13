"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "./Providers";

const baseLinks = [
  { href: "/app", label: "Hjem" },
  { href: "/app/ny", label: "Ny" },
  { href: "/app/kunder", label: "Kunder" },
  { href: "/app/journal", label: "Journal" },
];

export function AppNav() {
  const pathname = usePathname();
  const { state } = useStore();
  const links = state.isAdmin
    ? [...baseLinks, { href: "/app/admin", label: "Admin" }]
    : baseLinks;

  return (
    <nav className={`nav${state.isAdmin ? " nav-admin" : ""}`}>
      {links.map((link) => {
        const active =
          link.href === "/app"
            ? pathname === "/app"
            : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={active ? "active" : undefined}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
