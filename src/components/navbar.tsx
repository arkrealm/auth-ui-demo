"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/login", label: "Sign in" },
  { href: "/register", label: "Register" },
  { href: "/dashboard", label: "Dashboard" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary font-mono text-xs font-bold text-primary-foreground">
              AR
            </span>
            <span className="text-sm font-semibold tracking-tight text-foreground">
              ArkRealm
            </span>
          </Link>
          <span className="hidden rounded border border-border bg-elevated px-2 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline-block">
            auth-ui-demo
          </span>
        </div>

        <nav className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-elevated text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"}/docs`}
            target="_blank"
            rel="noreferrer"
            className="ml-1 hidden rounded-md border border-border px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground sm:inline-block"
          >
            API Docs ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
