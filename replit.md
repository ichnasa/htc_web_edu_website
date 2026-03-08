# WebDevLearn

A professional interactive educational platform for learning HTML, CSS, and JavaScript. Notion-inspired design with bilingual (English/Indonesian) support and gamified progression.

## Features

- **100+ bilingual lessons** across HTML (14), CSS (41), and JavaScript (51) — organized into a full 11-module CSS course and 13-module JavaScript course
- **Module-based sidebar** with collapsible module groups, progress per module, and auto-expand for active lesson
- **Redesigned lesson header** — module breadcrumb, lesson X/Y indicator, category progress bar
- **New block types**: `key-concepts` (checkmark bullet summary), `challenge` (code task with Show Solution), `mistake` callout variant
- **Live CodeMirror editors** — height toggle, fullscreen, auto-run vs manual-run, font size controls, external JS console via postMessage
- **Final Project workspace** — multi-tab HTML/CSS/JS editor with live preview, auto-save to localStorage (Ctrl+S), fullscreen
- **Gacha Final Projects** — one pull per track (HTML/CSS/JS), **2 rerolls** allowed, project locks after all rerolls used
- **Achievements/Badges** — 9 badges unlocked by progress, shown on home page
- **Quiz blocks** — mark lesson complete on correct answer
- **Two themes** — Beige (warm parchment) and Dark (dark gray), persisted in localStorage
- **Language toggle** — EN / Indonesian, persisted in localStorage
- **All progress stored in localStorage** — no database needed for learning progress

## Architecture

### Frontend (`client/src/`)
- **Framework:** React + Vite + TypeScript
- **Routing:** `wouter`
- **Data fetching:** `@tanstack/react-query`
- **UI:** Tailwind CSS + shadcn/ui + framer-motion
- **Code editor:** `@uiw/react-codemirror` + language extensions + github-light theme

### Key Files
| File | Purpose |
|------|---------|
| `client/src/data/lessons.ts` | Main LESSONS array — imports + spreads all batch files + existing lessons |
| `client/src/data/css-m1.ts … css-m9-m10.ts` | New CSS lessons (Modules 1–10, ~32 lessons) |
| `client/src/data/js-m1.ts … js-m12.ts` | New JS lessons (Modules 1–12, ~42 lessons) |
| `client/src/data/projects.ts` | 15 gacha projects (5 per track) with rarity tiers |
| `client/src/lib/i18n.ts` | `I18nProvider`, `useI18n()`, `t(BiText, lang)`, `UI` constants |
| `client/src/lib/theme.ts` | `ThemeProvider`, `useTheme()`, beige/slate themes via `data-theme` |
| `client/src/components/Sidebar.tsx` | Module-grouped sidebar, progress, language + theme toggles |
| `client/src/components/Blocks.tsx` | All block renderers: Text, Heading, Callout, Quiz, KeyConcepts, Challenge |
| `client/src/components/LiveEditor.tsx` | Full-featured CodeMirror editor with fullscreen, console, run modes |
| `client/src/components/GachaProject.tsx` | Gacha pull UI, project card, drop rate table |
| `client/src/components/FinalProjectEditor.tsx` | Multi-tab HTML/CSS/JS workspace with save-to-localStorage |
| `client/src/components/Achievements.tsx` | Badge strip component |
| `client/src/hooks/use-progress.ts` | localStorage progress hooks |
| `client/src/hooks/use-achievements.ts` | Computes 9 achievement unlock states |
| `client/src/pages/Home.tsx` | Landing page with course cards + achievements strip |
| `client/src/pages/LessonPage.tsx` | Lesson header, block renderer switch, prev/next nav |

### Backend (`server/`)
Minimal Express server that serves the Vite frontend. No database for user progress (localStorage only).

## Data Patterns

### BiText
All user-facing strings: `{ en: string; id: string }`.  
**Always call `t(biText, lang)` — never render a BiText object as a React child directly.**

### Block Types
`text | heading | callout | editor | quiz | key-concepts | challenge`

### Lesson Module
```typescript
module?: { number: number; title: BiText }
```
Groups lessons into modules for sidebar display. Module number is used for grouping and sorting.

### Storage Keys (localStorage)
| Key | Value |
|-----|-------|
| `webdevlearn_progress` | JSON array of completed topicId strings |
| `webdevlearn_lang` | `'en'` or `'id'` |
| `webdevlearn_theme` | `'beige'` or `'slate'` |
| `webdevlearn_gacha_HTML` | Pulled project ID for HTML track |
| `webdevlearn_gacha_CSS` | Pulled project ID for CSS track |
| `webdevlearn_gacha_JavaScript` | Pulled project ID for JS track |
| `webdevlearn_project_work_HTML` | `{ html, css, js, savedAt }` — final project code |
| `webdevlearn_project_work_CSS` | same |
| `webdevlearn_project_work_JavaScript` | same |

## Themes

Two themes via `data-theme` attribute on `<html>`:
- `beige` — warm cream/parchment (default)
- `slate` — cool blue-grey

Switched in the sidebar footer. Applied immediately and persisted to localStorage. Inline script in `client/index.html` prevents flash of wrong theme on load.

## Running

The `Start application` workflow runs `npm run dev` (Express + Vite on port 5000).
