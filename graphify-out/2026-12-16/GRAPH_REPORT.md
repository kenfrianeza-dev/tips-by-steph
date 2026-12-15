# Graph Report - nextjs-prisma-postgres-boilerplate  (2026-12-16)

## Corpus Check
- Corpus is ~35,374 words - fits in a single context window. You may not need a graph.

## Summary
- 718 nodes · 2185 edges · 31 communities (22 shown, 9 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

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
- User Menu Avatars
- Runtime Dependencies
- TypeScript Config
- Dev Dependencies
- Component Aliases
- Package Identity
- Login Branding
- Root Layout Theme
- pnpm Workspace
- Vitest Config
- npm Scripts
- ESLint Config
- Prisma Config
- Radix UI Package
- Dropdown Menu Package
- Scroll Area Package
- Select Package
- Tailwind Animate
- PostCSS Config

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
- `RolesPage()` --calls--> `isAppErrorCode()`  [EXTRACTED]
  app/(admin)/user-management/roles-and-permissions/page.tsx → lib/errors.ts
- `createUserAction()` --calls--> `verifySession()`  [EXTRACTED]
  app/(admin)/user-management/users/action.ts → lib/auth.ts

## Import Cycles
- None detected.

## Communities (31 total, 9 thin omitted)

### Community 0 - "App Shell Navigation"
Cohesion: 0.06
Nodes (71): AdminLayout(), NavItem, NavMain(), NavSubItem, AppSidebar(), AppSidebarProps, SidebarBrand(), SidebarBrandProps (+63 more)

### Community 1 - "Login And Session"
Cohesion: 0.05
Nodes (55): login(), logout(), useLoginActions(), BrandPanelProps, LoginCardProps, LoginFormFieldsProps, LoginFormState, OAuthSectionProps (+47 more)

### Community 2 - "Roles And Permissions"
Cohesion: 0.12
Nodes (45): CreateRoleDialog(), CreateUserDialog(), DeleteRoleDialog(), DeleteUserDialog(), EditRoleDialog(), EditUserDialog(), Permission, RolePermissionsForm() (+37 more)

### Community 3 - "Settings And Errors"
Cohesion: 0.07
Nodes (32): DashboardPage(), dummyDashboardData, saveSetting(), saveSettingsBulk(), SettingsEmptyState(), ICON_MAP, SettingsList(), SettingsListProps (+24 more)

### Community 4 - "Roles Admin UI"
Cohesion: 0.09
Nodes (43): CreateRoleDialogProps, DataTableSearch(), DataTableSearchProps, DeleteRoleDialogProps, EditRoleDialogProps, RolePermissionsList(), RolePermissionsListProps, createRoleAction() (+35 more)

### Community 5 - "Dashboard Charts"
Cohesion: 0.13
Nodes (31): COLORS, DashboardChart(), DashboardClient(), DashboardClientProps, DashboardStats(), icons, DashboardStore, useDashboardStore (+23 more)

### Community 6 - "Users Admin UI"
Cohesion: 0.10
Nodes (30): CreateUserDialogProps, DeleteUserDialogProps, EditUserDialogProps, createUserAction(), deleteUserAction(), updateUserAction(), UserActionState, UserSchema (+22 more)

### Community 7 - "Docker Compose"
Cohesion: 0.06
Nodes (33): build, command, container_name, depends_on, environment, ports, volumes, condition (+25 more)

### Community 8 - "Breadcrumbs And Nav"
Cohesion: 0.13
Nodes (23): DynamicBreadcrumbs(), Breadcrumb(), BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator() (+15 more)

### Community 9 - "User Menu Avatars"
Cohesion: 0.19
Nodes (19): RoleActionsCell(), UserActionsCell(), getUserColumns(), NavUser(), Avatar(), AvatarFallback(), AvatarImage(), DropdownMenu() (+11 more)

### Community 10 - "Runtime Dependencies"
Cohesion: 0.08
Nodes (25): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, lucide-react@^0.562.0, pg@^8.16.3, @radix-ui/react-collapsible@^1.1.12, @radix-ui/react-label@^2.1.8, @radix-ui/react-slot@^1.2.4 (+17 more)

### Community 11 - "TypeScript Config"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+14 more)

### Community 12 - "Dev Dependencies"
Cohesion: 0.10
Nodes (21): devDependencies, jsdom@^29.1.1, tailwindcss@^4, @tailwindcss/postcss@^4, ts-node@^10.9.2, tsx@^4.21.0, @types/node@^20, @types/pg@^8.16.0 (+13 more)

### Community 13 - "Component Aliases"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, ui, utils, iconLibrary, registries, rsc (+9 more)

### Community 14 - "Package Identity"
Cohesion: 0.12
Nodes (16): jose@^6.1.3, @prisma/adapter-pg@^7.2.0, @radix-ui/react-avatar@^1.1.11, @radix-ui/react-dialog@^1.1.15, @radix-ui/react-tooltip@^1.2.8, name, prisma, seed (+8 more)

### Community 15 - "Login Branding"
Cohesion: 0.31
Nodes (8): Badge(), badgeVariants, BackgroundLayer(), BrandPanel(), features, features, MobileBrandHeader(), LoginPage()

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

## Knowledge Gaps
- **5 isolated node(s):** `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`, `BAD_REQUEST`, `INTERNAL_ERROR`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 155 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Roles And Permissions` to `App Shell Navigation`, `Login And Session`, `Settings And Errors`, `Roles Admin UI`, `Dashboard Charts`, `Users Admin UI`, `Breadcrumbs And Nav`, `User Menu Avatars`, `Runtime Dependencies`, `Package Identity`, `Login Branding`, `Root Layout Theme`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **What connects `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND` to the rest of the system?**
  _5 weakly-connected nodes found - possible missing edges._
- **Should `App Shell Navigation` be split into smaller, more focused modules?**
  _Cohesion score 0.06373626373626373 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `App Shell Navigation` to `Roles And Permissions`, `Settings And Errors`, `Roles Admin UI`, `Dashboard Charts`, `Breadcrumbs And Nav`, `User Menu Avatars`, `Login Branding`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Should `Login And Session` be split into smaller, more focused modules?**
  _Cohesion score 0.053613053613053616 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Roles And Permissions` to `App Shell Navigation`, `Settings And Errors`, `Roles Admin UI`, `Dashboard Charts`, `Breadcrumbs And Nav`, `User Menu Avatars`, `Runtime Dependencies`, `Package Identity`, `Login Branding`, `Root Layout Theme`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `Roles And Permissions` be split into smaller, more focused modules?**
  _Cohesion score 0.12206572769953052 - nodes in this community are weakly interconnected._