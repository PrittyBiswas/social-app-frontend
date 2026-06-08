"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { AppImage } from "@/components/ui/AppImage";
import { routes } from "@/lib/navigation";
import { usePostComposer } from "@/context/PostComposerContext";
import { RiHeartFill, RiHeartLine, RiChat3Line, RiShareForwardLine } from "react-icons/ri";

type PostCardProps = {
  id: string;
  author: string;
  handle: string;
  username: string;
  time: string;
  content: string;
  likes: number;
  comments: number;
  shares: number;
  hasImage?: boolean;
  imageUrl?: string;
  avatarUrl?: string;
  likedBy?: string[];
};

export function PostCard({
  id,
  author,
  handle,
  username,
  time,
  content,
  likes,
  comments,
  shares,
  hasImage = false,
  imageUrl,
  avatarUrl,
  likedBy = [],
}: PostCardProps) {
  const { likePostToggle } = usePostComposer();
  const isLiked = likedBy.includes("you");

  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
      <Link
        href={routes.profile(username)}
        className="flex items-center gap-3 p-4 transition hover:bg-white/[0.02]"
      >
        <Avatar src={avatarUrl} seed={username} alt={author} size={40} />
        <div>
          <p className="font-semibold text-white">{author}</p>
          <p className="text-xs text-slate-400">
            {handle} · {time}
          </p>
        </div>
      </Link>

      <div className="px-4 pb-3">
        <p className="text-sm leading-relaxed text-slate-200">{content}</p>
      </div>

      {hasImage && imageUrl && (
        <AppImage
          src={imageUrl}
          alt={`Post by ${author}`}
          aspectClass="aspect-[4/3]"
          sizes="(max-width: 640px) 100vw, 600px"
        />
      )}

      <div className="flex items-center justify-between px-4 py-3 text-xs text-slate-400">
        <span>{likes} likes</span>
        <span>
          {comments} comments · {shares} shares
        </span>
      </div>

      <div className="flex border-t border-white/10">
        <button
          type="button"
          onClick={() => likePostToggle(id)}
          className={`flex flex-1 items-center justify-center gap-1.5 py-3 text-sm font-medium transition hover:bg-white/5 ${
            isLiked ? "text-rose-500 font-semibold" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          {isLiked ? (
            <RiHeartFill className="h-4.5 w-4.5 text-rose-500" />
          ) : (
            <RiHeartLine className="h-4.5 w-4.5" />
          )}
          Like
        </button>

        <button
          type="button"
          className="flex flex-1 items-center justify-center gap-1.5 py-3 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
        >
          <RiChat3Line className="h-4.5 w-4.5" />
          Comment
        </button>

        <button
          type="button"
          className="flex flex-1 items-center justify-center gap-1.5 py-3 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
        >
          <RiShareForwardLine className="h-4.5 w-4.5" />
          Share
        </button>
      </div>
    </article>
  );
}

