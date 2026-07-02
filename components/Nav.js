"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/learn", label: "Learn" },
  { href: "/questions", label: "Question bank" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="brand">
          <span className="brand-logo">Schindler</span>
          <span className="brand-sub">Humble Inquiry</span>
        </Link>
        <nav className="nav">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={pathname === l.href ? "active" : ""}>
              {l.label}
            </Link>
          ))}
          <Link href="/simulator" className={pathname === "/simulator" ? "nav-cta active" : "nav-cta"}>
            Practice with AI
          </Link>
        </nav>
      </div>
    </header>
  );
}
