import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { fetchSavedItems } from "@/lib/api";
import { routes } from "@/lib/navigation";

export default async function SavedPage() {
  const savedItems = await fetchSavedItems();

  return (
    <div className="mx-auto w-full max-w-xl">
      <PageHeader title="Saved" description="Posts and articles you bookmarked" />
      <div className="space-y-2">
        {savedItems.map((item) => (
          <Link
            key={item.title}
            href={routes.home}
            className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:bg-white/[0.06]"
          >
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
              <Image
                src={item.thumbnail}
                alt={item.title}
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-white">{item.title}</p>
              <p className="text-xs text-slate-500">
                {item.type} · {item.author}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

