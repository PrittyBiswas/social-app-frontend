import * as mockData from "./mock-data";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

async function fetchApi<T>(path: string, fallback: T): Promise<T> {
  // If we are server-side and building/running, let's catch any fetch issues
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      // Disable default caching so we get real-time dynamic updates in dev
      cache: "no-store",
    });
    if (!res.ok) {
      console.warn(`Backend responded with status ${res.status} for ${path}. Falling back to mock data.`);
      return fallback;
    }
    return (await res.json()) as T;
  } catch {
    // Silently fallback without crashing Next.js rendering
    return fallback;
  }
}

export async function fetchCurrentUser() {
  return fetchApi("/currentUser", mockData.currentUser);
}

export async function fetchPosts() {
  return fetchApi("/posts", mockData.feedPosts);
}

export async function createPost(content: string, author?: string, avatarUrl?: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content, author, avatarUrl }),
    });
    if (!res.ok) {
      throw new Error(`Failed to create post: ${res.statusText}`);
    }
    return await res.json();
  } catch (err) {
    console.error("Error creating post on backend, fallback to in-memory mock post", err);
    // Create local mock post
    const mockPost = {
      id: String(Date.now()),
      author: author || mockData.currentUser.name,
      handle: "@you",
      username: "you",
      time: "Just now",
      content,
      likes: 0,
      comments: 0,
      shares: 0,
      hasImage: false,
      avatarUrl: avatarUrl || mockData.currentUser.avatar,
    };
    return mockPost;
  }
}

export async function likePost(postId: string, username: string, reaction?: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/posts/${postId}/like`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, reaction }),
    });
    if (!res.ok) {
      throw new Error(`Failed to like post: ${res.statusText}`);
    }
    return await res.json();
  } catch (err) {
    console.error("Error liking post on backend, fallback to local toggle", err);
    return null;
  }
}

export async function fetchStories() {
  return fetchApi("/stories", mockData.stories);
}

export async function fetchSuggestions() {
  return fetchApi("/suggestions", mockData.suggestions);
}

export async function fetchTrending() {
  return fetchApi("/trending", mockData.trending);
}

export async function fetchExplorePosts() {
  return fetchApi("/explore", mockData.explorePosts);
}

export async function fetchReels() {
  return fetchApi("/reels", mockData.reels);
}

export async function fetchConversations() {
  return fetchApi("/conversations", mockData.conversations);
}

export async function fetchNotifications() {
  return fetchApi("/notifications", mockData.notifications);
}

export async function fetchFriends() {
  return fetchApi("/friends", mockData.friends);
}

export async function fetchFriendRequests() {
  return fetchApi("/friendRequests", mockData.friendRequests);
}

export async function fetchGroups() {
  return fetchApi("/groups", mockData.groups);
}

export async function fetchEvents() {
  return fetchApi("/events", mockData.events);
}

export async function fetchSavedItems() {
  return fetchApi("/savedItems", mockData.savedItems);
}

export async function fetchMarketplaceItems() {
  return fetchApi("/marketplace", mockData.marketplaceItems);
}

export interface UserProfile {
  name: string;
  bio: string;
  avatar: string;
  cover: string;
  posts: number;
  followers: number;
  following: number;
}

export async function fetchProfile(username: string): Promise<UserProfile> {
  const baseProfile = mockData.getProfile(username);
  const fallback: UserProfile = {
    name: baseProfile.name,
    bio: baseProfile.bio,
    avatar: baseProfile.avatar,
    cover: baseProfile.cover,
    posts: username === "you" ? mockData.currentUser.posts : 15,
    followers: username === "you" ? mockData.currentUser.followers : 150,
    following: username === "you" ? mockData.currentUser.following : 80,
  };
  return fetchApi(`/profile/${username}`, fallback);
}

