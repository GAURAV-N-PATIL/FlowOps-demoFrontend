# FlowOps architecture

FlowOps is a single-page React application with no server component. The architecture is built
around one dashboard route, a small shared demo-state context and layered, purpose-specific CSS.

## Composition

```text
main.tsx
└── App
    └── DemoProvider          shared in-memory demo state
        └── BrowserRouter
            ├── AppShell      rail, mobile nav, top bar, ambient background
            │   └── routes
            │       ├── /                  DashboardPage
            │       ├── /preview/:feature  PreviewPage
            │       └── *                  NotFoundPage
            └── ToastViewport           feedback live region
```

`src/app/router.tsx` keeps route definitions in one place. `AppShell` renders the persistent
chrome around an `<Outlet />`, while each page owns its `<main>` landmark. `PreviewPage` validates
the `:feature` parameter against `previewLabels`; unknown values render the same custom 404 as an
unmatched path.

## Dashboard anatomy

`DashboardPage` composes four zones:

1. **Hero** — `DashboardIntro` and the period-aware `MetricsCluster`.
2. **AI Workflow Map** — `WorkflowMap` with the status legend and priority key.
3. **Panel row** — active workflows, pending approvals and AI recommendations.
4. **Overlays** — the node details drawer, panel modals and create-workflow dialog, opened from
   the components that own the relevant trigger.

Workflow geometry is data-driven. `src/data/workflows.ts` defines six stages and their statuses;
`src/components/workflow-map/geometry.ts` maps those stages to card positions and connector
points. `ConnectorLayer` renders the SVG paths and `NodeCardArt`/`WorkflowNodeCard` render the
folder-tab cards and their icon, count and status treatments.

## State and data flow

`DemoProvider` (`src/contexts/DemoContext.tsx`) holds the only cross-zone state:

| State | Consumers |
| --- | --- |
| `period` | KPI cluster, period selector |
| `query` | Global search field and result popover |
| `approvals` | Pending approvals panel, search, toasts |
| `reviewedRecommendations` | AI recommendations panel |
| `selectedNodeId` | Workflow cards, search, node details drawer |
| `toasts` | Toast viewport and every action that gives feedback |

All seed data lives in `src/data/`. Search runs locally through `src/utils/search.ts`; there are no
fetch calls, storage writes or external services. Reloading the page restores the seed values.
Timers used for toast dismissal are cleared on provider unmount.

## Styling

`src/index.css` imports the layers in order:

1. `tokens.css` — palette, spacing, typography, radii, shadows and shared custom properties.
2. `ambient.css` — page background, light bloom, grid and ambient decoration.
3. `components.css` — shell, navigation, top bar, dialogs, popovers, forms, preview and motion.
4. `workflow.css` — workflow map, cards, connectors and status treatments.
5. `panels.css` — lower dashboard panels, progress segments and expansion content.

Tailwind utilities are available for layout composition, while the visual system stays in the
CSS layers so the reference palette and bespoke SVG card styling remain explicit. Responsive
breakpoints switch the desktop rail to the mobile bottom navigation and add safe-area padding for
fixed UI.

## Motion

`DashboardPage` owns a single GSAP timeline scoped with `useGSAP`. The timeline:

- fades and lifts the intro, metrics, workflow heading, cards and panels;
- draws connector paths using `pathLength=1` plus stroke dash values, so no path measurement is
  needed;
- fades in connector glows and the priority key.

The timeline is registered inside `gsap.matchMedia()` with `prefers-reduced-motion: no-preference`.
When reduced motion is requested, nothing is animated and all content is immediately visible.
`useGSAP` reverts the context on unmount and StrictMode replay. Dialogs, popovers and toasts use
CSS transitions so they also respect the reduced-motion media query.

## Accessibility

- The shell uses navigation, banner and main landmarks, a skip link and route-specific titles.
- Native `<dialog>` elements provide focus trapping, Escape dismissal, an inert background and
  focus restoration. A shared `useModalDialog` hook keeps them in sync with React state.
- Header popovers move focus into the panel, close on Escape or outside pointer input, return focus
  to the trigger and close on navigation.
- Icon-only controls have explicit accessible names. Badge counts are included in the names where
  the badge changes the control's meaning.
- Toast feedback is announced through a polite live region.
- Controls and cards are keyboard operable, with visible focus styles inherited from the tokens.

## Quality approach

The project has no test runner in the repository. Final QA was performed against the running Vite
app with headless Chromium and Puppeteer for interaction, routing, reduced-motion, responsive
overflow and console/network checks, plus an axe-core WCAG A/AA audit. `npm run build` runs the
strict TypeScript check before Vite builds, so type regressions block production output. Results are
recorded in [`../WORKFLOW.md`](../WORKFLOW.md).
