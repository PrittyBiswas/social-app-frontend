"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { currentUser as mockUser } from "@/lib/mock-data";
import { isActive, routes, sidebarItems } from "@/lib/navigation";
import { usePostComposer } from "@/context/PostComposerContext";
import { useAuth } from "@/context/AuthContext";
import { Avatar } from "@/components/ui/Avatar";
import { fetchCurrentUser } from "@/lib/api";

export function LeftSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { openComposer } = usePostComposer();
  const { user, logout } = useAuth();
  
  const [profile, setProfile] = useState(mockUser);

  useEffect(() => {
    fetchCurrentUser().then((data) => {
      if (data) setProfile(data);
    });
  }, []);

  const displayName = user?.displayName ?? profile.name;
  const email = user?.email ?? profile.handle;
  const photoURL = user?.photoURL ?? profile.avatar;
  const profileSlug = user ? "you" : profile.username;

  async function handleSignOut() {
    await logout();
    router.push(routes.login);
  }

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 space-y-6">
        <Link
          href={routes.profile(profileSlug)}
          className="block rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:bg-white/[0.06]"
        >
          <div className="flex items-center gap-3">
            <Avatar src={photoURL ?? undefined} alt={displayName} size={48} />
            <div className="min-w-0">
              <p className="truncate font-semibold text-white">{displayName}</p>
              <p className="truncate text-sm text-slate-400">
                {user?.email ? email : profile.handle}
              </p>
            </div>
          </div>
        </Link>

        <nav className="space-y-1">
          {sidebarItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition hover:bg-white/5 ${
                isActive(pathname, item)
                  ? "bg-bond-500/15 text-bond-300"
                  : "text-slate-300"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={openComposer}
          className="w-full rounded-xl bg-gradient-to-r from-bond-500 to-indigo-500 py-2.5 text-sm font-semibold text-white shadow-lg shadow-bond-500/25 transition hover:opacity-90"
        >
          Create Post
        </button>

        {user ? (
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/10"
          >
            Sign out
          </button>
        ) : (
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-center text-xs text-slate-500">
            <Link href={routes.login} className="text-bond-400 hover:text-bond-300">
              Sign in
            </Link>
            {" · "}
            <Link href={routes.signup} className="text-bond-400 hover:text-bond-300">
              Sign up
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
}

