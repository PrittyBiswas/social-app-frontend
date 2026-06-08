import React from "react";
import { 
  RiHome5Line, 
  RiCompass3Line, 
  RiMovie2Line, 
  RiMessage3Line, 
  RiNotification4Line, 
  RiArticleLine, 
  RiGroupLine, 
  RiUserSharedLine, 
  RiCalendarEventLine, 
  RiBookmarkLine, 
  RiStore2Line, 
  RiAddLine, 
  RiUser3Line 
} from "react-icons/ri";

export const routes = {
  home: "/",
  login: "/login",
  signup: "/signup",
  explore: "/explore",
  reels: "/reels",
  messages: "/messages",
  notifications: "/notifications",
  friends: "/friends",
  groups: "/groups",
  events: "/events",
  saved: "/saved",
  marketplace: "/marketplace",
  profile: (username = "you") => `/profile/${username}`,
} as const;

export type NavItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
  match?: (pathname: string) => boolean;
};

export const topNavItems: NavItem[] = [
  { label: "Home", href: routes.home, icon: <RiHome5Line className="h-5 w-5" />, match: (p) => p === "/" },
  { label: "Explore", href: routes.explore, icon: <RiCompass3Line className="h-5 w-5" /> },
  { label: "Reels", href: routes.reels, icon: <RiMovie2Line className="h-5 w-5" /> },
  { label: "Messages", href: routes.messages, icon: <RiMessage3Line className="h-5 w-5" /> },
  { label: "Notifications", href: routes.notifications, icon: <RiNotification4Line className="h-5 w-5" /> },
];

export const sidebarItems: NavItem[] = [
  { label: "Feed", href: routes.home, icon: <RiArticleLine className="h-5 w-5" />, match: (p) => p === "/" },
  { label: "Friends", href: routes.friends, icon: <RiGroupLine className="h-5 w-5" /> },
  { label: "Groups", href: routes.groups, icon: <RiUserSharedLine className="h-5 w-5" /> },
  { label: "Events", href: routes.events, icon: <RiCalendarEventLine className="h-5 w-5" /> },
  { label: "Saved", href: routes.saved, icon: <RiBookmarkLine className="h-5 w-5" /> },
  { label: "Marketplace", href: routes.marketplace, icon: <RiStore2Line className="h-5 w-5" /> },
];

export const bottomNavItems: NavItem[] = [
  { label: "Home", href: routes.home, icon: <RiHome5Line className="h-5 w-5" />, match: (p) => p === "/" },
  { label: "Explore", href: routes.explore, icon: <RiCompass3Line className="h-5 w-5" /> },
  { label: "Create", href: "#create", icon: <RiAddLine className="h-5 w-5" /> },
  { label: "Reels", href: routes.reels, icon: <RiMovie2Line className="h-5 w-5" /> },
  { label: "Profile", href: routes.profile("you"), icon: <RiUser3Line className="h-5 w-5" /> },
];

export function isActive(pathname: string, item: NavItem): boolean {
  if (item.match) return item.match(pathname);
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}
