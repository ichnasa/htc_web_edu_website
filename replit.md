# WebDevLearn

A Notion-inspired interactive educational platform for learning HTML, CSS, and JavaScript.

## Features

- **24 bilingual lessons** (8 HTML, 8 CSS, 8 JavaScript) with full English/Indonesian support
- **Live CodeMirror editors** with real-time iframe previews per lesson
- **Quiz blocks** — clicking a quiz answer marks the lesson complete, stored in PostgreSQL
- **Sidebar navigation** with collapsible categories, progress tracking, and EN/ID language toggle
- **Anonymous progress tracking** via `userId` stored in `localStorage`; saved to `user_progress` PostgreSQL table

## Architecture

### Frontend (`client/src/`)
- **Framework:** React + Vite + TypeScript
- **Routing:** `wouter`
- **Data fetching:** `@tanstack/react-query`
- **UI:** Tailwind CSS + shadcn/ui + framer-motion
- **Code editor:** `@uiw/react-codemirror` + language extensions

### Key Files
| File | Purpose |
|------|---------|
| `client/src/data/lessons.ts` | All 24 lesson definitions with bilingual `BiText` content |
| `client/src/lib/i18n.ts` | `I18nProvider`, `useI18n()`, `t(BiText, lang)` helper, `UI` constants |
| `client/src/components/Sidebar.tsx` | Collapsible sidebar with progress bar and EN/ID toggle |
| `client/src/components/Blocks.tsx` | TextRenderer, HeadingRenderer, CalloutRenderer, QuizRenderer |
| `client/src/components/LiveEditor.tsx` | CodeMirror editor + iframe preview (HTML/CSS/JS) |
| `client/src/pages/Home.tsx` | Landing page with hero and category cards |
| `client/src/pages/LessonPage.tsx` | Renders lesson blocks, quiz, prev/next navigation |
| `client/src/hooks/use-progress.ts` | `useProgress()` and `useMarkComplete()` hooks |

### Backend (`server/`)
| File | Purpose |
|------|---------|
| `server/routes.ts` | `GET /api/progress/:userId`, `POST /api/progress` |
| `server/storage.ts` | PostgreSQL CRUD via Drizzle ORM |

### Database (`shared/schema.ts`)
```
user_progress(id, userId, topicId, completedAt)
```

## Bilingual System

All user-facing strings use the `BiText = { en: string; id: string }` type.  
**Always call `t(biText, lang)` before rendering** — never render a BiText object directly.

## Running

The `Start application` workflow runs `npm run dev` (Express + Vite on port 5000).
