"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/practice", label: "Practice" },
  { href: "/learn", label: "Learn" },
  { href: "/learn/vocab", label: "Vocabulary" },
  { href: "/analytics", label: "Analytics" },
  { href: "/review", label: "Review" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="relative z-20 border-b border-ink-100 bg-ink-50/80 backdrop-blur-sm sticky top-0">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-baseline gap-2 group">
          <span className="display text-2xl font-medium tracking-tight text-ink-900">
            Acuity
          </span>
          <span className="deco-num">№ 01</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                  active
                    ? "text-ink-900 bg-ink-100"
                    : "text-ink-500 hover:text-ink-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link href="/practice/full-test" className="btn-primary text-xs">
          Start full test
        </Link>
      </div>
    </header>
  );
}
