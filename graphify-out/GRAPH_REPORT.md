# Graph Report - tips-by-steph  (2026-12-16)

## Corpus Check
- 162 files · ~35,374 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 3, .example 1, .ico 1)

## Summary
- 782 nodes · 2248 edges · 38 communities (32 shown, 6 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cc7b3303`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- App Shell Navigation
- Login And Session
- Roles And Permissions
- Settings And Errors
- Roles Admin UI
- Dashboard Charts
- Users Admin UI
- Docker Compose
- Breadcrumbs And Nav
- cn
- dependencies
- TypeScript Config
- Dev Dependencies
- Component Aliases
- package.json
- Login Branding
- Root Layout Theme
- pnpm Workspace
- Vitest Config
- npm Scripts
- ESLint Config
- Prisma Config
- ✍️ Commit Message Guidelines
- Next.js + Prisma + PostgreSQL Boilerplate
- Option 1: Using Docker (Recommended)
- Option 2: Local Setup (Without Docker)
- class-variance-authority
- PostCSS Config
- Troubleshooting
- Database Schema Overview
- Tech Stack
- Development Workflow
- Deployment
- @radix-ui/react-separator
- recharts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 130 edges
2. `react` - 46 edges
3. `Button` - 45 edges
4. `lucide-react` - 44 edges
5. `Input` - 27 edges
6. `next` - 26 edges
7. `verifySession()` - 24 edges
8. `Label` - 22 edges
9. `RolePermissionsForm()` - 21 edges
10. `SettingsCard()` - 19 edges

## Surprising Connections (you probably didn't know these)
- `saveSettingsBulk()` --calls--> `verifySession()`  [EXTRACTED]
  app/(admin)/system-settings/action.ts → lib/auth.ts
- `saveSetting()` --calls--> `verifySession()`  [EXTRACTED]
  app/(admin)/system-settings/action.ts → lib/auth.ts
- `SystemSettingsPage()` --calls--> `verifySession()`  [EXTRACTED]
  app/(admin)/system-settings/page.tsx → lib/auth.ts
- `RolesPage()` --calls--> `verifySession()`  [EXTRACTED]
  app/(admin)/user-management/roles-and-permissions/page.tsx → lib/auth.ts
- `createUserAction()` --calls--> `verifySession()`  [EXTRACTED]
  app/(admin)/user-management/users/action.ts → lib/auth.ts

## Import Cycles
- None detected.

## Communities (38 total, 6 thin omitted)

### Community 0 - "App Shell Navigation"
Cohesion: 0.09
Nodes (48): AdminLayout(), NavItem, NavMain(), NavSubItem, AppSidebar(), AppSidebarProps, SidebarBrand(), SidebarBrandProps (+40 more)

### Community 1 - "Login And Session"
Cohesion: 0.07
Nodes (45): logout(), signup(), SignupPage(), createSession(), decrypt(), decryptRefresh(), deleteChunkedCookie(), deleteSession() (+37 more)

### Community 2 - "Roles And Permissions"
Cohesion: 0.13
Nodes (45): CreateRoleDialog(), CreateUserDialog(), DeleteRoleDialog(), DeleteUserDialog(), EditRoleDialog(), EditUserDialog(), Permission, RolePermissionsForm() (+37 more)

### Community 3 - "Settings And Errors"
Cohesion: 0.06
Nodes (42): DashboardPage(), dummyDashboardData, saveSetting(), saveSettingsBulk(), SettingsEmptyState(), ICON_MAP, SettingsList(), SettingsListProps (+34 more)

### Community 4 - "Roles Admin UI"
Cohesion: 0.08
Nodes (44): CreateRoleDialogProps, DataTableSearch(), DataTableSearchProps, DeleteRoleDialogProps, EditRoleDialogProps, RolePermissionsList(), RolePermissionsListProps, createRoleAction() (+36 more)

### Community 5 - "Dashboard Charts"
Cohesion: 0.09
Nodes (38): COLORS, DashboardChart(), DashboardClient(), DashboardClientProps, DashboardStats(), icons, DashboardStore, useDashboardStore (+30 more)

### Community 6 - "Users Admin UI"
Cohesion: 0.14
Nodes (25): CreateUserDialogProps, DeleteUserDialogProps, EditUserDialogProps, createUserAction(), deleteUserAction(), updateUserAction(), UserActionState, UserSchema (+17 more)

### Community 7 - "Docker Compose"
Cohesion: 0.06
Nodes (33): build, command, container_name, depends_on, environment, ports, volumes, condition (+25 more)

### Community 8 - "Breadcrumbs And Nav"
Cohesion: 0.13
Nodes (23): DynamicBreadcrumbs(), Breadcrumb(), BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator() (+15 more)

### Community 9 - "cn"
Cohesion: 0.11
Nodes (31): RolesTable(), UsersTable(), buttonVariants, CardFooter, Pagination(), PaginationContent(), PaginationEllipsis(), PaginationLink() (+23 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (26): dependencies, jose@^6.1.3, lucide-react@^0.562.0, next@16.1.1, pg@^8.16.3, @prisma/adapter-pg@^7.2.0, radix-ui@^1.4.3, @radix-ui/react-select@^2.2.6 (+18 more)

### Community 11 - "TypeScript Config"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+14 more)

### Community 12 - "Dev Dependencies"
Cohesion: 0.10
Nodes (21): devDependencies, jsdom@^29.1.1, tailwindcss@^4, @tailwindcss/postcss@^4, ts-node@^10.9.2, tsx@^4.21.0, @types/node@^20, @types/pg@^8.16.0 (+13 more)

### Community 13 - "Component Aliases"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, ui, utils, iconLibrary, registries, rsc (+9 more)

### Community 14 - "package.json"
Cohesion: 0.12
Nodes (16): clsx@^2.1.1, @radix-ui/react-collapsible@^1.1.12, @radix-ui/react-dropdown-menu@^2.1.16, @radix-ui/react-label@^2.1.8, @radix-ui/react-scroll-area@^1.2.10, name, prisma, seed (+8 more)

### Community 15 - "Login Branding"
Cohesion: 0.17
Nodes (15): getUserColumns(), Avatar(), AvatarFallback(), Badge(), badgeVariants, BackgroundLayer(), BrandPanel(), features (+7 more)

### Community 16 - "Root Layout Theme"
Cohesion: 0.24
Nodes (8): ThemeProvider(), Toaster(), geistMono, geistSans, metadata, RootLayout(), next-themes@^0.4.6, next-themes

### Community 17 - "pnpm Workspace"
Cohesion: 0.20
Nodes (9): allowBuilds, esbuild, prisma, @prisma/engines, sharp, unrs-resolver, ignoredBuiltDependencies, onlyBuiltDependencies (+1 more)

### Community 18 - "Vitest Config"
Cohesion: 0.29
Nodes (6): vite-tsconfig-paths@^6.1.1, @vitejs/plugin-react@^6.0.1, vitest@^4.1.6, vite-tsconfig-paths, @vitejs/plugin-react, vitest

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

### Community 26 - "class-variance-authority"
Cohesion: 0.33
Nodes (6): Toggle(), toggleVariants, class-variance-authority@^0.7.1, @radix-ui/react-toggle@^1.1.10, class-variance-authority, @radix-ui/react-toggle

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

## Knowledge Gaps
- **5 isolated node(s):** `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`, `BAD_REQUEST`, `INTERNAL_ERROR`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 206 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Dashboard Charts` to `App Shell Navigation`, `Login And Session`, `Roles And Permissions`, `Settings And Errors`, `Roles Admin UI`, `Users Admin UI`, `Breadcrumbs And Nav`, `cn`, `dependencies`, `package.json`, `Login Branding`, `Root Layout Theme`, `class-variance-authority`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **What connects `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `App Shell Navigation` be split into smaller, more focused modules?**
  _Cohesion score 0.0903954802259887 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `App Shell Navigation`, `Roles And Permissions`, `Settings And Errors`, `Roles Admin UI`, `Dashboard Charts`, `Breadcrumbs And Nav`, `Login Branding`, `class-variance-authority`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `Login And Session` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
- **Why does `Next.js + Prisma + PostgreSQL Boilerplate` connect `Next.js + Prisma + PostgreSQL Boilerplate` to `Database Schema Overview`, `Tech Stack`, `Development Workflow`, `Deployment`, `Option 1: Using Docker (Recommended)`, `Troubleshooting`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `Roles And Permissions` be split into smaller, more focused modules?**
  _Cohesion score 0.13043478260869565 - nodes in this community are weakly interconnected._