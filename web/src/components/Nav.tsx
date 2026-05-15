"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = { href: string; label: string };

const items: NavItem[] = [
  { href: "/", label: "Início" },
  { href: "/trilhas", label: "Trilhas" },
  { href: "/playground", label: "Playground" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-2">
      {items.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={[
              "px-3 py-1.5 rounded-full border text-sm tracking-wide transition",
              active
                ? "border-[color:var(--paper)] bg-[color:rgba(245,240,230,0.08)]"
                : "border-[color:rgba(245,240,230,0.18)] hover:border-[color:rgba(245,240,230,0.45)] hover:bg-[color:rgba(245,240,230,0.06)]",
            ].join(" ")}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

