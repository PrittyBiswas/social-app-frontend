"use client";

import { useState } from "react";
import Image from "next/image";
import { Avatar } from "@/components/ui/Avatar";
import { currentUser } from "@/lib/mock-data";
import { posts } from "@/lib/images";
import { usePostComposer } from "@/context/PostComposerContext";

type PostComposerModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

import { RiImage2Line, RiVideoLine, RiUserAddLine, RiEmotionHappyLine, RiMapPinLine } from "react-icons/ri";

export function PostComposerModal({ isOpen, onClose }: PostComposerModalProps) {
  const { addPost } = usePostComposer();
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handlePost = async () => {
    if (!content.trim()) return;
    setIsSubmitting(true);
    try {
      await addPost(content.trim());
      setContent("");
      onClose();
    } catch (err) {
      console.error("Failed to post:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Close modal"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        disabled={isSubmitting}
      />

      <div className="relative z-10 w-full max-w-lg rounded-t-2xl border border-white/10 bg-slate-900 p-5 shadow-2xl sm:rounded-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Create Post</h2>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="mb-4 flex items-center gap-3">
          <Avatar src={currentUser.avatar} alt="Your profile" size={40} />
          <div>
            <p className="font-medium text-white">Your Profile</p>
            <p className="text-xs text-slate-400">Public · Anyone can see</p>
          </div>
        </div>

        <textarea
          placeholder="What's on your mind?"
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={isSubmitting}
          className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 placeholder:text-slate-500 outline-none transition focus:border-bond-500/50 focus:ring-2 focus:ring-bond-500/20"
        />

        <div className="relative mt-4 aspect-video overflow-hidden rounded-xl border border-dashed border-white/15">
          <Image
            src={posts.community}
            alt="Preview"
            fill
            className="object-cover opacity-60"
            sizes="500px"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 p-4 text-center">
            <p className="text-3xl">🖼️</p>
            <p className="mt-2 text-sm text-slate-200">Add photos or videos</p>
            <button
              type="button"
              className="mt-3 rounded-lg bg-white/20 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/30"
            >
              Choose files
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { label: "Photo", icon: <RiImage2Line className="h-4 w-4 text-emerald-500" /> },
            { label: "Reel", icon: <RiVideoLine className="h-4 w-4 text-indigo-400" /> },
            { label: "Tag people", icon: <RiUserAddLine className="h-4 w-4 text-sky-400" /> },
            { label: "Feeling", icon: <RiEmotionHappyLine className="h-4 w-4 text-amber-500" /> },
            { label: "Location", icon: <RiMapPinLine className="h-4 w-4 text-rose-500" /> },
          ].map((action) => (
            <button
              key={action.label}
              type="button"
              className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400 transition hover:bg-white/10 hover:text-slate-200"
            >
              {action.icon}
              {action.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handlePost}
          disabled={isSubmitting || !content.trim()}
          className="mt-5 w-full rounded-xl bg-gradient-to-r from-bond-500 to-indigo-500 py-3 text-sm font-semibold text-white shadow-lg shadow-bond-500/25 transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Posting..." : "Post"}
        </button>
      </div>
    </div>
  );
}

