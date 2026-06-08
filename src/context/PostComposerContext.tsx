"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { PostComposerModal } from "@/components/posts/PostComposerModal";
import { fetchPosts, createPost, likePost } from "@/lib/api";

type Post = {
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

type PostComposerContextValue = {
  posts: Post[];
  loading: boolean;
  openComposer: () => void;
  closeComposer: () => void;
  addPost: (content: string) => Promise<void>;
  likePostToggle: (postId: string) => Promise<void>;
  refreshPosts: () => Promise<void>;
};

const PostComposerContext = createContext<PostComposerContextValue | null>(null);

export function PostComposerProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const openComposer = useCallback(() => setIsOpen(true), []);
  const closeComposer = useCallback(() => setIsOpen(false), []);

  const refreshPosts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchPosts();
      setPosts(data);
    } catch (error) {
      console.error("Failed to load posts:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch posts on mount
  useEffect(() => {
    refreshPosts();
  }, [refreshPosts]);

  const addPost = useCallback(async (content: string) => {
    try {
      const newPost = await createPost(content);
      // Update local state by placing new post at the top
      setPosts((prev) => [newPost, ...prev]);
    } catch (error) {
      console.error("Failed to add post:", error);
    }
  }, []);

  const likePostToggle = useCallback(async (postId: string) => {
    // Optimistic UI update
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const likedBy = post.likedBy || [];
          const hasLiked = likedBy.includes("you");
          const updatedLikedBy = hasLiked
            ? likedBy.filter((u) => u !== "you")
            : [...likedBy, "you"];
          const likesCount = hasLiked ? Math.max(0, post.likes - 1) : post.likes + 1;
          return {
            ...post,
            likes: likesCount,
            likedBy: updatedLikedBy,
          };
        }
        return post;
      })
    );

    try {
      const updatedPost = await likePost(postId, "you");
      if (updatedPost) {
        // Sync with backend response if successful
        setPosts((prevPosts) =>
          prevPosts.map((post) => (post.id === postId ? updatedPost : post))
        );
      }
    } catch (error) {
      console.error("Failed to like post:", error);
      // Revert could be implemented if necessary, but keep simple since it falls back gracefully
    }
  }, []);

  const value = useMemo(
    () => ({
      posts,
      loading,
      openComposer,
      closeComposer,
      addPost,
      likePostToggle,
      refreshPosts,
    }),
    [posts, loading, openComposer, closeComposer, addPost, likePostToggle, refreshPosts]
  );

  return (
    <PostComposerContext.Provider value={value}>
      {children}
      <PostComposerModal isOpen={isOpen} onClose={closeComposer} />
    </PostComposerContext.Provider>
  );
}

export function usePostComposer() {
  const context = useContext(PostComposerContext);
  if (!context) {
    throw new Error("usePostComposer must be used within PostComposerProvider");
  }
  return context;
}

