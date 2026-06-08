"use client";

import { useEffect, useState } from "react";
import { stories as mockStories, currentUser } from "@/lib/mock-data";
import { PostCard } from "@/components/posts/PostCard";
import { Avatar } from "@/components/ui/Avatar";
import { usePostComposer } from "@/context/PostComposerContext";
import { fetchStories } from "@/lib/api";

function StoryAvatar({
  name,
  isOwn,
  avatarKey,
}: {
  name: string;
  isOwn?: boolean;
  avatarKey: string;
}) {
  return (
    <button type="button" className="flex shrink-0 flex-col items-center gap-1.5">
      <div className={`rounded-full p-[2px] ${isOwn ? "bg-white/20" : "story-ring"}`}>
        <div className="rounded-full ring-2 ring-slate-950">
          {isOwn ? (
            <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-slate-800">
              <Avatar src={undefined} seed={avatarKey} alt={name} size={64} />
              <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-2xl">
                ➕
              </span>
            </div>
          ) : (
            <Avatar seed={avatarKey} alt={name} size={64} />
          )}
        </div>
      </div>
      <span className="max-w-[72px] truncate text-xs text-slate-400">{name}</span>
    </button>
  );
}

import { RiImage2Line, RiVideoLine, RiBroadcastLine, RiEmotionHappyLine } from "react-icons/ri";

export function Feed() {
  const { openComposer, posts, loading } = usePostComposer();
  const [stories, setStories] = useState<typeof mockStories>(mockStories);

  useEffect(() => {
    fetchStories().then((data) => {
      if (data) setStories(data);
    });
  }, []);

  return (
    <section className="mx-auto w-full max-w-xl space-y-5">
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="flex gap-4 overflow-x-auto pb-1">
          {stories.map((story) => (
            <StoryAvatar
              key={story.name}
              name={story.name}
              isOwn={story.isOwn}
              avatarKey={story.avatarKey}
            />
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="flex items-center gap-3">
          <Avatar src={currentUser.avatar} alt="Your profile" size={40} />
          <button
            type="button"
            onClick={openComposer}
            className="flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-left text-sm text-slate-400 transition hover:bg-white/10"
          >
            What&apos;s on your mind?
          </button>
        </div>
        <div className="mt-3 flex justify-around border-t border-white/10 pt-3">
          {[
            { label: "Photo", icon: <RiImage2Line className="h-4 w-4 text-emerald-500" /> },
            { label: "Reel", icon: <RiVideoLine className="h-4 w-4 text-indigo-400" /> },
            { label: "Live", icon: <RiBroadcastLine className="h-4 w-4 text-rose-500" /> },
            { label: "Feeling", icon: <RiEmotionHappyLine className="h-4 w-4 text-amber-500" /> },
          ].map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={openComposer}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
            >
              {action.icon}
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-10">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
        </div>
      ) : posts.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-slate-400">
          No posts found. Start by writing one above!
        </div>
      ) : (
        posts.map((post) => (
          <PostCard key={post.id} {...post} />
        ))
      )}
    </section>
  );
}

