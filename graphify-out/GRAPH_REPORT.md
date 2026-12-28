# Graph Report - tips-by-steph  (2026-12-25)

## Corpus Check
- 400 files · ~134,166 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 3, .css 2, .ico 2)

## Summary
- 1872 nodes · 4487 edges · 188 communities (84 shown, 104 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6888fbd6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- next
- auth.ts
- cn
- Card
- booking-rules.ts
- availability-calendar.tsx
- Docker Compose
- Breadcrumbs And Nav
- Design Systems from DESIGN.md
- package.json
- TypeScript Config
- Dev Dependencies
- Component Aliases
- calendar/actions.ts
- search-filter-bar.tsx
- dependencies
- pnpm Workspace
- users-client.tsx
- npm Scripts
- ESLint Config
- tmp-admin-check.ts
- ✍️ Commit Message Guidelines
- Tips by Steph
- [slotId]/page.tsx
- app/layout.tsx
- next-cache-components-adoption
- PostCSS Config
- sidebar.tsx
- proxy.ts
- (public)/_types/index.ts
- proof-storage.ts
- reservations.service.ts
- The Design System Page
- Bundle optimizer
- settings-client.tsx
- formatSlotTime
- react
- next-cache-components-optimizer
- shadcn/ui
- Reservation System — MVP Architecture & Plan
- Commands
- UI SDK
- AGENTS.md
- 5. Re-render Optimization
- tailwind/SKILL.md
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
- build-postcss-simplify.md
- Badge
- showcase-coverage.mjs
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
- comp-avoid-apply-overuse.md
- anim-gpu-accelerated.md
- anim-gradient-interpolation.md
- anim-starting-style.md
- build-content-detection.md
- build-css-import.md
- build-node-version.md
- comp-smart-sorting.md
- gen-avoid-theme-bloat.md
- resp-custom-breakpoints.md
- bundle-split-critical-css.md
- comp-reference-directive.md
- gen-css-first-config.md
- gen-oklch-colors.md
- gen-utility-directive.md
- resp-container-queries.md
- resp-hover-capability.md
- resp-logical-properties.md
- resp-mobile-first.md
- theme-color-scheme.md
- theme-dark-mode-class.md
- theme-prefix-variables.md
- theme-semantic-tokens.md
- util-explicit-colors.md
- util-gradient-via-none.md
- util-opacity-modifier.md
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
- roles-and-permissions/page.tsx
- calendar.service.ts
- calendar/actions.ts
- scan-desk.tsx
- hashPassword
- Frontend Design
- verifySession
- container.tsx
- AppError
- date-fns

## God Nodes (most connected - your core abstractions)
1. `cn()` - 177 edges
2. `Button` - 77 edges
3. `react` - 67 edges
4. `lucide-react` - 65 edges
5. `next` - 48 edges
6. `Card` - 43 edges
7. `RangeScheduler()` - 38 edges
8. `BookingForm()` - 37 edges
9. `verifySession()` - 36 edges
10. `CardContent` - 36 edges

## Surprising Connections (you probably didn't know these)
- `Step 5: Map Component Recipes to Variants` --references--> `Select()`  [INFERRED]
  .agents/skills/shadcn/design-system.md → app/_components/ui/select.tsx
- `Type scale` --references--> `cn()`  [INFERRED]
  .agents/skills/shadcn/design-system.md → app/utils/index.ts
- `Use cn() for conditional classes` --references--> `cn()`  [INFERRED]
  .agents/skills/shadcn/rules/styling.md → app/utils/index.ts
- `Styling & Tailwind → [styling.md](./rules/styling.md)` --references--> `cn()`  [INFERRED]
  .agents/skills/shadcn/SKILL.md → app/utils/index.ts
- `deleteAllSlots()` --indirect_call--> `isUuid()`  [INFERRED]
  app/(admin)/admin/calendar/actions.ts → lib/booking-rules.ts

## Import Cycles
- None detected.

## Communities (188 total, 104 thin omitted)

### Community 0 - "next"
Cohesion: 0.16
Nodes (25): dynamic, GET(), dynamic, POST(), dynamic, GET(), dynamic, POST() (+17 more)

### Community 1 - "auth.ts"
Cohesion: 0.13
Nodes (23): login(), logout(), createSession(), decryptRefresh(), deleteChunkedCookie(), deleteSession(), encodedKey, encodedRefreshKey (+15 more)

### Community 2 - "cn"
Cohesion: 0.11
Nodes (31): CalendarPage(), dynamic, DEFAULT_TIMES, RangeScheduler(), updateOverride(), WEEKDAYS, Checkbox(), EmptyContent() (+23 more)

### Community 3 - "Card"
Cohesion: 0.18
Nodes (20): COLORS, DashboardChart(), DashboardClient(), DashboardClientProps, DashboardStats(), icons, DashboardStore, useDashboardStore (+12 more)

### Community 4 - "booking-rules.ts"
Cohesion: 0.12
Nodes (25): onFile(), LoyaltyRepo, ATTEMPT_WINDOW_MS, BOOKING_LIMIT, EMAIL_MAX, EMAIL_PATTERN, isAllowedService(), isJpeg() (+17 more)

### Community 6 - "availability-calendar.tsx"
Cohesion: 0.13
Nodes (35): InfoLine(), FilterOption, useListFilter(), loyaltyFilterValue(), LoyaltyList(), LoyaltyListItem, loyaltySearchValues(), STAMP_FILTERS (+27 more)

### Community 7 - "Docker Compose"
Cohesion: 0.06
Nodes (33): build, command, container_name, depends_on, environment, ports, volumes, condition (+25 more)

### Community 8 - "Breadcrumbs And Nav"
Cohesion: 0.11
Nodes (27): DynamicBreadcrumbs(), Breadcrumb(), BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator() (+19 more)

### Community 9 - "Design Systems from DESIGN.md"
Cohesion: 0.10
Nodes (21): Contents, Coverage check, Dark mode, Design Systems from DESIGN.md, Elevation, Focus, Fonts, Inputs to Confirm (+13 more)

### Community 10 - "package.json"
Cohesion: 0.08
Nodes (24): @date-fns/tz@^1.5.0, pg@^8.16.3, qrcode@^1.5.4, @radix-ui/react-collapsible@^1.1.12, @radix-ui/react-dialog@^1.1.15, @radix-ui/react-dropdown-menu@^2.1.16, @radix-ui/react-toggle@^1.1.10, recharts@3.8.0 (+16 more)

### Community 11 - "TypeScript Config"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+14 more)

### Community 12 - "Dev Dependencies"
Cohesion: 0.07
Nodes (27): devDependencies, jsdom@^29.1.1, tailwindcss@^4, @tailwindcss/postcss@^4, ts-node@^10.9.2, tsx@^4.21.0, @types/node@^20, @types/pg@^8.16.0 (+19 more)

### Community 13 - "Component Aliases"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, ui, utils, iconLibrary, registries, rsc (+9 more)

### Community 14 - "calendar/actions.ts"
Cohesion: 0.19
Nodes (18): BookingRepo, buildRangeDates(), DayAvailability, dayAvailability(), eachDateKey(), PublicDay, PublicSlot, SlotOccupancy (+10 more)

### Community 15 - "search-filter-bar.tsx"
Cohesion: 0.22
Nodes (15): SearchFilterBar(), Select(), SelectContent(), SelectGroup(), SelectItem(), SelectLabel(), SelectScrollDownButton(), SelectScrollUpButton() (+7 more)

### Community 16 - "dependencies"
Cohesion: 0.06
Nodes (34): dependencies, clsx@^2.1.1, html5-qrcode@^2.3.9, lucide-react@^0.562.0, next@16.2.12, qrcode.react@^4.2.0, radix-ui@^1.4.3, @radix-ui/react-label@^2.1.8 (+26 more)

### Community 17 - "pnpm Workspace"
Cohesion: 0.18
Nodes (10): allowBuilds, esbuild, prisma, @prisma/engines, sharp, unrs-resolver, ignoredBuiltDependencies, onlyBuiltDependencies (+2 more)

### Community 18 - "users-client.tsx"
Cohesion: 0.12
Nodes (34): CreateUserDialogProps, DeleteUserDialogProps, EditUserDialogProps, RolesTable(), RolesTableProps, createUserAction(), deleteUserAction(), UserActionState (+26 more)

### Community 19 - "npm Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, postinstall, start, test

### Community 20 - "ESLint Config"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.2.12, eslint, eslint-config-next

### Community 21 - "tmp-admin-check.ts"
Cohesion: 0.17
Nodes (10): dotenv@^17.2.3, jose@^6.1.3, @prisma/adapter-pg@^7.2.0, prisma@^7.2.0, dotenv, jose, prisma, @prisma/adapter-pg (+2 more)

### Community 22 - "✍️ Commit Message Guidelines"
Cohesion: 0.15
Nodes (12): 10. Commit Message Checklist, 1. The Core Prefixes, 2. Formatting Rules, 3. The Main Branches, 4. Opening a Pull Request (PR), 5. Commit Message Format, 6. Commit Types, 7. Using Scopes (Optional but Recommended) (+4 more)

### Community 23 - "Tips by Steph"
Cohesion: 0.17
Nodes (11): Environment, Local setup without Docker, Main routes, Prerequisites, Setup with Docker, Shop data, Tech stack, Tips by Steph (+3 more)

### Community 24 - "[slotId]/page.tsx"
Cohesion: 0.23
Nodes (18): LoginForm(), Alert(), AlertDescription(), AlertTitle(), alertVariants, CardDescription, CardFooter, CardTitle (+10 more)

### Community 25 - "app/layout.tsx"
Cohesion: 0.17
Nodes (12): QueryProvider(), ThemeProvider(), Toaster(), cormorant, geistMono, geistSans, metadata, RootLayout() (+4 more)

### Community 26 - "next-cache-components-adoption"
Cohesion: 0.06
Nodes (29): dev-only validation sweep, gotchas, the loop, what the build misses, when this shrinks, when to run it, deciding what to do with a blocking read, per-page decisions: removing `instant = false` (+21 more)

### Community 31 - "sidebar.tsx"
Cohesion: 0.06
Nodes (73): AdminLayout(), RoleActionsCell(), RoleActionsCellProps, UserActionsCell(), getUserColumns(), NavItem, NavMain(), NavSubItem (+65 more)

### Community 32 - "proxy.ts"
Cohesion: 0.33
Nodes (8): decrypt(), authRoutes, config, deleteChunkedCookieOnResponse(), getChunkedCookieFromRequest(), protectedRoutes, proxy(), setChunkedCookieOnResponse()

### Community 33 - "(public)/_types/index.ts"
Cohesion: 0.29
Nodes (6): BrandPanelProps, LoginCardProps, LoginFormFieldsProps, LoginFormState, OAuthSectionProps, PasswordInputProps

### Community 34 - "proof-storage.ts"
Cohesion: 0.49
Nodes (9): isProofFilename(), LOCAL_PROOF_DIR, localProofPath(), readLocalProof(), removeProof(), signProofUrl(), storage(), uploadProof() (+1 more)

### Community 35 - "reservations.service.ts"
Cohesion: 0.33
Nodes (4): ReservationsPolicy, ReservationsRepo, Tx, writeAudit()

### Community 36 - "The Design System Page"
Cohesion: 0.08
Nodes (29): ColorPair(), contrast(), luminance(), toHex(), toRgb(), defaultStates, previewState(), StateMatrix() (+21 more)

### Community 37 - "Bundle optimizer"
Cohesion: 0.08
Nodes (22): Client dependencies, Discover emitted modules, Trace findings, Validate candidates, Duplicate browser dependency, Fix patterns, Lazy interaction feature, Other attributed assets (+14 more)

### Community 38 - "settings-client.tsx"
Cohesion: 0.16
Nodes (15): saveSetting(), saveSettingsBulk(), SettingsEmptyState(), ICON_MAP, SettingsList(), SettingsListProps, useSettingsActions(), SystemSettingsPage() (+7 more)

### Community 39 - "formatSlotTime"
Cohesion: 0.60
Nodes (5): addDefaultTime(), addOverrideTime(), timesFor(), formatSlotTime(), isSlotTime()

### Community 40 - "react"
Cohesion: 0.06
Nodes (97): AddSlotButton(), ConfirmSubmit(), DeleteSubmit(), PublishedSlot, PublishedTimes(), SlotBadges(), slotLabel(), ProofPreview() (+89 more)

### Community 41 - "next-cache-components-optimizer"
Cohesion: 0.11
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

### Community 46 - "AGENTS.md"
Cohesion: 0.11
Nodes (9): {Rule Title}, Use Correct CLI Package, Use Vite Plugin Over PostCSS, Remove Built-in Plugins, Understand Utility File Scope, Use Dynamic Utility Values, Use Trailing Important Modifier, Use Renamed Utility Classes (+1 more)

### Community 47 - "5. Re-render Optimization"
Cohesion: 0.12
Nodes (16): 5.10 Subscribe to Derived State, 5.11 Use Functional setState Updates, 5.12 Use Lazy State Initialization, 5.13 Use Transitions for Non-Urgent Updates, 5.14 Use useDeferredValue for Expensive Derived Renders, 5.15 Use useRef for Transient Values, 5.1 Calculate Derived State During Rendering, 5.2 Defer State Reads to Usage Point (+8 more)

### Community 48 - "tailwind/SKILL.md"
Cohesion: 0.11
Nodes (9): Use Built-in 3D Transform Utilities, Avoid Play CDN in Production, Avoid Sass/Less Preprocessors, Enable CSS Minification in Production, Customize Container with @utility, Use @custom-variant for Custom Variant Definitions, Use Parentheses for CSS Variable References, Use @theme inline and @theme static for Variable Control (+1 more)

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

### Community 71 - "Badge"
Cohesion: 0.18
Nodes (13): RolePermissionsList(), Badge(), badgeVariants, LoginPage(), BackgroundLayer(), BrandPanel(), features, features (+5 more)

### Community 72 - "showcase-coverage.mjs"
Cohesion: 0.22
Nodes (6): components, missing, source, [uiArg, ...roots], uiDir, walk()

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

### Community 181 - "roles-and-permissions/page.tsx"
Cohesion: 0.17
Nodes (15): DashboardPage(), dummyDashboardData, RolesPage(), RolesPageSkeleton(), UsersPage(), UsersPageSkeleton(), Container(), ContainerHeader() (+7 more)

### Community 182 - "calendar.service.ts"
Cohesion: 0.13
Nodes (14): slots, BookingPolicy, CalendarPolicy, ACTIVE_BOOKING, CalendarRepo, CalendarService, RangeScheduleInput, idsForDeleteAll() (+6 more)

### Community 183 - "calendar/actions.ts"
Cohesion: 0.13
Nodes (25): createSlot(), createSlotsForRange(), deleteAllSlots(), deleteSlot(), RangeScheduleInput, redirectCalendarError(), requireUser(), revalidateCalendars() (+17 more)

### Community 184 - "scan-desk.tsx"
Cohesion: 0.18
Nodes (14): CustomerView, fetchCustomer(), guardInterruptedMediaPlay(), isAbortError(), readError(), RecentScan, ScanDesk(), stopScanner() (+6 more)

### Community 186 - "hashPassword"
Cohesion: 0.20
Nodes (12): bufferToHex(), hashPassword(), hexToBuffer(), verifyPassword(), @prisma/client@^7.2.0, main(), generatePassword(), seedAuth() (+4 more)

### Community 188 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 189 - "verifySession"
Cohesion: 0.25
Nodes (8): dynamic, ScanPage(), RoleSchema, updateRoleAction(), updateUserAction(), UserSchema, verifySession(), zod

### Community 191 - "container.tsx"
Cohesion: 0.46
Nodes (3): ContainerVariant, SecondarySidebar(), MenuItems

### Community 193 - "AppError"
Cohesion: 0.12
Nodes (6): LoyaltyPolicy, requireCustomerId(), PermissionEngine, UserManagementPolicy, UserManagementRepo, AppError

## Knowledge Gaps
- **9 isolated node(s):** `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`, `BAD_REQUEST`, `CONFLICT` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 863 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **104 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `Card`, `availability-calendar.tsx`, `Badge`, `react`, `Design Systems from DESIGN.md`, `shadcn/ui`, `Breadcrumbs And Nav`, `search-filter-bar.tsx`, `users-client.tsx`, `roles-and-permissions/page.tsx`, `scan-desk.tsx`, `Styling & Customization`, `sidebar.tsx`, `[slotId]/page.tsx`, `container.tsx`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `cn()` (e.g. with `Type scale` and `Use cn() for conditional classes`) actually correct?**
  _`cn()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `auth.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1265597147950089 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `proxy.ts`, `auth.ts`, `cn`, `Card`, `settings-client.tsx`, `Badge`, `react`, `Breadcrumbs And Nav`, `availability-calendar.tsx`, `package.json`, `dependencies`, `roles-and-permissions/page.tsx`, `calendar/actions.ts`, `[slotId]/page.tsx`, `app/layout.tsx`, `verifySession`, `sidebar.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.11341463414634147 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `auth.ts`, `cn`, `Card`, `availability-calendar.tsx`, `Breadcrumbs And Nav`, `package.json`, `search-filter-bar.tsx`, `dependencies`, `users-client.tsx`, `[slotId]/page.tsx`, `app/layout.tsx`, `sidebar.tsx`, `(public)/_types/index.ts`, `The Design System Page`, `settings-client.tsx`, `roles-and-permissions/page.tsx`, `scan-desk.tsx`, `container.tsx`, `Badge`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._