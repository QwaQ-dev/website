# Egor Sheiko - Portfolio

Personal portfolio built with React 18, TypeScript and Vite. The codebase is organized by responsibility: application composition, reusable UI, feature modules, shared hooks, domain utilities and content data.

## Architecture

```text
src/
├── app/
│   └── App.tsx                 # Route selection, locale, document metadata, app shell
├── components/
│   ├── index.tsx               # Shared UI primitives and component exports
│   └── Architecture.tsx        # Reusable architecture case-study renderer
├── data/
│   └── content.ts              # Portfolio copy, navigation, project metadata
├── features/
│   ├── portfolio/
│   │   ├── home.tsx            # Home, About, 404
│   │   ├── pages.tsx           # Projects directory and Contact
│   │   └── career.tsx          # Experience and Skills
│   └── projects/
│       ├── vdi.tsx             # VDI case study and quorum simulation
│       ├── cape.tsx            # CapeBridge case study and federation simulation
│       ├── tipjar.tsx          # TipJar case study and payment simulation
│       ├── capsule.tsx         # Capsule case study and token lifecycle simulation
│       ├── utm.tsx             # UTM case study and mission simulation
│       ├── audata.tsx          # Audata contribution flow
│       └── demo.tsx            # Generic demo for projects without a dedicated module
├── hooks/
│   └── useTimerSequence.ts     # Cancellable timer orchestration with unmount cleanup
├── lib/
│   └── format.ts               # Stable event timestamps and exact decimal token parsing
├── main.tsx                    # Vite entry point
└── style.css                   # Global design tokens and page/component styling
```

## Reusable component system

- `PageHeader` - consistent terminal-style page heading and metadata region.
- `Tabs` - accessible tablist with arrow-key, Home and End navigation.
- `Terminal` - shared terminal/log surface with safe text rendering and optional live announcements.
- `StatusPill` - consistent semantic status indicator.
- `TagList` - reusable tag rendering.
- `Architecture` - structured architecture documentation: system summary, ordered component layers and design decisions.

Project-specific architecture content remains inside each project feature; the renderer and visual contract are shared. This avoids a generic diagram that hides important differences between systems.

## Shared behavior and domain utilities

- `useTimerSequence` owns scheduled simulation steps, cancels pending work on reset and clears timers on unmount.
- `eventTimestamp` keeps event-log timestamps consistent.
- `decimalToUnits` converts decimal token input to integer base units with `BigInt`, without floating-point rounding.

## Design principles

1. Feature modules own project-specific state and user flows.
2. Shared UI components own presentation and accessibility behavior, not project business rules.
3. Hooks own reusable stateful behavior such as timer orchestration.
4. `lib` contains pure functions with no React dependency.
5. `data` contains content/configuration and does not import UI modules.
6. Demos are explicitly simulations; they do not claim to submit real transactions or proofs.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Notes

- The site uses hash-based navigation to keep the static deployment simple.
- Replaceable visual assets live in `public/images/`.
- Design references are preserved in `mockups/`.
