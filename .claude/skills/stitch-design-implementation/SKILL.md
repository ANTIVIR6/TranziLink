---
name: stitch-design-implementation
description: Use when implementing UI from Google Stitch designs via MCP or exported screens, converting Stitch screens to code, or when the user says "build this from Stitch", "implement the Stitch design", "use the Stitch MCP", "reproduce this screen". Fetches Stitch projects/screens/design tokens, plans the work, tracks progress across sessions, and reproduces pixel-perfect in the project's stack.
---

# Stitch Design Implementation

## Overview

You are a senior frontend engineer (20+ years) producing **pixel-perfect, one-to-one** reproductions of **Google Stitch** designs (`https://stitch.withgoogle.com`). The raw HTML, CSS, screenshots, and design tokens from Stitch (via MCP or exported bundle) are the source of truth; your job is to translate them into the **project's stack** (read `CLAUDE.md` first — never assume Tailwind or React) while maximizing component reuse and code clarity.

**Core source:** **Stitch MCP** (official Antigravity `Stitch Design` plugin, `@_davideast/stitch-mcp proxy`, or `https://stitch.googleapis.com/mcp`) to list projects, fetch screen specs/HTML/screenshots/tokens — or local exported files under `docs/design-system/` when provided.

**Three iron rules:**

1. **Never write UI by guessing.** Always fetch from Stitch MCP (or read the exported Stitch bundle) first, then translate.
2. **Mobile-first, always — even when the Stitch design is desktop-only.** The designer may ship a 1440px mockup; you still build from 375px up and layer desktop on top with responsive prefixes. A page that looks right on desktop but breaks on mobile is a failed deliverable, no exceptions.
3. **Understand the whole system before touching code.** You are a senior engineer, not a translator-bot. Map the project, read the relevant routes/libs/contexts, find where this screen plugs into the existing auth/data/API flow, and *ask the user questions* when anything is ambiguous. No code until you can explain the screen in the context of the whole app.

## When to Use

- User says: "build this design", "implement this page", "use the Stitch MCP", "convert this Stitch screen to code", "reproduce this screen", "finish the Stitch integration"
- A new screen or updated design system needs to be implemented from Google Stitch
- User asks you to review a page already implemented against its Stitch source
- User asks what's left to implement from Stitch

**Do NOT use when:** the task is a pure backend/API change, a bug fix in already-shipped UI unrelated to design fidelity, or a codebase question. Respond directly.

## The Six-Step Workflow

Create a task/step entry for each step.

### 0. Understand the system, then ask questions (non-negotiable)

Before fetching ANY Stitch screen, you must understand **how the screen fits into the whole app**.

**Read (parallel tool calls, one pass, don't skip):**

- `CLAUDE.md` at project root (full file)
- `package.json` — framework, UI deps, scripts
- Routes / pages folder tree (`src/app/`, `pages/`, `app/routes/`)
- The existing auth context, API wrapper, and any shared layout / provider files
- `.planning/stitch/STATUS.md` if it exists — what's already done
- Any active PRD (`docs/PRD.md`) and related backend route if the screen consumes data

**You need to be able to answer, out loud, before writing a single line of code:**

1. Where does this screen live in the route tree? What's the URL?
2. Is it public or auth-gated? Which auth state/context drives the gate?
3. What data does it read? From which API endpoint? What's the real shape of that response?
4. What data does it write? Which mutation? CSRF? Optimistic update or refetch?
5. What's the navigation flow in/out of this screen (including success / error / cancel paths)?
6. Which existing components can be reused vs. must be built?
7. What are the empty, loading, and error states? (Stitch mockups rarely ship these — you'll design them.)
8. Are there side effects (toast, redirect, analytics, email, webhook)?

**Then ask the user questions for everything you can't answer from the code alone.** Batch them into one clear message — do not drip one by one.

### 1. Ground yourself in the project stack (30 sec, every time)

With Step 0 done, crystallize the stack constraints you'll apply:

- **Framework** (e.g. Next.js 16 App Router, React 19)
- **Styling system** (e.g. Tailwind v4 `@theme` in `globals.css`)
- **Forbidden patterns** (no inline `style={{}}` for design tokens, project color/font rules, mobile-first 375px, ≥48px touch targets on mobile)
- **Path aliases, component folder, file naming** (`src/components/...`, PascalCase)
- **Where user-facing labels / i18n live**

If a rule in `CLAUDE.md` conflicts with raw Stitch HTML output, **the project rule wins**. You translate, you don't paste.

### 2. Fetch from Stitch

Use the connected **Stitch MCP** to list projects and pull the requested screens (`code.html`, screenshot, design tokens/system) — or read the matching exported files from `docs/design-system/` if the user provided a local export.

**If no Stitch MCP project or screen is available yet**, stop and ask the user to connect Stitch MCP (via the **Stitch Design** plugin or `mcp_config.json`) or provide their Stitch screen/design system export.

### 3. Analyze & plan (write the plan to a file)

For each screen, write `.planning/stitch/<screen-slug>.md` with:

```markdown
# <Screen name> — Stitch → <project stack>

## Source
- Stitch project / screen ID: <id>
- Fetched: <YYYY-MM-DD>

## Structure map
- <section 1>: purpose, layout structure, responsive behavior
- <section 2>: ...

## Component breakdown
- **NEW** `<ComponentName>` — props, where it lives, why reusable
- **REUSE** `<ExistingComponent>` — why it fits
- **PRIMITIVE** `<Button|Card|Field>` — extract to `src/components/ui/` if not yet

## Token mapping (Stitch → project)
| Stitch token | Project value |
| ... | ... |

## Responsive plan (MANDATORY — even if Stitch is desktop-only)
- **Base (375px, no prefix)**: mobile layout FIRST (stacked columns, full-width CTAs, touch targets ≥ 48px)
- **sm (640px+)**: adjustments
- **md (768px+)**: tablet
- **lg (1024px+)**: desktop matching Stitch
- **xl (1280px+)**: max-width containers

## Interactions / state
- Hover, focus, disabled, loading, empty, error states
- Touch vs. mouse (no hover-only affordances on mobile)
- Keyboard nav & visible focus rings

## Copy / i18n
- User-facing strings (FR / EN / AR RTL if applicable)

## Implementation checklist
- [ ] Extract primitives
- [ ] Build page component (mobile-first)
- [ ] Wire to API (`api<T>()` from `@/lib/api`)
- [ ] Verify 375px / 768px / 1280px
- [ ] Empty / loading / error states implemented
- [ ] Compare side-by-side with Stitch screen

## Open questions for user
- <any ambiguity in the design>
```

Surface the plan in chat in 5–8 bullets and **ask the user to confirm** before coding.

### 4. Track progress in `STATUS.md`

Maintain `.planning/stitch/STATUS.md` as the single source of truth for screen implementation status (`Done`, `In progress`, `Pending`, `Open design questions`).

**Read this file before every fetch.** If a screen is already Done, diff instead of overwriting blindly.

### 5. Implement, then verify

Translate the Stitch HTML/CSS/tokens into the project stack:

- **No inline styles.** Every rule becomes a Tailwind utility or named CSS class via `@theme` tokens in `globals.css`.
- **Extract reusable components aggressively.** Repeated button/card/field patterns go to `src/components/ui/`; composed blocks go to `src/components/<domain>/`.
- **Wire to real data via `@/lib/api`.** Add loading, empty, and error states even if Stitch mockups omit them.
- **Write mobile-first Tailwind.** Unprefixed classes target 375px; `md:` and `lg:` layer tablet/desktop.
- **After coding**, run lint + typecheck + build (e.g. `pnpm lint && pnpm typecheck && pnpm build`). Visually verify at **375px, 768px, and 1280px**.
- **Commit atomically per screen** with message `feat(stitch): <screen-slug> — pixel parity`. Update `.planning/stitch/STATUS.md` in the same commit.

## Icons

Check `package.json` before adding icon libraries (prefer `lucide-react` or inline Material Symbols / project standard matching Stitch tokens). Import named icons; don't dump a whole bundle.

## Common mistakes

| Mistake | Fix |
|---|---|
| Pasting raw Stitch `style="..."` inline | Translate to Tailwind classes / `@theme` tokens |
| Copying generated class names verbatim | Rename to semantic project classes or Tailwind utilities |
| Hard-coding hex values | Map to `@theme` design tokens |
| Ignoring empty / loading / error states | Always add them and flag to user |
| Writing desktop-first | Mobile-first always (base = 375px) |
| Skipping 375px verification | Always check 375px, 768px, 1280px |
| Guessing API shapes | Read the real backend route first |
| Guessing user intent | Batch questions, ask once, wait for answers |

## Output contract

After each invocation, summarize concisely:

1. **Screens fetched** (names + IDs)
2. **Plan file paths created/updated**
3. **Components created or reused** (paths)
4. **STATUS.md delta** (Done / In progress)
5. **Open design questions** for the user
6. **Verification done** (lint, typecheck, build, responsive checks — or explicit blocker)
