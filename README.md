# FlowOps

A modern dashboard for visualising and managing automated workflows.

FlowOps brings workflow activity, performance metrics, approvals and AI-powered recommendations
together in one interface. Built with a focus on clear data presentation, intuitive interactions and
a polished user experience.

![FlowOps Dashboard](docs/screenshots/dashboard-1440.png)

> FlowOps is a frontend-only showcase. There is no backend, authentication, database or external
> API. Every number, approval and recommendation is deterministic sample data held in memory.

## Features

- **Overview dashboard** — Key metrics, workflow activity and operational insights at a glance.
- **Workflow visualisation** — Interactive workflow map with custom SVG cards, status indicators and
  animated connections.
- **Performance metrics** — Switch between daily, weekly and monthly activity.
- **Workflow management** — Explore active workflows and view individual workflow details.
- **Approvals** — Review, approve or reject pending requests.
- **AI recommendations** — Browse recommendations and track reviewed items.
- **Global search** — Quickly find workflows, approvals and other dashboard items.
- **Notifications and help** — Convenient access to header actions and notifications.
- **Responsive layout** — Designed to work across desktop, tablet and mobile screens.

## Built with

- React 18
- TypeScript
- Vite
- Tailwind CSS
- GSAP
- React Router
- Lucide React
- Manrope

## Getting started

### Prerequisites

- Node.js `^20.19.0` or `>=22.12.0`
- npm

### Installation

```bash
git clone https://github.com/GAURAV-N-PATIL/FlowOps-demoFrontend.git
cd FlowOps-demoFrontend
npm install
npm run dev
```

Open the local URL printed by Vite to view the application.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run typecheck` | Run TypeScript checks |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |

## Project structure

```text
src/
├── app/
├── components/
│   ├── dashboard/
│   ├── layout/
│   ├── overlays/
│   ├── panels/
│   ├── ui/
│   └── workflow-map/
├── contexts/
├── data/
├── hooks/
├── pages/
├── styles/
├── types/
└── utils/
```

## Notes

FlowOps currently uses local sample data to demonstrate its interface and interactions. Changes made
during a session are held in memory and reset when the page is reloaded.

## Documentation

- [Workflow notes](WORKFLOW.md)
- [Architecture](docs/ARCHITECTURE.md)
