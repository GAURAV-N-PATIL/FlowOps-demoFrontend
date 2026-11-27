# FlowOps

A frontend-only automation operations console, reconstructed from the approved Phase 8 FlowOps
design. The dashboard combines a dark ambient interface, custom SVG workflow cards, local sample
data and scoped motion into a single-page React application.

![FlowOps Automation Center dashboard](docs/screenshots/dashboard-1440.png)

> FlowOps is a design showcase. There is no backend, authentication, database or external API.
> Every number, approval and recommendation is deterministic sample data held in memory.

## Features

- **Automation Center dashboard** with an ambient gradient background, branded navigation rail,
  global search, period selector, KPI cluster and primary workflow action.
- **Period-aware metrics** for Today, 7 Days and 30 Days.
- **AI Workflow Map** built from custom SVG folder-tab cards, six workflow stages, animated
  connector paths, a priority key and a status legend. Selecting a card opens its details drawer.
- **Operational panels** for active workflows, pending approvals and AI recommendations. Approvals
  can be approved or rejected, recommendations can be marked reviewed, and each panel expands into
  a focused modal.
- **Global search** across workflow steps, approvals, recommendations and active workflows.
  Results navigate to the relevant dashboard section and can open a step directly.
- **Header popovers** for notifications, help and the demo profile, including unread counts and
  mark-as-read behaviour.
- **Create Workflow dialog** with local validation and confirmation feedback.
- **Routing** for the dashboard, feature preview destinations and a custom 404 page, with a
  route-specific document title.
- **Responsive shell** with a desktop navigation rail, mobile bottom navigation and safe-area
  handling for notched devices.
- **Accessible interactions** with labelled controls, keyboard-operable dialogs and drawers, focus
  management and reduced-motion support.

## Tech stack

| Area | Choice |
| --- | --- |
| UI | React 18, TypeScript (strict), React Router |
| Build | Vite |
| Styling | Tailwind CSS with project design tokens and layered CSS |
| Animation | GSAP with `@gsap/react` |
| Icons | Lucide React |
| Typography | Manrope variable font via Fontsource |

## Getting started

Requirements: Node.js `^20.19.0` or `>=22.12.0` and npm.

```bash
npm install
npm run dev
```

Vite prints the local development URL (normally `http://localhost:5173`). To use a specific port:

```bash
npm run dev -- --port 5180
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run typecheck` | Type-check the app and Node configuration |
| `npm run build` | Type-check, then create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Automation Center dashboard |
| `/preview/:feature` | Branded preview for navigation destinations outside the prototype scope |
| `*` | Custom "page not found" screen |

Known preview slugs are `workflows`, `tasks`, `approvals`, `ai-assistant`, `insights`, `settings`,
`sign-out`, `notifications`, `help` and `profile`. Unknown slugs fall through to the 404 page.

## Project structure

```text
src/
├── app/            App composition, router and ambient background
├── components/
│   ├── dashboard/  Intro, KPI cards, headings and status legend
│   ├── layout/     Shell, navigation, top bar, search and header actions
│   ├── overlays/   Modal, drawer, node details and toast viewport
│   ├── panels/     Active workflow, approvals and AI recommendations
│   ├── ui/         Buttons, panels, badges, popovers, tooltips and icons
│   └── workflow-map/ Cards, connectors, geometry, icons and priority key
├── contexts/       Shared in-memory demo state
├── data/           Sample workflows, metrics, approvals and navigation metadata
├── hooks/          Reduced motion, dialog behaviour and scroll edges
├── pages/          Dashboard, feature preview and 404
├── styles/         Tokens, ambient, component, workflow and panel layers
├── types/          Shared TypeScript models
└── utils/          Class names, formatting and local search
```

## Demo data and limitations

- All data is local and deterministic. Reloading the page resets approvals, notifications,
  recommendations, search and the selected period.
- Create Workflow, approval decisions, notification reads and recommendation reviews are simulated.
- The profile, sign-in, preferences and other navigation destinations are previews only.
- Nothing is sent over the network and no credentials are stored.

## Accessibility and motion

- Landmarks, headings, labels and live regions cover the dashboard and feedback toasts.
- Dialogs, drawers and popovers restore focus and support keyboard dismissal.
- Animations run through a single scoped GSAP timeline and are skipped when
  `prefers-reduced-motion: reduce` is set.
- The interface was audited with axe-core (WCAG A/AA) during final QA with no reported violations.

## Quality checks

Final QA covered:

- TypeScript strict type-checking and a production build.
- Interaction regression checks for search, period switching, dialogs, approvals, recommendations
  and popovers.
- Routing, document titles and the custom 404.
- Reduced-motion rendering.
- Horizontal overflow at 1600×900, 1440×900, 1024×768, 768×1024 and 390×844.
- Console warnings, page errors and failed requests across every route.
- A clean dashboard screenshot at 1440 px wide.

## Documentation

- [`WORKFLOW.md`](WORKFLOW.md) — reconstruction phases, validation log and working notes.
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — application composition and design decisions.

The Phase 8 reference archive (`finalbuildflowops.zip`) is an implementation guide only. It is
ignored by Git and is not part of the deliverable.
