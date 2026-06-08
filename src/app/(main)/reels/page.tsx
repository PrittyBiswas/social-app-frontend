import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { fetchReels } from "@/lib/api";
import { routes } from "@/lib/navigation";

export default async function ReelsPage() {
  const reels = await fetchReels();

  return (
    <div className="mx-auto w-full max-w-xl">
      <PageHeader title="Reels" description="Short videos from your community" />
      <div className="grid gap-4 sm:grid-cols-2">
        {reels.map((reel) => (
          <Link
            key={reel.id}
            href={routes.home}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:border-bond-500/30"
          >
            <div className="relative aspect-[9/16]">
              <Image
                src={reel.thumbnail}
                alt={reel.caption}
                fill
                sizes="(max-width: 640px) 50vw, 300px"
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-2xl backdrop-blur-sm transition group-hover:scale-110">
                  ▶️
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4">
                <p className="font-semibold text-white">{reel.author}</p>
                <p className="text-sm text-slate-300">{reel.caption}</p>
                <p className="mt-1 text-xs text-slate-400">{reel.views} views</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

