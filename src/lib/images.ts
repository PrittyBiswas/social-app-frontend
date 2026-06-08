/** Reliable placeholder images (Picsum + Pravatar) */

const pic = (seed: string, w = 800, h = 600) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;

export const brand = {
  logo: "/brand/logo.svg",
  logoIcon: "/brand/logo-icon.svg",
} as const;

export const avatars: Record<string, string> = {
  you: "https://i.pravatar.cc/150?img=12",
  sarahc: "https://i.pravatar.cc/150?img=5",
  mikej: "https://i.pravatar.cc/150?img=11",
  emmaw: "https://i.pravatar.cc/150?img=9",
  alexr: "https://i.pravatar.cc/150?img=15",
  jordanl: "https://i.pravatar.cc/150?img=3",
  miap: "https://i.pravatar.cc/150?img=20",
  "your-story": "https://i.pravatar.cc/150?img=12",
  sarah: "https://i.pravatar.cc/150?img=5",
  mike: "https://i.pravatar.cc/150?img=11",
  emma: "https://i.pravatar.cc/150?img=9",
  alex: "https://i.pravatar.cc/150?img=15",
  jordan: "https://i.pravatar.cc/150?img=3",
};

export function getAvatar(key: string): string {
  return avatars[key] ?? `https://i.pravatar.cc/150?u=${encodeURIComponent(key)}`;
}

export const covers: Record<string, string> = {
  you: pic("cover-you", 1200, 400),
  sarahc: pic("cover-sarah", 1200, 400),
  mikej: pic("cover-mike", 1200, 400),
  emmaw: pic("cover-emma", 1200, 400),
  alexr: pic("cover-alex", 1200, 400),
  default: pic("cover-default", 1200, 400),
};

export const posts = {
  photography: pic("post-photo", 800, 600),
  hike: pic("post-hike", 800, 600),
  community: pic("post-community", 800, 600),
  coffee: pic("post-coffee", 800, 600),
  sunset: pic("post-sunset", 800, 600),
  city: pic("post-city", 800, 600),
  food: pic("post-food", 800, 600),
  fitness: pic("post-fitness", 800, 600),
  art: pic("post-art", 800, 600),
  music: pic("post-music", 800, 600),
  tech: pic("post-tech", 800, 600),
  nature: pic("post-nature", 800, 600),
  fashion: pic("post-fashion", 800, 600),
  workspace: pic("post-workspace", 800, 600),
  camera: pic("market-camera", 600, 600),
  desk: pic("market-desk", 600, 600),
  yoga: pic("market-yoga", 600, 600),
  speaker: pic("market-speaker", 600, 600),
};

export const marketplacePhotos = [
  posts.camera,
  posts.desk,
  posts.yoga,
  posts.speaker,
];

export const explorePhotos = [
  pic("explore-1", 600, 600),
  pic("explore-2", 600, 600),
  pic("explore-3", 600, 600),
  pic("explore-4", 600, 600),
  pic("explore-5", 600, 600),
  pic("explore-6", 600, 600),
  pic("explore-7", 600, 600),
  pic("explore-8", 600, 600),
  pic("explore-9", 600, 600),
];

export const profileGridPhotos = explorePhotos;

export const reelThumbnails = [
  pic("reel-1", 600, 900),
  pic("reel-2", 600, 900),
  pic("reel-3", 600, 900),
  pic("reel-4", 600, 900),
];

export const eventCovers = [
  pic("event-1", 800, 400),
  pic("event-2", 800, 400),
  pic("event-3", 800, 400),
];

export const groupCovers = [
  pic("group-1", 400, 400),
  pic("group-2", 400, 400),
  pic("group-3", 400, 400),
];

export const savedThumbnails = [
  pic("saved-1", 200, 200),
  pic("saved-2", 200, 200),
  pic("saved-3", 200, 200),
];
