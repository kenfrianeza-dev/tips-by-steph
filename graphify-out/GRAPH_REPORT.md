# Graph Report - tips-by-steph  (2026-12-21)

## Corpus Check
- 371 files · ~130,003 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 3, .css 2, .ico 2)

## Summary
- 1816 nodes · 4167 edges · 196 communities (86 shown, 110 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 20 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e7e2e905`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- isUuid
- auth.ts
- booking-form.tsx
- Card
- booking-rules.ts
- cn
- html5-qrcode
- Docker Compose
- Breadcrumbs And Nav
- Design Systems from DESIGN.md
- dependencies
- TypeScript Config
- Dev Dependencies
- Component Aliases
- package.json
- availability-calendar.tsx
- qrcode.react
- pnpm Workspace
- range-scheduler.tsx
- npm Scripts
- ESLint Config
- Prisma Config
- ✍️ Commit Message Guidelines
- Next.js + Prisma + PostgreSQL Boilerplate
- Option 1: Using Docker (Recommended)
- Option 2: Local Setup (Without Docker)
- next-cache-components-adoption
- PostCSS Config
- Troubleshooting
- Database Schema Overview
- Tech Stack
- Development Workflow
- Deployment
- The Design System Page
- Bundle optimizer
- calendar/page.tsx
- password.ts
- toggle-group.tsx
- next-cache-components-optimizer
- shadcn/ui
- Reservation System — MVP Architecture & Plan
- Commands
- UI SDK
- tailwind/SKILL.md
- 5. Re-render Optimization
- AGENTS.md
- Tailwind CSS v4 Best Practices Skill
- Quick Reference
- 7. JavaScript Performance
- Quick Reference
- Customization & Theming
- RED-test robustness: verify the RED before optimizing
- What the rig must define
- Component Composition
- Styling & Customization
- Tools
- 6. Rendering Performance
- next-dev-loop
- Chat & Messaging
- React Best Practices
- 3. Server-Side Performance
- Sections
- React Best Practices
- Sections
- Registry Authoring and Addresses
- Base vs Radix
- proof-storage.ts
- dashboard-stats.tsx
- Badge
- Forms & Inputs
- 1. Eliminating Waterfalls
- 2. Bundle Size Optimization
- Test template: the instant() guard
- interface
- Icons
- Tailwind CSS v4
- 8. Advanced Patterns
- async-cheap-condition-before-await.md
- Prefer Statically Analyzable Paths
- server-hoist-static-io.md
- Next.js performance
- anim-3d-transforms.md
- anim-gpu-accelerated.md
- anim-gradient-interpolation.md
- anim-starting-style.md
- build-content-detection.md
- build-css-import.md
- build-node-version.md
- build-vite-plugin.md
- bundle-avoid-preprocessors.md
- bundle-remove-unused-plugins.md
- bundle-split-critical-css.md
- comp-reference-directive.md
- gen-css-first-config.md
- gen-css-variable-syntax.md
- gen-oklch-colors.md
- gen-utility-directive.md
- resp-container-queries.md
- resp-hover-capability.md
- resp-logical-properties.md
- resp-mobile-first.md
- theme-color-scheme.md
- theme-dark-mode-class.md
- theme-inline-static.md
- theme-prefix-variables.md
- theme-semantic-tokens.md
- util-explicit-colors.md
- util-gradient-via-none.md
- util-important-modifier.md
- util-opacity-modifier.md
- util-variant-stacking.md
- advanced-effect-event-deps.md
- advanced-event-handler-refs.md
- advanced-init-once.md
- advanced-use-latest.md
- async-api-routes.md
- async-dependencies.md
- async-parallel.md
- async-suspense-boundaries.md
- bundle-barrel-imports.md
- bundle-conditional.md
- bundle-defer-third-party.md
- bundle-dynamic-imports.md
- bundle-preload.md
- client-event-listeners.md
- client-localstorage-schema.md
- client-passive-event-listeners.md
- client-swr-dedup.md
- js-batch-dom-css.md
- js-cache-function-results.md
- js-cache-property-access.md
- js-cache-storage.md
- js-combine-iterations.md
- js-early-exit.md
- js-flatmap-filter.md
- js-hoist-regexp.md
- js-index-maps.md
- js-length-check-first.md
- js-min-max-loop.md
- js-request-idle-callback.md
- js-set-map-lookups.md
- js-tosorted-immutable.md
- rendering-activity.md
- rendering-animate-svg-wrapper.md
- rendering-conditional-render.md
- rendering-content-visibility.md
- rendering-hoist-jsx.md
- rendering-hydration-no-flicker.md
- rendering-hydration-suppress-warning.md
- rendering-resource-hints.md
- rendering-script-defer-async.md
- rendering-svg-precision.md
- rendering-usetransition-loading.md
- rerender-defer-reads.md
- rerender-dependencies.md
- rerender-derived-state.md
- rerender-derived-state-no-effect.md
- rerender-functional-setstate.md
- rerender-lazy-state-init.md
- rerender-memo.md
- rerender-memo-with-default-value.md
- rerender-move-effect-to-event.md
- rerender-no-inline-components.md
- rerender-simple-expression-in-memo.md
- rerender-split-combined-hooks.md
- rerender-transitions.md
- rerender-use-deferred-value.md
- rerender-use-ref-transient-values.md
- server-after-nonblocking.md
- server-auth-actions.md
- server-cache-lru.md
- server-dedup-props.md
- server-parallel-fetching.md
- server-parallel-nested-fetching.md
- server-serialization.md
- rules/_template.md
- verifySession
- users-client.tsx
- signup/action.ts
- app/layout.tsx
- proxy.ts
- (public)/_types/index.ts
- Frontend Design
- vite-tsconfig-paths
- clsx
- jose
- scan-desk.tsx
- qrcode
- react-dom@19.2.3
- cn

## God Nodes (most connected - your core abstractions)
1. `cn()` - 173 edges
2. `Button` - 73 edges
3. `react` - 62 edges
4. `lucide-react` - 56 edges
5. `next` - 45 edges
6. `Card` - 39 edges
7. `RangeScheduler()` - 37 edges
8. `BookingForm()` - 37 edges
9. `CardContent` - 36 edges
10. `CardHeader` - 36 edges

## Surprising Connections (you probably didn't know these)
- `Type scale` --references--> `cn()`  [INFERRED]
  .agents/skills/shadcn/design-system.md → app/utils/index.ts
- `Use cn() for conditional classes` --references--> `cn()`  [INFERRED]
  .agents/skills/shadcn/rules/styling.md → app/utils/index.ts
- `Styling & Tailwind → [styling.md](./rules/styling.md)` --references--> `cn()`  [INFERRED]
  .agents/skills/shadcn/SKILL.md → app/utils/index.ts
- `Step 5: Map Component Recipes to Variants` --references--> `Select()`  [INFERRED]
  .agents/skills/shadcn/design-system.md → app/_components/ui/select.tsx
- `onFile()` --calls--> `isProofTooLarge()`  [EXTRACTED]
  app/(public)/book/[slotId]/booking-form.tsx → lib/booking-rules.ts

## Import Cycles
- None detected.

## Communities (196 total, 110 thin omitted)

### Community 0 - "isUuid"
Cohesion: 0.15
Nodes (22): dynamic, GET(), dynamic, POST(), dynamic, GET(), DELETE(), dynamic (+14 more)

### Community 1 - "auth.ts"
Cohesion: 0.16
Nodes (19): login(), logout(), useLoginActions(), createSession(), decryptRefresh(), deleteChunkedCookie(), deleteSession(), encodedKey (+11 more)

### Community 2 - "booking-form.tsx"
Cohesion: 0.14
Nodes (25): Field(), FieldContent(), FieldDescription(), FieldError(), FieldGroup(), FieldLabel(), FieldLegend(), FieldSeparator() (+17 more)

### Community 3 - "Card"
Cohesion: 0.23
Nodes (16): ShopShell(), Card, CardContent, CardHeader, LoyaltyLoading(), dynamic, LoyaltyPage(), LoginCard() (+8 more)

### Community 4 - "booking-rules.ts"
Cohesion: 0.15
Nodes (28): dynamic, POST(), dayAvailability(), slotState(), ATTEMPT_WINDOW_MS, attemptWindowStart(), BOOKING_LIMIT, canBookSlot() (+20 more)

### Community 5 - "cn"
Cohesion: 0.06
Nodes (84): LoyaltyTools(), AdminLoyaltyPage(), dynamic, ProofPreview(), SettingsCard(), SettingsCardProps, Setting, CreateRoleDialog() (+76 more)

### Community 6 - "html5-qrcode"
Cohesion: 0.67
Nodes (3): start(), html5-qrcode@^2.3.9, html5-qrcode

### Community 7 - "Docker Compose"
Cohesion: 0.06
Nodes (33): build, command, container_name, depends_on, environment, ports, volumes, condition (+25 more)

### Community 8 - "Breadcrumbs And Nav"
Cohesion: 0.11
Nodes (27): DynamicBreadcrumbs(), Breadcrumb(), BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator() (+19 more)

### Community 9 - "Design Systems from DESIGN.md"
Cohesion: 0.10
Nodes (21): Contents, Coverage check, Dark mode, Design Systems from DESIGN.md, Elevation, Focus, Fonts, Inputs to Confirm (+13 more)

### Community 10 - "dependencies"
Cohesion: 0.06
Nodes (32): dependencies, @date-fns/tz@^1.5.0, lucide-react@^0.562.0, next@16.1.1, @prisma/client@^7.2.0, radix-ui@^1.4.3, @radix-ui/react-avatar@^1.1.11, @radix-ui/react-collapsible@^1.1.12 (+24 more)

### Community 11 - "TypeScript Config"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+14 more)

### Community 12 - "Dev Dependencies"
Cohesion: 0.08
Nodes (24): devDependencies, jsdom@^29.1.1, tailwindcss@^4, @tailwindcss/postcss@^4, ts-node@^10.9.2, tsx@^4.21.0, @types/node@^20, @types/pg@^8.16.0 (+16 more)

### Community 13 - "Component Aliases"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, ui, utils, iconLibrary, registries, rsc (+9 more)

### Community 14 - "package.json"
Cohesion: 0.09
Nodes (22): date-fns@^4.4.0, pg@^8.16.3, @prisma/adapter-pg@^7.2.0, @radix-ui/react-dropdown-menu@^2.1.16, @radix-ui/react-scroll-area@^1.2.10, @radix-ui/react-tooltip@^1.2.8, tw-animate-css@^1.4.0, zustand@^5.0.13 (+14 more)

### Community 15 - "availability-calendar.tsx"
Cohesion: 0.16
Nodes (29): dynamic, ReservationsPage(), statusVariant(), Calendar(), CalendarDayButton(), Empty(), EmptyContent(), EmptyDescription() (+21 more)

### Community 17 - "pnpm Workspace"
Cohesion: 0.18
Nodes (10): allowBuilds, esbuild, prisma, @prisma/engines, sharp, unrs-resolver, ignoredBuiltDependencies, onlyBuiltDependencies (+2 more)

### Community 18 - "range-scheduler.tsx"
Cohesion: 0.15
Nodes (26): createSlot(), createSlotsForRange(), deleteSlot(), RangeScheduleInput, requireUser(), revalidateCalendars(), DEFAULT_TIMES, RangeScheduler() (+18 more)

### Community 19 - "npm Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, postinstall, start, test

### Community 20 - "ESLint Config"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.1.1, eslint, eslint-config-next

### Community 21 - "Prisma Config"
Cohesion: 0.40
Nodes (4): dotenv@^17.2.3, prisma@^7.2.0, dotenv, prisma

### Community 22 - "✍️ Commit Message Guidelines"
Cohesion: 0.15
Nodes (12): 10. Commit Message Checklist, 1. The Core Prefixes, 2. Formatting Rules, 3. The Main Branches, 4. Opening a Pull Request (PR), 5. Commit Message Format, 6. Commit Types, 7. Using Scopes (Optional but Recommended) (+4 more)

### Community 23 - "Next.js + Prisma + PostgreSQL Boilerplate"
Cohesion: 0.22
Nodes (8): Available Scripts, Environment Variables, Features, Next.js + Prisma + PostgreSQL Boilerplate, Prerequisites, Project Structure, Useful Resources, Viewing Database Contents

### Community 24 - "Option 1: Using Docker (Recommended)"
Cohesion: 0.22
Nodes (9): Installation & Setup, Option 1: Using Docker (Recommended), Step 1: Clone the Repository, Step 2: Create Environment Variables, Step 3: Build the Docker Image, Step 4: Start the Application with Docker Compose, Step 5: Seed the Database (First Run Only), Step 6: Access the Application (+1 more)

### Community 25 - "Option 2: Local Setup (Without Docker)"
Cohesion: 0.25
Nodes (8): Option 2: Local Setup (Without Docker), Step 1: Clone the Repository, Step 2: Install Dependencies, Step 3: Set Up PostgreSQL Database, Step 4: Create Environment Variables, Step 5: Initialize the Database with Prisma, Step 6: (Optional) Seed the Database, Step 7: Start the Development Server

### Community 26 - "next-cache-components-adoption"
Cohesion: 0.06
Nodes (29): dev-only validation sweep, gotchas, the loop, what the build misses, when this shrinks, when to run it, deciding what to do with a blocking read, per-page decisions: removing `instant = false` (+21 more)

### Community 31 - "Troubleshooting"
Cohesion: 0.29
Nodes (7): Database Connection Failed, Database Tables Missing (PrismaClientKnownRequestError), Docker Issues, Port Already in Use, Prisma Client Not Generated, Prisma Client Out of Sync (Unknown Argument Error), Troubleshooting

### Community 32 - "Database Schema Overview"
Cohesion: 0.33
Nodes (6): Additional Models, Database Schema Overview, Permission Model, Role Model, User Model, UserRole Model

### Community 33 - "Tech Stack"
Cohesion: 0.40
Nodes (5): Backend & Database, Development & DevOps, Frontend, Tech Stack, UI Components

### Community 34 - "Development Workflow"
Cohesion: 0.50
Nodes (4): Adding New Pages, Creating New Components, Development Workflow, Making Database Changes

### Community 35 - "Deployment"
Cohesion: 0.67
Nodes (3): Deploy to Vercel (Recommended), Deploy with Docker, Deployment

### Community 36 - "The Design System Page"
Cohesion: 0.08
Nodes (29): ColorPair(), contrast(), luminance(), toHex(), toRgb(), defaultStates, previewState(), StateMatrix() (+21 more)

### Community 37 - "Bundle optimizer"
Cohesion: 0.08
Nodes (22): Client dependencies, Discover emitted modules, Trace findings, Validate candidates, Duplicate browser dependency, Fix patterns, Lazy interaction feature, Other attributed assets (+14 more)

### Community 38 - "calendar/page.tsx"
Cohesion: 0.27
Nodes (16): CalendarPage(), dynamic, ReadOnlyAlert(), LoginForm(), Alert(), AlertDescription(), AlertTitle(), alertVariants (+8 more)

### Community 39 - "password.ts"
Cohesion: 0.21
Nodes (11): bufferToHex(), hashPassword(), hexToBuffer(), verifyPassword(), main(), generatePassword(), seedAuth(), seedPermissions() (+3 more)

### Community 40 - "toggle-group.tsx"
Cohesion: 0.29
Nodes (8): ToggleGroupContext, ToggleGroupItem(), Toggle(), toggleVariants, class-variance-authority@^0.7.1, @radix-ui/react-toggle@^1.1.10, class-variance-authority, @radix-ui/react-toggle

### Community 41 - "next-cache-components-optimizer"
Cohesion: 0.10
Nodes (18): 0. SETUP: discover this project's rig, once per repo, A. RIG: a production build with the testing API exposed, After optimization, B. BASELINE (unlocked): development scaffold, do not ship, C. RED (locked) + the VERIFY-RED gate, D. FIX: apply the documented pattern, Driving the navigation in tests, E. PARITY: the refactor changed only whether the route is instant (+10 more)

### Community 42 - "shadcn/ui"
Cohesion: 0.10
Nodes (20): Chat & Messaging → [chat.md](./rules/chat.md), CLI, Component Docs, Examples, and Usage, Component Selection, Component Structure → [composition.md](./rules/composition.md), Critical Rules, Current Project Context, Design Systems from DESIGN.md (+12 more)

### Community 43 - "Reservation System — MVP Architecture & Plan"
Cohesion: 0.11
Nodes (17): 1. Booking Flow, 2. Admin Review Flow, 3. Loyalty Scan Flow, 4. Loyalty Redemption, 5. Status Tracker, Auth, Database Schema (Prisma), Design Decisions & Rationale (+9 more)

### Community 44 - "Commands"
Cohesion: 0.12
Nodes (17): `add` — Add components, `apply` — Apply a preset to an existing project, `build` — Build a custom registry, Commands, Contents, `diff` — Check for updates, `docs` — Get component documentation URLs, Dry-Run Mode (+9 more)

### Community 45 - "UI SDK"
Cohesion: 0.12
Nodes (17): Accordion and ToggleGroup, Calendar, Checkbox Indeterminate, Combobox Chips, Composition: render, No nativeButton, Contents, Data Attributes, Keep the ui-sdk Layer First (+9 more)

### Community 46 - "tailwind/SKILL.md"
Cohesion: 0.12
Nodes (8): {Rule Title}, Use Correct CLI Package, Remove Redundant PostCSS Plugins, Avoid Overusing @apply, Leverage Smart Utility Sorting, Understand Utility File Scope, Avoid Excessive Theme Variables, Leverage Runtime CSS Variables

### Community 47 - "5. Re-render Optimization"
Cohesion: 0.12
Nodes (16): 5.10 Subscribe to Derived State, 5.11 Use Functional setState Updates, 5.12 Use Lazy State Initialization, 5.13 Use Transitions for Non-Urgent Updates, 5.14 Use useDeferredValue for Expensive Derived Renders, 5.15 Use useRef for Transient Values, 5.1 Calculate Derived State During Rendering, 5.2 Defer State Reads to Usage Point (+8 more)

### Community 48 - "AGENTS.md"
Cohesion: 0.13
Nodes (7): Avoid Play CDN in Production, Enable CSS Minification in Production, Customize Container with @utility, Use @custom-variant for Custom Variant Definitions, Use Dynamic Utility Values, Define Custom Breakpoints in @theme, Use Renamed Utility Classes

### Community 49 - "Tailwind CSS v4 Best Practices Skill"
Cohesion: 0.13
Nodes (14): Acknowledgments, Contributing, Creating a New Rule, File Naming Convention, Getting Started, Impact Levels, Installation, Overview (+6 more)

### Community 50 - "Quick Reference"
Cohesion: 0.13
Nodes (15): 1. Build Configuration (CRITICAL), 2. CSS Generation (CRITICAL), 3. Bundle Optimization (HIGH), 4. Utility Patterns (HIGH), 5. Component Architecture (MEDIUM-HIGH), 6. Theming & Design Tokens (MEDIUM), 7. Responsive & Adaptive (MEDIUM), 8. Animation & Transitions (LOW-MEDIUM) (+7 more)

### Community 51 - "7. JavaScript Performance"
Cohesion: 0.13
Nodes (15): 7.10 Hoist RegExp Creation, 7.11 Use flatMap to Map and Filter in One Pass, 7.12 Use Loop for Min/Max Instead of Sort, 7.13 Use Set/Map for O(1) Lookups, 7.14 Use toSorted() Instead of sort() for Immutability, 7.1 Avoid Layout Thrashing, 7.2 Build Index Maps for Repeated Lookups, 7.3 Cache Property Access in Loops (+7 more)

### Community 52 - "Quick Reference"
Cohesion: 0.13
Nodes (14): 1. Eliminating Waterfalls (CRITICAL), 2. Bundle Size Optimization (CRITICAL), 3. Server-Side Performance (HIGH), 4. Client-Side Data Fetching (MEDIUM-HIGH), 5. Re-render Optimization (MEDIUM), 6. Rendering Performance (MEDIUM), 7. JavaScript Performance (LOW-MEDIUM), 8. Advanced Patterns (LOW) (+6 more)

### Community 53 - "Customization & Theming"
Cohesion: 0.14
Nodes (14): 1. Built-in variants, 2. Tailwind classes via `className`, 3. Add a new variant, 4. Wrapper components, Adding Custom Colors, Border Radius, Changing the Theme, Checking for Updates (+6 more)

### Community 54 - "RED-test robustness: verify the RED before optimizing"
Cohesion: 0.15
Nodes (12): Cookie and session reads are not lock probes, Determinism and the rig, Differential check (capture in the PR), `instant()` guards need no retries and no prefetch warming, `instant()` is not a stopwatch, RED-test robustness: verify the RED before optimizing, Silent no-op: the testing API must be exposed in the measured build, Taxonomy: red for the wrong reason (+4 more)

### Community 55 - "What the rig must define"
Cohesion: 0.15
Nodes (12): Artifact liveness, Check the rig before writing the baseline, Drift, Iteration loop, Production build and server, Production `instant()` rig, Test command and base URL, Test context (+4 more)

### Community 56 - "Component Composition"
Cohesion: 0.15
Nodes (13): Avatar always needs AvatarFallback, Button has no isPending or isLoading prop, Callouts use Alert, Card structure, Choosing between overlay components, Component Composition, Contents, Dialog, Sheet, and Drawer always need a Title (+5 more)

### Community 57 - "Styling & Customization"
Cohesion: 0.15
Nodes (13): Built-in variants first, className for layout only, Contents, No manual dark: color overrides, No manual z-index on overlay components, No raw color values for status/state indicators, No space-x-* / space-y-*, Prefer size-* over w-* h-* when equal (+5 more)

### Community 59 - "Tools"
Cohesion: 0.17
Nodes (11): Configuring Registries, Setup, `shadcn:get_add_command_for_items`, `shadcn:get_audit_checklist`, `shadcn:get_item_examples_from_registries`, `shadcn:get_project_registries`, `shadcn:list_items_in_registries`, shadcn MCP Server (+3 more)

### Community 60 - "6. Rendering Performance"
Cohesion: 0.17
Nodes (12): 6.10 Use React DOM Resource Hints, 6.11 Use useTransition Over Manual Loading States, 6.1 Animate SVG Wrapper Instead of SVG Element, 6.2 CSS content-visibility for Long Lists, 6.3 Hoist Static JSX Elements, 6.4 Optimize SVG Precision, 6.5 Prevent Hydration Mismatch Without Flickering, 6.6 Suppress Expected Hydration Mismatches (+4 more)

### Community 61 - "next-dev-loop"
Cohesion: 0.18
Nodes (10): after the edit — verify, before the edit — narrow the scope, gotchas, loop, next-dev-loop, preflight, reference, Report Next.js friction (+2 more)

### Community 62 - "Chat & Messaging"
Cohesion: 0.18
Nodes (11): Assistant activity uses Trace, Attachments use Attachment, Chat & Messaging, Code and tool output use CodeBlock, Contents, Escape hatch: the scroller hooks, Message rows use Message, Message surfaces use Bubble (+3 more)

### Community 63 - "React Best Practices"
Cohesion: 0.18
Nodes (10): Acknowledgments, Contributing, Creating a New Rule, File Naming Convention, Getting Started, Impact Levels, React Best Practices, Rule File Structure (+2 more)

### Community 64 - "3. Server-Side Performance"
Cohesion: 0.18
Nodes (10): 3.10 Use after() for Non-Blocking Operations, 3.1 Authenticate Server Actions Like API Routes, 3.2 Avoid Duplicate Serialization in RSC Props, 3.3 Avoid Shared Module State for Request Data, 3.4 Cross-Request LRU Caching, 3.5 Hoist Static I/O to Module Level, 3.6 Minimize Serialization at RSC Boundaries, 3.7 Parallel Data Fetching with Component Composition (+2 more)

### Community 65 - "Sections"
Cohesion: 0.20
Nodes (9): 1. Build Configuration (build), 2. CSS Generation (gen), 3. Bundle Optimization (bundle), 4. Utility Patterns (util), 5. Component Architecture (comp), 6. Theming & Design Tokens (theme), 7. Responsive & Adaptive (resp), 8. Animation & Transitions (anim) (+1 more)

### Community 66 - "React Best Practices"
Cohesion: 0.20
Nodes (9): 4.1 Deduplicate Global Event Listeners, 4.2 Use Passive Event Listeners for Scrolling Performance, 4.3 Use SWR for Automatic Deduplication, 4.4 Version and Minimize localStorage Data, 4. Client-Side Data Fetching, Abstract, React Best Practices, References (+1 more)

### Community 67 - "Sections"
Cohesion: 0.20
Nodes (9): 1. Eliminating Waterfalls (async), 2. Bundle Size Optimization (bundle), 3. Server-Side Performance (server), 4. Client-Side Data Fetching (client), 5. Re-render Optimization (rerender), 6. Rendering Performance (rendering), 7. JavaScript Performance (js), 8. Advanced Patterns (advanced) (+1 more)

### Community 68 - "Registry Authoring and Addresses"
Cohesion: 0.22
Nodes (9): Address Schemes, Build and Verify, GitHub Registries, Include, Item Definitions, Mental Model, Registry Authoring and Addresses, Registry Dependencies (+1 more)

### Community 69 - "Base vs Radix"
Cohesion: 0.22
Nodes (9): Accordion, Base vs Radix, Button / trigger as non-button element (base only), Composition: asChild (radix) vs render (base), Contents, Select, Select — multiple selection and object values (base only), Slider (+1 more)

### Community 70 - "proof-storage.ts"
Cohesion: 0.17
Nodes (17): components, missing, source, [uiArg, ...roots], uiDir, walk(), dynamic, GET() (+9 more)

### Community 71 - "dashboard-stats.tsx"
Cohesion: 0.27
Nodes (11): COLORS, DashboardChart(), DashboardClient(), DashboardClientProps, DashboardStats(), icons, DashboardStore, useDashboardStore (+3 more)

### Community 72 - "Badge"
Cohesion: 0.26
Nodes (9): Badge(), badgeVariants, LoginPage(), BackgroundLayer(), STEPS, BrandPanel(), features, features (+1 more)

### Community 73 - "Forms & Inputs"
Cohesion: 0.25
Nodes (8): Buttons inside inputs use InputGroup + InputGroupAddon, Contents, Field validation and disabled states, FieldSet + FieldLegend for grouping related fields, Forms & Inputs, Forms use FieldGroup + Field, InputGroup requires InputGroupInput/InputGroupTextarea, Option sets (2–7 choices) use ToggleGroup

### Community 74 - "1. Eliminating Waterfalls"
Cohesion: 0.29
Nodes (7): 1.1 Check Cheap Conditions Before Async Flags, 1.2 Defer Await Until Needed, 1.3 Dependency-Based Parallelization, 1.4 Prevent Waterfall Chains in API Routes, 1.5 Promise.all() for Independent Operations, 1.6 Strategic Suspense Boundaries, 1. Eliminating Waterfalls

### Community 75 - "2. Bundle Size Optimization"
Cohesion: 0.29
Nodes (7): 2.1 Avoid Barrel File Imports, 2.2 Conditional Module Loading, 2.3 Defer Non-Critical Third-Party Libraries, 2.4 Dynamic Imports for Heavy Components, 2.5 Prefer Statically Analyzable Paths, 2.6 Preload Based on User Intent, 2. Bundle Size Optimization

### Community 76 - "Test template: the instant() guard"
Cohesion: 0.33
Nodes (5): Baseline scaffold: do not ship, Initial load (hard navigation), Self-validating variant (recommended for routes with deferred content), Soft navigation (client-side navigation), Test template: the instant() guard

### Community 77 - "interface"
Cohesion: 0.33
Nodes (5): interface, display_name, icon_large, icon_small, short_description

### Community 78 - "Icons"
Cohesion: 0.40
Nodes (4): Icons, Icons in Button use data-icon attribute, No sizing classes on icons inside components, Pass icons as component objects, not string keys

### Community 79 - "Tailwind CSS v4"
Cohesion: 0.40
Nodes (5): Abstract, References, Source Files, Table of Contents, Tailwind CSS v4

### Community 80 - "8. Advanced Patterns"
Cohesion: 0.40
Nodes (5): 8.1 Do Not Put Effect Events in Dependency Arrays, 8.2 Initialize App Once, Not Per Mount, 8.3 Store Event Handlers in Refs, 8.4 useEffectEvent for Stable Callback Refs, 8. Advanced Patterns

### Community 82 - "Prefer Statically Analyzable Paths"
Cohesion: 0.50
Nodes (3): File-System Paths, Import Paths, Prefer Statically Analyzable Paths

### Community 181 - "verifySession"
Cohesion: 0.06
Nodes (45): DashboardPage(), dummyDashboardData, saveSetting(), saveSettingsBulk(), SettingsEmptyState(), ICON_MAP, SettingsList(), SettingsListProps (+37 more)

### Community 182 - "users-client.tsx"
Cohesion: 0.13
Nodes (31): CreateUserDialogProps, DeleteUserDialogProps, EditUserDialogProps, RolesTable(), UserActionState, UserActionsCellProps, UsersPagination(), UsersPaginationProps (+23 more)

### Community 183 - "signup/action.ts"
Cohesion: 0.31
Nodes (7): signup(), SignupPage(), FormState, LoginFormSchema, SignupFormSchema, zod@^4.3.5, zod

### Community 184 - "app/layout.tsx"
Cohesion: 0.22
Nodes (9): ThemeProvider(), Toaster(), cormorant, geistMono, geistSans, metadata, RootLayout(), next-themes@^0.4.6 (+1 more)

### Community 185 - "proxy.ts"
Cohesion: 0.33
Nodes (8): decrypt(), authRoutes, config, deleteChunkedCookieOnResponse(), getChunkedCookieFromRequest(), protectedRoutes, proxy(), setChunkedCookieOnResponse()

### Community 186 - "(public)/_types/index.ts"
Cohesion: 0.29
Nodes (6): BrandPanelProps, LoginCardProps, LoginFormFieldsProps, LoginFormState, OAuthSectionProps, PasswordInputProps

### Community 188 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 189 - "vite-tsconfig-paths"
Cohesion: 0.40
Nodes (4): vite-tsconfig-paths@^6.1.1, @vitejs/plugin-react@^6.0.1, vite-tsconfig-paths, @vitejs/plugin-react

### Community 192 - "scan-desk.tsx"
Cohesion: 0.13
Nodes (17): ReservationActions(), update(), dynamic, ScanPage(), CustomerView, RecentScan, ScanDesk(), redeem() (+9 more)

### Community 196 - "cn"
Cohesion: 0.06
Nodes (83): AdminLayout(), RoleActionsCell(), UserActionsCell(), getUserColumns(), NavItem, NavMain(), NavSubItem, AppSidebar() (+75 more)

## Knowledge Gaps
- **5 isolated node(s):** `BAD_REQUEST`, `FORBIDDEN`, `INTERNAL_ERROR`, `NOT_FOUND`, `UNAUTHORIZED`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 871 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **110 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `booking-form.tsx`, `Card`, `cn`, `calendar/page.tsx`, `dashboard-stats.tsx`, `Badge`, `Design Systems from DESIGN.md`, `shadcn/ui`, `Breadcrumbs And Nav`, `toggle-group.tsx`, `availability-calendar.tsx`, `range-scheduler.tsx`, `verifySession`, `users-client.tsx`, `Styling & Customization`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `cn()` (e.g. with `Type scale` and `Use cn() for conditional classes`) actually correct?**
  _`cn()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `BAD_REQUEST`, `FORBIDDEN`, `INTERNAL_ERROR` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `booking-form.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14022988505747128 - nodes in this community are weakly interconnected._
- **Why does `react` connect `cn` to `isUuid`, `auth.ts`, `booking-form.tsx`, `Card`, `Breadcrumbs And Nav`, `dependencies`, `package.json`, `availability-calendar.tsx`, `range-scheduler.tsx`, `The Design System Page`, `calendar/page.tsx`, `toggle-group.tsx`, `verifySession`, `users-client.tsx`, `signup/action.ts`, `app/layout.tsx`, `scan-desk.tsx`, `cn`, `dashboard-stats.tsx`, `Badge`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `booking-rules.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14516129032258066 - nodes in this community are weakly interconnected._
- **Why does `Styling & Customization` connect `Styling & Customization` to `shadcn/SKILL.md`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._