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
  reactions?: Record<string, string>;
};

type PostComposerContextValue = {
  posts: Post[];
  loading: boolean;
  openComposer: () => void;
  closeComposer: () => void;
  addPost: (content: string) => Promise<void>;
  likePostToggle: (postId: string, reaction?: string) => Promise<void>;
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

  const likePostToggle = useCallback(async (postId: string, reaction?: string) => {
    // Optimistic UI update
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const likedBy = post.likedBy || [];
          const reactions = post.reactions || {};
          const currentReaction = reactions["you"];
          
          const updatedReactions = { ...reactions };
          let updatedLikedBy = [...likedBy];
          
          if (reaction) {
            if (currentReaction === reaction) {
              // toggle off
              delete updatedReactions["you"];
              updatedLikedBy = updatedLikedBy.filter((u) => u !== "you");
            } else {
              // set new reaction
              updatedReactions["you"] = reaction;
              if (!updatedLikedBy.includes("you")) {
                updatedLikedBy.push("you");
              }
            }
          } else {
            if (currentReaction) {
              // toggle off
              delete updatedReactions["you"];
              updatedLikedBy = updatedLikedBy.filter((u) => u !== "you");
            } else {
              // default like
              updatedReactions["you"] = "👍";
              if (!updatedLikedBy.includes("you")) {
                updatedLikedBy.push("you");
              }
            }
          }

          return {
            ...post,
            likes: updatedLikedBy.length,
            likedBy: updatedLikedBy,
            reactions: updatedReactions,
          };
        }
        return post;
      })
    );

    try {
      const updatedPost = await likePost(postId, "you", reaction);
      if (updatedPost) {
        // Sync with backend response if successful
        setPosts((prevPosts) =>
          prevPosts.map((post) => (post.id === postId ? updatedPost : post))
        );
      }
    } catch (error) {
      console.error("Failed to like post:", error);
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

