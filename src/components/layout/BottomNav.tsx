"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { bottomNavItems, isActive } from "@/lib/navigation";
import { usePostComposer } from "@/context/PostComposerContext";

export function BottomNav() {
  const pathname = usePathname();
  const { openComposer } = usePostComposer();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-slate-950/95 backdrop-blur-xl lg:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-around px-2 py-2">
        {bottomNavItems.map((item) => {
          if (item.href === "#create") {
            return (
              <button
                key={item.label}
                type="button"
                onClick={openComposer}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-bond-500 to-indigo-500 text-lg text-white shadow-lg shadow-bond-500/30"
                aria-label="Create post"
              >
                {item.icon}
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-xs transition ${
                isActive(pathname, item) ? "text-bond-400" : "text-slate-400"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
