import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { fetchGroups } from "@/lib/api";
import { routes } from "@/lib/navigation";

export default async function GroupsPage() {
  const groups = await fetchGroups();

  return (
    <div className="mx-auto w-full max-w-xl">
      <PageHeader title="Groups" description="Communities you can join" />
      <div className="space-y-3">
        {groups.map((group) => (
          <Link
            key={group.name}
            href={routes.home}
            className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:bg-white/[0.06]"
          >
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
              <Image src={group.cover} alt={group.name} fill className="object-cover" sizes="56px" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-white">{group.name}</p>
              <p className="text-sm text-slate-400">
                {group.members} members · {group.category}
              </p>
            </div>
            <span className="shrink-0 rounded-lg bg-bond-500/20 px-3 py-1.5 text-xs font-semibold text-bond-300">
              Join
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

