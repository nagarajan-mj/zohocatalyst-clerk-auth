# Copilot Instructions

## Project Overview
Admin dashboard frontend for CheckInn, built on Vite + React 19 + TypeScript. Based on the `shadcn-admin` template.

## Tech Stack
- **Routing**: TanStack Router (file-based, auto-generates `src/routeTree.gen.ts` — never edit this file manually)
- **Server state**: TanStack Query (10s stale time; no retries in dev, ≤3 in prod)
- **Client state**: Zustand (`src/stores/`) for local UI state
- **UI**: ShadcnUI + TailwindCSS v4 — components live in `src/components/ui/`
- **Validation**: Zod for schemas and route search params
- **Forms**: React Hook Form + `@hookform/resolvers/zod`
- **Auth**: Clerk (frontend identity) + Zoho Catalyst (backend session via JWT exchange)

## Developer Commands
```bash
pnpm dev          # start dev server
pnpm build        # tsc -b && vite build
pnpm lint         # eslint
pnpm format       # prettier --write .
pnpm knip         # find unused exports/files
```

## Route Structure
Routes are file-based under `src/routes/`:
- `_authenticated/` — protected pages; layout is `AuthenticatedLayout` (sidebar + providers)
- `(errors)/` — error pages (401, 403, 404, 500, 503)

Define search params with Zod inside `createFileRoute` → `validateSearch`:
```ts
export const Route = createFileRoute('/_authenticated/example/')({
  validateSearch: exampleSearchSchema, // z.object(...)
  component: Example,
})
```

## Feature Module Pattern
Each feature in `src/features/<name>/` follows this structure:
```
features/<name>/
  index.tsx            # page component, uses getRouteApi() for search/navigate
  components/
    <name>-provider.tsx # React Context + useDialogState for dialog orchestration
    <name>-dialogs.tsx  # renders the correct dialog based on context state
    <name>-table.tsx    # TanStack Table
    <name>-columns.tsx
    ...
  data/
    schema.ts          # Zod schema + inferred TypeScript type
    data.ts            # static/mock data (enums, filter options)
```

## Dialog Orchestration Pattern
Use `useDialogState` + a feature-scoped context provider to manage which dialog is open. This avoids prop-drilling dialog state across table rows, action menus, and toolbar buttons.

```tsx
// In provider
const [open, setOpen] = useDialogState<'add' | 'edit' | 'delete'>(null)

// toggle: calling setOpen with the current value closes it
```

## Import Alias
`@/` maps to `src/`. Always use this for internal imports.

## ShadcnUI Customizations — Do Not Overwrite with CLI
Several components have been modified for **RTL support** and other fixes. Running `npx shadcn add <component>` will overwrite them. Manually merge changes for:

- **Modified** (general changes): `scroll-area`, `sonner`, `separator`
- **RTL-updated**: `alert-dialog`, `calendar`, `command`, `dialog`, `dropdown-menu`, `select`, `table`, `sheet`, `sidebar`, `switch`

All other ShadcnUI components can be safely updated via the CLI.

## Layout & Theming
- Sidebar state (open/closed) persisted in cookie `sidebar_state`
- Layout variant (`inset` | `sidebar` | `floating`) and collapsible mode (`icon` | `offcanvas` | `none`) persisted via `layout_collapsible` / `layout_variant` cookies — managed by `LayoutProvider`
- `SidebarInset` wrapper uses `@container/content` for container queries in page content
- Theme (light/dark/system) managed by `ThemeProvider` in `src/context/theme-provider.tsx`

## Global Error Handling
- 401 from any query → Axios interceptor shows toast "Session expired!" + redirects to `/sign-in`
- Backend auth failure in route guard → signs out Clerk + Catalyst, redirects to `/sign-in`
- Mutation errors → `handleServerError` in `src/lib/handle-server-error.ts` (generic user-facing messages)
- Unhandled route errors render `GeneralError`; 404s render `NotFoundError`
