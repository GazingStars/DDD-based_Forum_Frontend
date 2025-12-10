# DDD-based Forum Frontend

This repository contains the **frontend** for the project  
**DDD-based_Forum_API_backend**, built using **Next.js App Router**, **server actions**, **React Server Components**, and a clean feature-based structure.

The project is still **in development**, and some features — particularly **administration tools** and **moderation features** — are not implemented yet.

---

# Architecture Overview

This frontend is tightly integrated with the backend, which follows  
**Domain-Driven Design (DDD)** + **Clean Architecture**.  
The frontend consumes the REST API and uses:

- Server Components
- Server Actions
- HttpOnly cookies authentication via JWT
- Modular feature-based folder structure

---
```txt
├── app/                            # Next.js App Router pages & routes
│   ├── (auth)/                     # Auth layouts & pages
│   │   ├── login/
│   │   └── register/
│   ├── (forum)/                    # Main forum section
│   │   ├── layout.tsx              # Forum layout
│   │   ├── posts/                  # Post list and post pages
│   │   │   ├── page.tsx            # All posts
│   │   │   ├── create-post/
│   │   │   │   └── page.tsx        # Create post page
│   │   │   └── [id]/
│   │   │       └── page.tsx        # Single post page
│   │   ├── profile/                # Profile & user pages
│   │   │   ├── page.tsx
│   │   │   ├── posts/
│   │   │   │   └── page.tsx        # User's posts
│   │   │   └── [id]/
│   │   │       └── page.tsx        # Public profile by ID
│   │   ├── search/
│   │   │   └── page.tsx
│   ├── categories/                 # Categories list & category posts
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                    # Home page
│
├── components/                     # Shared UI components
│   ├── layout/                     # Layout components
│   └── ui/                         # Reusable UI primitives (buttons, inputs)
│
├── features/                       # Feature-based modules
│   ├── auth/
│   ├── avatar/
│   ├── categories/
│   ├── comments/
│   ├── likes/
│   ├── posts/
│   ├── search/
│   └── user/
│
├── lib/                            # Utilities & helpers
│   ├── api.ts
│   ├── apiRequest.ts
│   ├── config.ts
│   ├── cookies.ts
│   └── queryClient.ts
│
└── types/                          # Shared TypeScript models
├── avatar.ts
├── category.ts
├── comment.ts
├── CommentWithAuthor.ts
├── post.ts
├── PublicUser.ts
└── user.ts
```


---

# Authentication

Authentication is implemented using **JWT stored in HttpOnly cookies**.

Flow:

1. User logs in → server action calls backend → receives JWT
2. Frontend stores JWT in an HttpOnly cookie via `cookies().set()`
3. All authenticated requests automatically include the cookie
4. `apiFetch` injects `Authorization: Bearer <token>` on the server


---

# Feature Modules

Each feature lives in `features/<feature-name>` and contains:

- API functions
- Client/server components
- Server actions
- Utilities

Implemented features:

### Posts
Create, edit, view, list posts.

### Comments
Create, list, edit comments.

### Likes
Like/unlike posts and comments (server actions).

### Profiles
User profile, public profile, user posts.

### Categories
Category list, filtering posts by category.

### Search
Full-text search for posts & users.

### Authentication
Login, logout, register, get current user.

### Not yet implemented
- Moderator tools
- Admin dashboard
- User bans
- Post/category management
- User role management

---
# Tech Stack

## Frontend
- Next.js (App Router)
- React Server Components
- Server Actions
- TypeScript
- TailwindCSS
- Feature-based architecture

## Backend (Separate project)
- Spring Boot 3.5
- Spring Security (JWT)
- PostgreSQL
- JPA + Hibernate
- Flyway
- DDD + Clean Architecture

Backend repository name:  
**DDD-based_Forum_API_backend**

### Install dependencies:

npm install

### Run development server:

npm run dev