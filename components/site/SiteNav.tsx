"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/case-studies", label: "Works" },
  { href: "/about-me", label: "About" },
  { href: "/guestbook", label: "Guestbook" },
  { href: "/github", label: "GitHub" },
];

export function SiteNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Primary">
      <ul className="flex gap-2 whitespace-nowrap">
        {links.map((link, i) => {
          const active = pathname === link.href || pathname.startsWith(link.href + "/");
          return (
            <li key={link.href} className="flex gap-2">
              {i > 0 && <span aria-hidden className="text-muted-foreground">·</span>}
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`press inline-block py-1 transition-colors ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
