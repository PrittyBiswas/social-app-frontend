import Link from "next/link";
import Image from "next/image";
import { fetchProfile } from "@/lib/api";
import { profilePosts } from "@/lib/mock-data";
import { routes } from "@/lib/navigation";

type ProfilePageProps = {
  params: Promise<{ username: string }>;
};

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { username } = await params;
  const profile = await fetchProfile(username);
  const isOwnProfile = username === "you";

  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
        <div className="relative h-32 sm:h-40">
          <Image
            src={profile.cover}
            alt={`${profile.name} cover`}
            fill
            className="object-cover"
            sizes="600px"
            priority
          />
        </div>
        <div className="relative px-4 pb-4">
          <div className="absolute -top-12 left-4 overflow-hidden rounded-full border-4 border-slate-950">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={96}
              height={96}
              className="h-24 w-24 object-cover"
            />
          </div>
          <div className="pt-14">
            <h1 className="text-xl font-bold text-white">{profile.name}</h1>
            <p className="text-sm text-slate-400">@{username}</p>
            <p className="mt-2 text-sm text-slate-300">{profile.bio}</p>

            <div className="mt-4 flex gap-6 text-sm">
              <span>
                <strong className="text-white">{profile.posts}</strong>{" "}
                <span className="text-slate-400">posts</span>
              </span>
              <span>
                <strong className="text-white">{profile.followers}</strong>{" "}
                <span className="text-slate-400">followers</span>
              </span>
              <span>
                <strong className="text-white">{profile.following}</strong>{" "}
                <span className="text-slate-400">following</span>
              </span>
            </div>

            <div className="mt-4 flex gap-2">
              {isOwnProfile ? (
                <Link
                  href={routes.login}
                  className="rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/15"
                >
                  Edit Profile
                </Link>
              ) : (
                <>
                  <button
                     type="button"
                     className="rounded-xl bg-gradient-to-r from-bond-500 to-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    Follow
                  </button>
                  <Link
                    href={routes.messages}
                    className="rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/15"
                  >
                    Message
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-1 sm:gap-2">
        {profilePosts.map((post) => (
          <Link
            key={post.id}
            href={routes.home}
            className="group relative aspect-square overflow-hidden rounded-lg"
          >
            <Image
              src={post.imageUrl}
              alt="Profile post"
              fill
              sizes="(max-width: 640px) 33vw, 200px"
              className="object-cover transition group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition group-hover:opacity-100">
              <span className="text-sm font-medium text-white">❤️ {post.likes}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

