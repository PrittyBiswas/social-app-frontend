"use client";

import { useState } from "react";
import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { AppImage } from "@/components/ui/AppImage";
import { routes } from "@/lib/navigation";
import { usePostComposer } from "@/context/PostComposerContext";
import { useAuth } from "@/context/AuthContext";
import { RiHeartLine, RiChat3Line, RiShareForwardLine } from "react-icons/ri";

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
  reactions?: Record<string, string>;
};

interface Comment {
  id: string;
  author: string;
  username: string;
  avatarUrl: string;
  content: string;
  time: string;
}

const INITIAL_COMMENTS: Record<string, Comment[]> = {
  "1": [
    {
      id: "c1_1",
      author: "Mike Johnson",
      username: "mikej",
      avatarUrl: "https://i.pravatar.cc/150?img=11",
      content: "Congratulations Sarah! The photos look absolutely stunning. 📸✨",
      time: "1h ago",
    },
    {
      id: "c1_2",
      author: "Emma Wilson",
      username: "emmaw",
      avatarUrl: "https://i.pravatar.cc/150?img=9",
      content: "Love the lighting in these! Can't wait to see more of your work.",
      time: "30m ago",
    },
  ],
  "2": [
    {
      id: "c2_1",
      author: "Sarah Chen",
      username: "sarahc",
      avatarUrl: "https://i.pravatar.cc/150?img=5",
      content: "Which trail is this? Looks like an amazing viewpoint! 🏔️",
      time: "3h ago",
    },
  ],
  "3": [
    {
      id: "c3_1",
      author: "Alex Rivera",
      username: "alexr",
      avatarUrl: "https://i.pravatar.cc/150?img=15",
      content: "You deserve all the success Emma! The launch was amazing. 🙌",
      time: "18h ago",
    },
  ],
};

const REACTION_OPTIONS = [
  { emoji: "👍", label: "Like", colorClass: "text-blue-400 font-semibold" },
  { emoji: "❤️", label: "Love", colorClass: "text-rose-400 font-semibold" },
  { emoji: "😂", label: "Haha", colorClass: "text-amber-400 font-semibold" },
  { emoji: "😮", label: "Wow", colorClass: "text-indigo-400 font-semibold" },
  { emoji: "😢", label: "Sad", colorClass: "text-sky-300 font-semibold" },
  { emoji: "😡", label: "Angry", colorClass: "text-orange-500 font-semibold" },
  { emoji: "🔥", label: "Fire", colorClass: "text-amber-500 font-semibold animate-pulse" },
  { emoji: "🎉", label: "Celebrate", colorClass: "text-emerald-400 font-semibold" },
];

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
  reactions = {},
}: PostCardProps) {
  const { likePostToggle } = usePostComposer();
  const { user } = useAuth();

  const [showComments, setShowComments] = useState(false);
  const [commentsList, setCommentsList] = useState<Comment[]>(() => INITIAL_COMMENTS[id] || []);
  const [commentText, setCommentText] = useState("");
  const [commentsCount, setCommentsCount] = useState(comments);

  const myReaction = reactions["you"];
  
  const activeReaction = myReaction 
    ? REACTION_OPTIONS.find(r => r.emoji === myReaction) 
    : null;

  const uniqueReactions = Object.keys(reactions).length > 0
    ? Array.from(new Set(Object.values(reactions))).slice(0, 3)
    : (likes > 0 ? ["👍"] : []);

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

      <div className="flex items-center justify-between px-4 py-3 text-xs text-slate-400 border-b border-white/[0.05]">
        <div className="flex items-center gap-1.5">
          {likes > 0 && (
            <div className="flex items-center gap-1.5">
              <div className="flex items-center -space-x-1.5">
                {uniqueReactions.map((emoji, index) => (
                  <span 
                    key={index} 
                    className="text-xs bg-slate-900 rounded-full w-5.5 h-5.5 flex items-center justify-center border border-white/10 select-none shadow-md"
                  >
                    {emoji}
                  </span>
                ))}
              </div>
              <span className="hover:underline hover:text-slate-200 cursor-pointer transition">
                {likes} {likes === 1 ? "reaction" : "reactions"}
              </span>
            </div>
          )}
          {likes === 0 && <span>0 reactions</span>}
        </div>
        <span>
          {commentsCount} comments · {shares} shares
        </span>
      </div>

      <div className="flex border-t border-white/10">
        <div className="relative flex-1 group">
          <div className="absolute bottom-full left-4 mb-2 hidden group-hover:flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-950/95 px-2 py-1.5 shadow-2xl backdrop-blur-md z-50 animate-fade-in-up">
            {REACTION_OPTIONS.map((option) => (
              <button
                key={option.emoji}
                type="button"
                onClick={() => {
                  likePostToggle(id, option.emoji);
                }}
                className="group/emoji relative transform transition-all duration-150 hover:-translate-y-1.5 hover:scale-130 px-1 py-0.5 text-2xl active:scale-95 cursor-pointer"
              >
                <span className="inline-block transition-transform filter hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
                  {option.emoji}
                </span>
                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 scale-0 rounded bg-slate-900/90 border border-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-white shadow-md transition-all group-hover/emoji:scale-100 whitespace-nowrap">
                  {option.label}
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => likePostToggle(id)}
            className={`w-full flex items-center justify-center gap-1.5 py-3 text-sm font-medium transition hover:bg-white/5 cursor-pointer ${
              activeReaction ? activeReaction.colorClass : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {activeReaction ? (
              <span className="text-base leading-none">{activeReaction.emoji}</span>
            ) : (
              <RiHeartLine className="h-4.5 w-4.5" />
            )}
            <span>{activeReaction ? activeReaction.label : "Like"}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowComments(!showComments)}
          className={`flex flex-1 items-center justify-center gap-1.5 py-3 text-sm font-medium transition hover:bg-white/5 cursor-pointer ${
            showComments ? "text-blue-400 font-semibold" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <RiChat3Line className="h-4.5 w-4.5" />
          Comment
        </button>

        <button
          type="button"
          className="flex flex-1 items-center justify-center gap-1.5 py-3 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-slate-200 cursor-pointer"
        >
          <RiShareForwardLine className="h-4.5 w-4.5" />
          Share
        </button>
      </div>

      {showComments && (
        <div className="border-t border-white/10 bg-white/[0.01] px-4 py-4 space-y-4 animate-fade-in">
          {/* Comment Input */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              if (!commentText.trim()) return;
              const newComment: Comment = {
                id: String(Date.now()),
                author: user?.displayName || "Your Profile",
                username: user?.email?.split("@")[0] || "you",
                avatarUrl: user?.photoURL || "https://i.pravatar.cc/150?img=12",
                content: commentText.trim(),
                time: "Just now",
              };
              setCommentsList([...commentsList, newComment]);
              setCommentsCount(prev => prev + 1);
              setCommentText("");
            }}
            className="flex gap-3 items-start"
          >
            <Avatar 
              src={user?.photoURL || "https://i.pravatar.cc/150?img=12"} 
              seed={user?.email?.split("@")[0] || "you"} 
              alt={user?.displayName || "You"} 
              size={32} 
            />
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-3 py-1.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all duration-200"
              />
              <button
                type="submit"
                disabled={!commentText.trim()}
                className={`px-4 py-1.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  commentText.trim() 
                    ? "bg-blue-500 hover:bg-blue-600 text-white shadow-lg shadow-blue-500/20" 
                    : "bg-white/5 text-slate-500 cursor-not-allowed"
                }`}
              >
                Post
              </button>
            </div>
          </form>

          {/* Comment List */}
          {commentsList.length > 0 ? (
            <div className="space-y-3.5 pt-2 max-h-[300px] overflow-y-auto pr-1">
              {commentsList.map((comment) => (
                <div key={comment.id} className="flex gap-3 items-start text-sm animate-fade-in-up">
                  <Link href={routes.profile(comment.username)}>
                    <Avatar 
                      src={comment.avatarUrl} 
                      seed={comment.username} 
                      alt={comment.author} 
                      size={32} 
                      className="hover:opacity-85 transition cursor-pointer"
                    />
                  </Link>
                  <div className="flex-1 bg-white/[0.03] border border-white/[0.05] rounded-2xl px-3.5 py-2.5">
                    <div className="flex justify-between items-baseline mb-1">
                      <Link href={routes.profile(comment.username)} className="hover:underline">
                        <span className="font-semibold text-white">{comment.author}</span>
                      </Link>
                      <span className="text-[10px] text-slate-400">{comment.time}</span>
                    </div>
                    <p className="text-slate-200 text-sm leading-relaxed">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 text-center py-2">No comments yet. Be the first to comment!</p>
          )}
        </div>
      )}
    </article>
  );
}

