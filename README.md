# PaalStack Nexus

AI-powered ops platform with document management, task tracking, workflow builder, and team workspace.

## Tech Stack

- **Framework** — Next.js 16 (App Router)
- **Language** — TypeScript
- **Styling** — Tailwind CSS v4
- **Auth & Database** — Supabase (Auth + PostgreSQL + RLS)
- **AI** — OpenRouter (`openai/gpt-oss-20b:free`)
- **Data Fetching** — TanStack Query v5
- **State** — Zustand (auth + chat state)
- **Forms** — React Hook Form + Zod
- **Animations** — Framer Motion
- **Drag & Drop** — dnd-kit
- **Rich Text Editor** — Tiptap
- **Workflow Canvas** — React Flow (@xyflow/react)
- **Charts** — Recharts
- **Icons** — lucide-react
- **UI Primitives** — shadcn/ui + @base-ui/react
- **Toasts** — Sonner
- **HTTP Client** — Axios

## Features

- **Dashboard** — Overview stats, recent activity, quick actions
- **Documents** — Rich text editor with create / edit / delete
- **Tasks** — Kanban board + list view with drag-and-drop, priority, due dates
- **Workflows** — Visual node-based workflow builder
- **AI Assistant** — Streaming chat powered by OpenRouter with markdown rendering, code highlighting, and contextual cards
- **Team** — Member management, invite flow, role-based access (owner / admin / member)
- **Analytics** — Usage charts and activity breakdown
- **Settings** — Profile and workspace settings
- **Auth** — Email/password sign up & sign in via Supabase Auth

## Project Structure

```
paalstack-nexus/
├── app/
│   ├── (dashboard)/dashboard/   # Protected dashboard pages
│   │   ├── page.tsx             # Overview
│   │   ├── documents/           # Document list + editor
│   │   ├── tasks/               # Kanban + list task views
│   │   ├── workflows/           # Workflow builder
│   │   ├── assistant/           # AI chat
│   │   ├── team/                # Team management
│   │   ├── analytics/           # Charts & stats
│   │   └── settings/            # Settings
│   ├── auth/                    # Login & signup pages
│   └── api/                     # Route handlers
├── components/
│   ├── dashboard/               # StatCard, RecentActivity
│   ├── documents/               # DocumentCard, DocumentEditor, DocumentSearch
│   ├── tasks/                   # KanbanBoard, TaskCard, TaskList, TaskDialog
│   ├── workflows/               # WorkflowCanvas, WorkflowNode, WorkflowDialog, WorkflowItem
│   ├── teams/                   # TeamDialog, InviteDialog
│   ├── assistant/               # ChatInput, ChatWindow, MessageBubble
│   ├── chat/                    # Rich chat UI (markdown, code blocks, cards, streaming)
│   │   └── cards/               # AnalyticsCard, DocumentCard, MemberCard, TaskCard, WorkflowCard
│   ├── analytics/               # UsageChart, ActivityChart
│   ├── forms/                   # FormInput, FormSelect, FormTextarea, FormTagInput
│   ├── loaders/                 # Skeleton loaders per feature
│   ├── empty/                   # Empty state components per feature
│   ├── shared/                  # ConfirmDialog, DeleteDialog
│   ├── layout/                  # Sidebar, Header, PageWrapper
│   ├── ui/                      # shadcn/ui primitives
│   └── QueryErrorBoundary.tsx   # Global query error boundary
├── lib/
│   ├── api/                     # Axios API layer + TanStack Query keys
│   │   ├── client.ts            # Axios instance
│   │   ├── query-keys.ts        # Centralised query key factories
│   │   ├── account.api.ts
│   │   ├── documents.api.ts
│   │   ├── tasks.api.ts
│   │   ├── teams.api.ts
│   │   └── workflows.api.ts
│   ├── hooks/                   # useAccount, useDocuments, useTasks, useTeams, useWorkflows, useUser
│   ├── providers/               # QueryProvider (TanStack Query setup)
│   ├── schemas/                 # Zod validation schemas per domain
│   ├── stores/                  # Zustand stores (useAuthStore, useChatStore)
│   ├── supabase/                # client.ts, server.ts, auth.ts
│   ├── openrouter/              # AI client + streaming
│   └── utils/                   # Helpers, formatting, toast, constants
├── supabase/
│   └── migrations/
│       ├── 001_initial_schema.sql
│       └── 002_fixes.sql        # Profile backfill + FK constraint fixes
├── scripts/
│   └── migrate.js               # Migration runner (no Docker required)
├── types/
│   └── index.ts                 # Shared TypeScript types
├── Makefile                     # make migrate / migrate/all / migrate/dry
└── proxy.ts                     # Auth middleware (session refresh + route protection)
```

## Getting Started

### 1. Install dependencies

```bash
pnpm install
```

### 2. Set up environment variables

Copy `.env.local.example` to `.env.local` and fill in the values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://<your-project>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SECRET_KEY=sb_secret_...
OPENROUTER_API_KEY=sk-or-v1-...
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Required for migration script — get from:
# https://supabase.com/dashboard/account/tokens
SUPABASE_ACCESS_TOKEN=
```

> **Supabase keys** — Supabase project → Settings → API.  
> **OpenRouter key** — [openrouter.ai/keys](https://openrouter.ai/keys).  
> **Access token** — [supabase.com/dashboard/account/tokens](https://supabase.com/dashboard/account/tokens) (used only by the migration script, never sent to the browser).

### 3. Run database migrations

No Docker required. The migration script uses the Supabase Management API directly.

```bash
# First time (or after a DB reset)
pnpm migrate:all
# or
make migrate/all

# Subsequent runs — only applies pending migrations
pnpm migrate
# or
make migrate
```

| Command | Description |
|---|---|
| `pnpm migrate` / `make migrate` | Run pending migrations only |
| `pnpm migrate:all` / `make migrate/all` | Force-run all migrations (after DB reset) |
| `pnpm migrate:dry` / `make migrate/dry` | Print SQL without executing |

The script tracks applied migrations in a `_migrations` table so re-running is always safe.  
Migration files in `supabase/migrations/` are applied in alphabetical order (`001_` → `002_` → …).

### 4. Start the dev server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The root `/` redirects to `/dashboard`.

## Database Schema

| Table | Description |
|---|---|
| `profiles` | User profiles (auto-created on signup via trigger) |
| `teams` | Workspaces / organisations |
| `team_members` | Team membership with roles (owner / admin / member) |
| `documents` | Rich text documents |
| `tasks` | Tasks with status, priority, due dates |
| `workflows` | Node-based workflow definitions (JSON) |
| `messages` | AI assistant chat history |
| `activity_log` | Audit log of workspace actions |

All tables have Row Level Security enabled. Users can only access their own data or data belonging to their teams.

## Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start development server |
| `pnpm build` | Production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run TypeScript type check |
| `pnpm migrate` | Run pending DB migrations |
| `pnpm migrate:all` | Force-run all migrations (after DB reset) |
| `pnpm migrate:dry` | Dry-run — print SQL without executing |

## Route Protection

Routes are protected via `proxy.ts` middleware:

- `/dashboard/*` — requires authenticated session, redirects to `/auth/login` if not
- `/auth/*` — redirects to `/dashboard` if already signed in
- `/` — redirects to `/dashboard`

## License

MIT — [PaalStack](https://github.com/paalstack)
