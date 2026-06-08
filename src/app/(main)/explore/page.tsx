import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { fetchExplorePosts } from "@/lib/api";
import { routes } from "@/lib/navigation";

export default async function ExplorePage() {
  const explorePosts = await fetchExplorePosts();

  return (
    <div className="mx-auto w-full max-w-xl">
      <PageHeader
        title="Explore"
        description="Discover trending posts and creators"
      />
      <div className="grid grid-cols-3 gap-1 sm:gap-2">
        {explorePosts.map((post) => (
          <Link
            key={post.id}
            href={routes.home}
            className="group relative aspect-square overflow-hidden rounded-lg"
          >
            <Image
              src={post.imageUrl}
              alt={post.author}
              fill
              sizes="(max-width: 640px) 33vw, 200px"
              className="object-cover transition group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2 opacity-0 transition group-hover:opacity-100">
              <p className="truncate text-xs font-medium text-white">{post.author}</p>
              <p className="text-xs text-slate-300">❤️ {post.likes}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

