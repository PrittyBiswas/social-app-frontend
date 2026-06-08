import {
  avatars,
  covers,
  eventCovers,
  explorePhotos,
  getAvatar,
  groupCovers,
  marketplacePhotos,
  posts,
  profileGridPhotos,
  reelThumbnails,
  savedThumbnails,
} from "@/lib/images";

export const currentUser = {
  name: "Your Profile",
  username: "you",
  handle: "@you",
  bio: "Building connections one bond at a time ✨",
  location: "San Francisco, CA",
  joined: "March 2026",
  followers: 842,
  following: 356,
  posts: 48,
  avatar: avatars.you,
  cover: covers.you,
};

export const stories = [
  { name: "Your Story", isOwn: true, avatarKey: "your-story" },
  { name: "Sarah", isOwn: false, avatarKey: "sarah" },
  { name: "Mike", isOwn: false, avatarKey: "mike" },
  { name: "Emma", isOwn: false, avatarKey: "emma" },
  { name: "Alex", isOwn: false, avatarKey: "alex" },
  { name: "Jordan", isOwn: false, avatarKey: "jordan" },
];

export const feedPosts = [
  {
    id: "1",
    author: "Sarah Chen",
    handle: "@sarahc",
    username: "sarahc",
    time: "2h ago",
    content:
      "Just launched my photography page on Bondly Connect! 📸 Excited to share moments and connect with creative people here.",
    likes: 128,
    comments: 24,
    shares: 8,
    hasImage: true,
    imageUrl: posts.photography,
    avatarUrl: avatars.sarahc,
  },
  {
    id: "2",
    author: "Mike Johnson",
    handle: "@mikej",
    username: "mikej",
    time: "5h ago",
    content:
      "Weekend hike was incredible. Nothing beats disconnecting and reconnecting with nature 🏔️ #WeekendVibes",
    likes: 89,
    comments: 12,
    shares: 3,
    hasImage: true,
    imageUrl: posts.hike,
    avatarUrl: avatars.mikej,
  },
  {
    id: "3",
    author: "Emma Wilson",
    handle: "@emmaw",
    username: "emmaw",
    time: "1d ago",
    content:
      "Grateful for this community. Shoutout to everyone who supported my small business launch last week! 🙏",
    likes: 256,
    comments: 41,
    shares: 15,
    hasImage: false,
    avatarUrl: avatars.emmaw,
  },
];

export const suggestions = [
  { name: "Alex Rivera", username: "alexr", mutual: "12 mutual friends", avatar: avatars.alexr },
  { name: "Jordan Lee", username: "jordanl", mutual: "8 mutual friends", avatar: avatars.jordanl },
  { name: "Mia Patel", username: "miap", mutual: "5 mutual friends", avatar: avatars.miap },
];

export const trending = [
  { tag: "#BondlyLaunch", posts: "2.4K posts" },
  { tag: "#WeekendVibes", posts: "890 posts" },
  { tag: "#PhotoOfTheDay", posts: "1.2K posts" },
];

export const explorePosts = [
  { id: "e1", author: "Creative Studio", likes: "1.2K", imageUrl: explorePhotos[0] },
  { id: "e2", author: "Travel Diaries", likes: "890", imageUrl: explorePhotos[1] },
  { id: "e3", author: "Food Lovers", likes: "2.1K", imageUrl: explorePhotos[2] },
  { id: "e4", author: "Fitness Hub", likes: "654", imageUrl: explorePhotos[3] },
  { id: "e5", author: "Art Gallery", likes: "1.5K", imageUrl: explorePhotos[4] },
  { id: "e6", author: "Music Vibes", likes: "987", imageUrl: explorePhotos[5] },
  { id: "e7", author: "Tech Talk", likes: "432", imageUrl: explorePhotos[6] },
  { id: "e8", author: "Nature Pics", likes: "3.2K", imageUrl: explorePhotos[7] },
  { id: "e9", author: "Style Daily", likes: "765", imageUrl: explorePhotos[8] },
];

export const reels = [
  { id: "r1", author: "Sarah Chen", views: "12.4K", caption: "Sunset timelapse 🌅", thumbnail: reelThumbnails[0] },
  { id: "r2", author: "Mike Johnson", views: "8.2K", caption: "Trail running tips", thumbnail: reelThumbnails[1] },
  { id: "r3", author: "Emma Wilson", views: "24.1K", caption: "Coffee art tutorial", thumbnail: reelThumbnails[2] },
  { id: "r4", author: "Alex Rivera", views: "5.6K", caption: "Quick guitar riff", thumbnail: reelThumbnails[3] },
];

export const conversations = [
  { id: "c1", name: "Sarah Chen", lastMessage: "See you at the event!", time: "2m", unread: 2, avatar: avatars.sarahc },
  { id: "c2", name: "Design Group", lastMessage: "Mike: Updated the mockups", time: "1h", unread: 0, avatar: avatars.mikej },
  { id: "c3", name: "Jordan Lee", lastMessage: "Thanks for the intro 🙌", time: "3h", unread: 0, avatar: avatars.jordanl },
  { id: "c4", name: "Emma Wilson", lastMessage: "Love your latest post!", time: "1d", unread: 1, avatar: avatars.emmaw },
];

export const notifications = [
  { id: "n1", type: "like", user: "Sarah Chen", text: "liked your post", time: "5m ago", avatar: avatars.sarahc },
  { id: "n2", type: "follow", user: "Alex Rivera", text: "started following you", time: "1h ago", avatar: avatars.alexr },
  { id: "n3", type: "comment", user: "Mike Johnson", text: 'commented: "Great shot!"', time: "2h ago", avatar: avatars.mikej },
  { id: "n4", type: "event", user: "Bondly Connect", text: "invited you to Community Meetup", time: "1d ago", avatar: avatars.you },
];

export const friends = [
  { name: "Sarah Chen", username: "sarahc", mutual: 24, online: true, avatar: avatars.sarahc },
  { name: "Mike Johnson", username: "mikej", mutual: 18, online: true, avatar: avatars.mikej },
  { name: "Emma Wilson", username: "emmaw", mutual: 12, online: false, avatar: avatars.emmaw },
  { name: "Alex Rivera", username: "alexr", mutual: 8, online: false, avatar: avatars.alexr },
];

export const friendRequests = [
  { name: "Jordan Lee", username: "jordanl", mutual: 6, avatar: avatars.jordanl },
  { name: "Mia Patel", username: "miap", mutual: 4, avatar: avatars.miap },
];

export const groups = [
  { name: "Photography Enthusiasts", members: "12.4K", category: "Arts", cover: groupCovers[0] },
  { name: "Startup Founders", members: "8.2K", category: "Business", cover: groupCovers[1] },
  { name: "Weekend Hikers", members: "3.1K", category: "Outdoors", cover: groupCovers[2] },
];

export const events = [
  { name: "Bondly Community Meetup", date: "Jun 15, 2026", location: "San Francisco", going: 128, cover: eventCovers[0] },
  { name: "Photo Walk Downtown", date: "Jun 22, 2026", location: "Oakland", going: 45, cover: eventCovers[1] },
  { name: "Tech & Coffee Chat", date: "Jul 1, 2026", location: "Online", going: 89, cover: eventCovers[2] },
];

export const savedItems = [
  { title: "10 tips for better photography", type: "Post", author: "Sarah Chen", thumbnail: savedThumbnails[0] },
  { title: "Startup funding guide", type: "Article", author: "Mike Johnson", thumbnail: savedThumbnails[1] },
  { title: "Weekend hiking trails", type: "Post", author: "Emma Wilson", thumbnail: savedThumbnails[2] },
];

export const marketplaceItems = [
  { title: "Vintage Camera", price: "$120", location: "SF Bay Area", imageUrl: marketplacePhotos[0] },
  { title: "Standing Desk", price: "$250", location: "Oakland", imageUrl: marketplacePhotos[1] },
  { title: "Yoga Mat (New)", price: "$35", location: "San Jose", imageUrl: marketplacePhotos[2] },
  { title: "Bluetooth Speaker", price: "$45", location: "Berkeley", imageUrl: marketplacePhotos[3] },
];

export const profilePosts = profileGridPhotos.map((imageUrl, i) => ({
  id: `p${i + 1}`,
  likes: [124, 89, 256, 412, 67, 198, 331, 145, 278][i],
  imageUrl,
}));

export const profileDetails: Record<string, { name: string; bio: string; avatar: string; cover: string }> = {
  you: { name: currentUser.name, bio: currentUser.bio, avatar: avatars.you, cover: covers.you },
  sarahc: { name: "Sarah Chen", bio: "Photographer · Visual storyteller 📸", avatar: avatars.sarahc, cover: covers.sarahc },
  mikej: { name: "Mike Johnson", bio: "Hiker · Outdoor enthusiast 🏔️", avatar: avatars.mikej, cover: covers.mikej },
  emmaw: { name: "Emma Wilson", bio: "Small business owner · Community builder", avatar: avatars.emmaw, cover: covers.emmaw },
  alexr: { name: "Alex Rivera", bio: "Musician · Creative soul 🎸", avatar: avatars.alexr, cover: covers.alexr },
};

export function getProfile(username: string) {
  return (
    profileDetails[username] ?? {
      name: username.charAt(0).toUpperCase() + username.slice(1),
      bio: "Bondly Connect member",
      avatar: getAvatar(username),
      cover: covers.default,
    }
  );
}
