"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { Avatar } from "@/components/ui/Avatar";
import { avatars } from "@/lib/images";
import { isActive, routes, topNavItems } from "@/lib/navigation";

import { RiSearchLine } from "react-icons/ri";

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Logo />

        <div className="hidden max-w-md flex-1 md:block">
          <Link href={routes.explore} className="relative block">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <RiSearchLine className="h-4 w-4" />
            </span>
            <input
              type="search"
              readOnly
              placeholder="Search people, posts, groups..."
              className="w-full cursor-pointer rounded-full border border-white/10 bg-white/5 py-2.5 pl-11 pr-4 text-sm text-slate-200 placeholder:text-slate-500 outline-none transition hover:bg-white/10 focus:border-bond-500/50 focus:ring-2 focus:ring-bond-500/20"
            />
          </Link>
        </div>

        <nav className="flex items-center gap-1 sm:gap-2">
          {topNavItems.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              title={link.label}
              className={`flex h-10 w-10 items-center justify-center rounded-full text-lg transition hover:bg-white/10 ${
                isActive(pathname, link) ? "bg-bond-500/20 ring-1 ring-bond-500/40" : ""
              }`}
            >
              {link.icon}
            </Link>
          ))}
          <Link
            href={routes.profile("you")}
            title="Your Profile"
            className={`ml-1 transition ${
              pathname.startsWith("/profile") ? "ring-2 ring-bond-400 rounded-full" : ""
            }`}
          >
            <Avatar src={avatars.you} alt="Your profile" size={36} ring />
          </Link>
        </nav>
      </div>
    </header>
  );
}
