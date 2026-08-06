# Bondly Connect

LIVE LINK : https://social-app-frontend-beta.vercel.app/
Backed : https://github.com/PrittyBiswas/social-app-backend

**Where stories meet community.**

Bondly Connect is a modern social media platform that combines the best of **Facebook** (community, groups, events, marketplace) and **Instagram** (stories, visual feed, reels, explore). This repository contains the **frontend MVP** — a fully navigable UI shell with mock data, ready for backend integration.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [What Users Can Do](#what-users-can-do)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Pages & Routes](#pages--routes)
- [Architecture Highlights](#architecture-highlights)
- [Design System](#design-system)
- [Roadmap](#roadmap)
- [Troubleshooting](#troubleshooting)

---

## Overview

Bondly Connect is built as a **Next.js App Router** application with a responsive, dark-themed interface. The current release focuses on:

- A complete **multi-page social UI** with connected navigation
- **Instagram-style** stories and visual discovery
- **Facebook-style** post composer, friends, groups, events, and marketplace
- **Authentication screens** (UI only — backend pending)
- **Mobile-first** bottom navigation for smaller screens

> **Note:** This is a frontend prototype. All data is mock/static. Login, posting, and interactions are visual only until the backend is connected.

---

## Features

### Home Feed
- **Stories strip** — horizontal scroll with animated story rings (Instagram-style)
- **Post composer** — “What’s on your mind?” with quick actions (Photo, Reel, Live, Feeling)
- **Feed posts** — author info, content, image placeholder, like/comment/share actions
- **Post composer modal** — full-screen create-post dialog with caption, media upload placeholder, and tagging options

### Authentication
- **Login** — email/password form with Google & Apple sign-in placeholders
- **Sign up** — registration form (name, username, email, password)
- Cross-linked auth pages with redirect to home on submit (mock flow)

### Explore
- **Discovery grid** — 3-column photo grid with hover previews
- Trending content layout inspired by Instagram Explore

### Reels
- **Short video grid** — vertical 9:16 cards with play overlay, captions, and view counts

### Messages
- **Conversation list** — chat previews with unread badges and timestamps

### Notifications
- **Activity feed** — likes, follows, comments, and event invites with type icons

### Friends
- **Friend requests** — accept/decline actions
- **Friends list** — online status indicators and quick message links

### Groups
- **Community discovery** — group cards with member counts and categories

### Events
- **Event cards** — date, location, RSVP/Interested actions, attendee counts

### Saved
- **Bookmarks** — saved posts and articles list

### Marketplace
- **Buy & sell grid** — product cards with price and location

### Profile
- **Dynamic profiles** — `/profile/[username]` with cover photo, avatar, bio, stats
- **Post grid** — 3-column photo grid with like counts on hover
- **Follow / Message** actions on other users’ profiles
- **Edit Profile** link on your own profile

### Layout & Navigation
- **Top navigation bar** — logo, search, Home, Explore, Reels, Messages, Notifications, profile avatar
- **Left sidebar** — Feed, Friends, Groups, Events, Saved, Marketplace, Create Post, Sign in/Sign up
- **Right sidebar** — People You May Know, Trending hashtags
- **Bottom navigation (mobile)** — Home, Explore, Create (+), Reels, Profile
- **Active route highlighting** — current page indicated in all nav areas

---

## What Users Can Do

| Action | Status |
|--------|--------|
| Browse home feed with stories and posts | ✅ Available |
| Navigate between all 13+ pages | ✅ Available |
| Open post composer modal | ✅ Available |
| View user profiles (`/profile/you`, `/profile/sarahc`, etc.) | ✅ Available |
| Browse explore grid, reels, messages, notifications | ✅ Available |
| View friend requests, groups, events, saved items, marketplace | ✅ Available |
| Access login and signup screens | ✅ Available |
| Sign in / create account (real auth) | 🔜 Backend pending |
| Create posts, like, comment, share (persisted) | 🔜 Backend pending |
| Real-time messaging | 🔜 Backend pending |
| Upload photos and videos | 🔜 Backend pending |

---

## Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | [Next.js 15](https://nextjs.org/) (App Router) |
| **UI Library** | [React 19](https://react.dev/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **Linting** | ESLint 9 + `eslint-config-next` |
| **Build Tool** | Next.js built-in (Webpack) |
| **Package Manager** | npm |

### Key Libraries & APIs Used

- **Next.js App Router** — file-based routing, layouts, route groups `(main)`
- **React Context** — global post composer modal state
- **Next.js Link** — client-side navigation between pages
- **CSS Custom Properties** — theme tokens via Tailwind `@theme`
- **Dynamic Routes** — `[username]` profile pages

---

## Project Structure

```
Bondly Connect front end/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout & metadata
│   │   ├── globals.css             # Theme, animations, base styles
│   │   ├── (main)/                 # Main app (shared nav shell)
│   │   │   ├── layout.tsx          # MainLayout wrapper
│   │   │   ├── page.tsx            # Home feed
│   │   │   ├── explore/
│   │   │   ├── reels/
│   │   │   ├── messages/
│   │   │   ├── notifications/
│   │   │   ├── friends/
│   │   │   ├── groups/
│   │   │   ├── events/
│   │   │   ├── saved/
│   │   │   ├── marketplace/
│   │   │   └── profile/[username]/
│   │   ├── login/
│   │   └── signup/
│   ├── components/
│   │   ├── auth/                   # AuthShell
│   │   ├── home/                   # Feed
│   │   ├── layout/                 # TopNav, LeftSidebar, RightSidebar, BottomNav, MainLayout
│   │   ├── posts/                  # PostCard, PostComposerModal
│   │   └── ui/                     # PageHeader
│   ├── context/
│   │   └── PostComposerContext.tsx # Modal open/close state
│   └── lib/
│       ├── navigation.ts           # Routes & nav config
│       └── mock-data.ts            # Sample users, posts, chats, etc.
├── public/
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
└── eslint.config.mjs
```

---

## Getting Started

### Prerequisites

- **Node.js** 18.18 or later (20+ recommended)
- **npm** 9+

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd "Bondly Connect front end"

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create optimized production build |
| `npm start` | Run production server (after build) |
| `npm run lint` | Run ESLint across the project |

---

## Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Stories, post composer, feed posts |
| `/login` | Sign In | Email/password + social login UI |
| `/signup` | Sign Up | Account registration form |
| `/explore` | Explore | Photo discovery grid |
| `/reels` | Reels | Short-form video grid |
| `/messages` | Messages | Chat conversation list |
| `/notifications` | Notifications | Likes, follows, comments, events |
| `/friends` | Friends | Friend requests & connections |
| `/groups` | Groups | Community groups |
| `/events` | Events | Local and online events |
| `/saved` | Saved | Bookmarked content |
| `/marketplace` | Marketplace | Buy & sell listings |
| `/profile/[username]` | Profile | User profile with post grid |

**Example profile URLs:** `/profile/you` · `/profile/sarahc` · `/profile/mikej`

---

## Architecture Highlights

### Route Groups
The `(main)` route group wraps all authenticated-style pages with a shared layout — top nav, left/right sidebars, and mobile bottom nav — without affecting the URL.

### Centralized Navigation
All routes and nav items are defined in `src/lib/navigation.ts`, making it easy to add new pages and keep navigation in sync.

### Post Composer Context
`PostComposerProvider` wraps the main layout so the create-post modal can be opened from:
- “What’s on your mind?” on the feed
- “Create Post” in the left sidebar
- The **+** button in mobile bottom nav

### Mock Data Layer
`src/lib/mock-data.ts` provides sample users, posts, conversations, notifications, groups, events, and marketplace items — ready to be replaced by API calls.

---

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| **Primary** | Rose/Coral (`bond-500`) | Buttons, accents, active states |
| **Secondary** | Indigo | Gradients, highlights |
| **Background** | Slate 950 | App background |
| **Surface** | White/3% opacity | Cards, panels |
| **Border** | White/10% opacity | Dividers, inputs |

- **Dark theme** throughout
- **Glassmorphism** on header (backdrop blur)
- **Gradient avatars** and story rings
- **Responsive grid** — 3-column layout on desktop, single column + bottom nav on mobile

---

## Roadmap

### Phase 2 — Backend & Auth
- [ ] REST/GraphQL API (Node.js / Next.js API routes)
- [ ] PostgreSQL database with Prisma
- [ ] JWT authentication (real login/signup)
- [ ] User sessions & protected routes

### Phase 3 — Core Social Features
- [ ] Create, edit, delete posts
- [ ] Image & video uploads (S3 / Cloudinary)
- [ ] Like, comment, share (persisted)
- [ ] Stories with 24-hour expiry
- [ ] Follow / friend system

### Phase 4 — Real-Time & Advanced
- [ ] WebSocket messaging
- [ ] Push notifications
- [ ] Reels video playback
- [ ] Search with filters
- [ ] Groups & events (full CRUD)

### Phase 5 — Scale
- [ ] Mobile app (React Native / PWA)
- [ ] Content moderation
- [ ] Analytics dashboard for creators

---

## Troubleshooting

### Blank page or server errors

1. Stop any running dev server with **Ctrl+C**
2. Make sure you are inside the `Bondly Connect front end` folder
3. Run `npm install` then `npm run dev`
4. Open **http://localhost:3000** and hard-refresh (**Ctrl+Shift+R**)

### Port already in use

If port 3000 is taken, Next.js will use the next available port (e.g. 3001). Check the terminal output for the correct URL.

### Module not found errors

Delete `node_modules` and reinstall:

```bash
rm -rf node_modules
npm install
```

---

## Author

Built as part of the **Bondly Connect** social media project.

---

## License

This project is private. All rights reserved.
