"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Tableau de bord" },
  { href: "/admin/commandes", label: "Commandes" },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-chalk/10 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-5">
        <div className="flex items-center gap-6">
          <Link href="/admin" className="font-display text-lg text-chalk">
            BLEND<span className="text-lime">IT</span>
            <span className="ml-2 rounded-full bg-lime/15 px-2 py-0.5 text-[9px] uppercase tracking-[0.15em] text-lime">
              Admin
            </span>
          </Link>
          <nav className="hidden gap-1 sm:flex">
            {LINKS.map((l) => {
              const active = l.href === "/admin" ? pathname === "/admin" : pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`rounded-full px-3 py-1.5 text-xs transition-colors ${
                    active ? "bg-lime text-ink" : "text-chalk/60 hover:text-chalk"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <button
          onClick={logout}
          className="rounded-full border border-chalk/15 px-3 py-1.5 text-[11px] text-chalk/60 transition-colors hover:border-chalk/40 hover:text-chalk"
        >
          Déconnexion
        </button>
      </div>
    </header>
  );
}
