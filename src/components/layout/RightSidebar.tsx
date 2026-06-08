import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { routes } from "@/lib/navigation";
import { fetchSuggestions, fetchTrending } from "@/lib/api";

export async function RightSidebar() {
  const suggestions = await fetchSuggestions();
  const trending = await fetchTrending();

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 space-y-5">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <h2 className="mb-3 text-sm font-semibold text-slate-300">
            People You May Know
          </h2>
          <ul className="space-y-3">
            {suggestions.map((person) => (
              <li key={person.username} className="flex items-center justify-between gap-2">
                <Link href={routes.profile(person.username)} className="flex items-center gap-2.5">
                  <Avatar src={person.avatar} alt={person.name} size={36} />
                  <div>
                    <p className="text-sm font-medium text-white">{person.name}</p>
                    <p className="text-xs text-slate-500">{person.mutual}</p>
                  </div>
                </Link>
                <Link
                  href={routes.friends}
                  className="rounded-lg bg-bond-500/20 px-3 py-1 text-xs font-semibold text-bond-300 transition hover:bg-bond-500/30"
                >
                  Add
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <h2 className="mb-3 text-sm font-semibold text-slate-300">Trending</h2>
          <ul className="space-y-2.5">
            {trending.map((item) => (
              <li key={item.tag}>
                <Link href={routes.explore} className="block text-left transition hover:text-bond-300">
                  <p className="text-sm font-medium text-white">{item.tag}</p>
                  <p className="text-xs text-slate-500">{item.posts}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="px-1 text-xs text-slate-600">
          © 2026 Bondly Connect · Privacy · Terms · Help
        </p>
      </div>
    </aside>
  );
}

