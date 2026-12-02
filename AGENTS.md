# AGENTS.md — Hisba ERP (frontend)

This is the main guide for the project. The project is built according to the rules written here. When a new decision is made, add it to this file.

## About the project

Hisba is a diagnostics and analytics platform for online marketplaces. It tracks products on marketplaces, stores their history (prices and other changes) and shows it with charts and diagrams. The app works with large amounts of data, so charts, dense tables and fast, precise UI are the core of every screen.

Services:

| Service | Role |
|---|---|
| `hisba-crawler` (`../hisba-crawler`) | Scrapes marketplaces and sends data to `hisba-main` through Kafka. The frontend never talks to it |
| `hisba-main` (`../hisba-main`, Spring Boot) | The backend this frontend uses. Features now: `brand`, `product`, `productpricehistory`, `site`. Read its `AGENTS.md` and Swagger before adding an endpoint |
| `hisba-ai` (`../hisba-ai`, FastAPI, Swagger at `http://localhost:8082/docs`) | Promotion checks: reads a price-tag photo (vision model) or a product link / QR, checks the 30-day lowest-price rule against `hisba-main` history and returns a verdict report. Stateless. Errors are `{ error, detail }` (not `hisba-main`'s `{ status, message }`), money is a decimal string. Its CORS list (`HISBA_API__CORS_ALLOWED_ORIGINS`) must include the ERP origin |

## App layout: sidebar, header, main content

Every page uses `layouts/default.vue` automatically:

```
┌──────────────┬──────────────────────────────────────────────┐
│ Sidebar      │ Header (sticky, glass): ☰ · Hisba / Page  🌐 ☀ │
│  brand       ├──────────────────────────────────────────────┤
│  menu groups │ <main> page content, max-w-[96rem], centered  │
│  status      │                                              │
└──────────────┴──────────────────────────────────────────────┘
```

- **Brand** (`common/Brand.vue`, `<CommonBrand :icon-only>`): the logo images from `public/images/`, paths in `constants/common/brand.ts`. The icon is the same in light and dark mode: `hisba-ikonka-yashil-1024.png` (`BRAND_ICON`, lime tile with a black "h"). The wordmark swaps by mode with `dark:hidden` / `hidden dark:block`: black `hisba-logo-qora-shaffof.png` in light, white `hisba-logo-oq-shaffof.png` in dark. The icon is a `size-8` tile with `rounded-[9px]` and a thin ring; the wordmark is `h-7` next to it. Collapsed sidebar shows only the icon. The images have `alt=""`; the link carries `aria-label="Hisba"`. Never redraw the logo in SVG or text. The favicon (`app.vue`) is the black icon `hisba-ikonka-qora-1024.png` (`BRAND_FAVICON`), and page titles use the template `<title> · Hisba`.
- **Sidebar** (`common/Sidebar.vue` + `common/SidebarMenu.vue`): brand, menu groups, and a status row at the bottom. Desktop (`lg`+): a fixed column, `w-64`, or `w-18` collapsed (icons only, names in a right tooltip). The collapsed state is the `sidebarCollapsed` cookie (`SIDEBAR_COLLAPSED_COOKIE`), so SSR renders it right. Phones and tablets: hidden; the header's menu button opens the same sidebar in `BaseDrawer` (glass), which closes on navigation.
- **Header** (`common/Header.vue`): sticky transparent bar (`glass-clear`: page color at 40% with a light `backdrop-blur-md`, token `--hisba-glass-clear`), the content stays visible under it, `h-14`: menu button (below `lg`) or collapse button (`lg`+), breadcrumb "Hisba / Section / Page" (from `useNavigation`; "Hisba" from `md`, section from `sm`), a `right` slot for page actions, then `<CommonLocaleSwitch />` and `<CommonThemeToggle />`.
- **Menu** (`MENU` in `constants/common/menu.ts`): a list of `MenuGroup` (`labelKey`, `items`). An item is a `MenuLink` (`labelKey`, `icon`, `to`) or a `MenuSection` (`labelKey`, `icon`, `children`, one level deep). A section opens by itself when it holds the current page, animates with `grid-template-rows`, and its closed pages are `inert`. A link is active on its path and sub-paths. A link is `min-h-10 rounded-[10px] px-3 py-2.5 gap-3`, icon `size-4.5 stroke-[1.8]` in the text color, label `font-medium text-toned`; groups are `space-y-5`, links `space-y-0.5`, group labels `text-overline text-muted uppercase`. The active link gets `bg-(--hisba-sidebar-active)`, `font-semibold text-highlighted`, and a primary icon. No colored bar on the left edge.
- **Backend-driven sections**: a `MenuSection` with `dynamicChildren: '<key>'` (`MenuDynamicKey` in `types/common.ts`) gets its pages from the server. The layout runs the query and writes `{ status, links }` with `useMenuChildren().setMenuChildren(key, …)` (shared `useState`); `useNavigation` merges them, so sidebar and breadcrumb both see them. Common components never call the query themselves. While loading the section shows `SIDEBAR_SECTION_SKELETON_ROWS` skeleton rows, then the links, or a muted "empty" / "could not load" row. In the collapsed sidebar a section is an icon button that opens its pages in a `BaseDropdownMenu` on the right. Marketplace'lar is the first one: `useSiteListQuery()` → `MARKETPLACES_PATH/<id>` links. A dynamic link may carry `imageUrl` (the site `logoUrl`): it shows as a small square `BaseAvatar` before the label and as the item avatar in the collapsed dropdown; a missing or broken image falls back to initials.
- **State**: `useSidebar()` (`collapsed` cookie, `mobileOpen` shared state, `toggleCollapsed`), `useNavigation()` (translated `groups`, `current`, `currentSection`, `home`). Sidebar and header both read `useNavigation`, so they always agree.
- `/` redirects to `HOME_PATH` (`/dashboard`, `constants/common/layout.ts`).

Current menu:

| Group | Pages |
|---|---|
| Radar | Dashboard (`/dashboard`), Aksiyalar (`/promotions`), Aksiya tekshiruvi (`/promotion-check`), Raqobatchilar (`/competitors`) |
| Tahlil | Narx tarixi (`/price-history`), Brendlar (`/brands`), Marketplace'lar (section, children from the backend: `/marketplaces/<site.id>`) |

## Pages built

| Page | What it shows | Data |
|---|---|---|
| `dashboard/` | `BasePageTitle`; KPI row (`features/dashboard/DashboardStats.vue`: tracked products, marketplaces, brands, price changes) as `BaseStat`; chart panels (`features/dashboard/DashboardPanels.vue`: price trend, marketplace share, latest price changes, top brands) as `BasePanel` in a `xl:grid-cols-3` grid, wide panels span 2. Definitions in `constants/dashboard.ts`, types in `types/dashboard.ts` | None yet: values show `—`, panels show `BaseEmptyState`. Replace with real queries and charts (see Charts) when the endpoints exist |
| `promotions/`, `competitors/`, `price-history/`, `brands/` | `BasePageTitle` + `<CommonComingSoon :icon>` (placeholder "coming soon" empty state). Texts under `<page>.title` / `<page>.description` | None yet |
| `promotion-check/` | Promotion honesty check. Mode `BaseTabs` (Rasm / Havola yoki QR, `?mode=link`) above `PromotionCheckForm` (`BaseFileUpload` with type/size checked against `/v1/meta`, or a link `BaseForm`). The page owns the mutations and the latest report; `PromotionCheckReport` shows the verdict (`PromotionCheckVerdict`), a review alert + price correction form (`PromotionCheckClaimForm`, not for `code` source), candidates for `ambiguous_product` (`PromotionCheckCandidates`), 5 `BaseStat` (`PromotionCheckAnalysis`), price history `BaseStepChart` with the 30-day lowest price over its window (`PromotionCheckHistory`), product card and rules list. Choosing a candidate or correcting prices calls `/v1/checks/manual`. Verdict, rule and error codes map to translated labels in `constants/promotion-check.ts`; backend `title`/`summary`/rule `message` are Uzbek and shown as they are. Types in `types/check.ts` (API) and `types/promotion-check.ts`, zod schemas in `validate/promotion-check.ts` | `hisba-ai`: `POST /v1/checks/photo` (multipart `image`), `POST /v1/checks/code` (`{ text }`), `POST /v1/checks/manual`, `GET /v1/meta` |
| `marketplaces/[id]/` | One shared page for every marketplace. Finds the site by `id` in `useSiteListQuery()` (same cached query as the sidebar); skeleton while loading, `BaseEmptyState` on error or unknown id. Then `MarketplaceHeader` (logo as a square `BaseAvatar` + name), section `BaseTabs` (`variant="link"`: Umumiy, Mahsulotlar, Aksiyalar, Narx o'zgarishlari, Kategoriyalar, Brendlar) and, under them, a left-aligned period `BaseTabs` (7 / 30 / 90 days → `lastDaysRange()` → `from`/`to`). Period and tab live in the URL query (`?period=7&tab=brands`, defaults are left out). Only the Umumiy tab is built: `MarketplaceOverview` runs the dashboard query (keeps the previous data dimmed while a new period loads) and renders `MarketplaceStats` (6 `BaseStat` with `#hint`) and `MarketplacePromotionChart` (`BaseBarChart`: products on sale per day, average discount % as the trend plot). Other tabs show `CommonComingSoon`. Definitions in `constants/marketplaces.ts`, types in `types/marketplaces.ts` | `GET /sites` → `Site[]` (`{ id, name, logoUrl }`); `GET /sites/{siteId}/dashboard?from&to` → `SiteDashboard` (summary cards + `promotions[]` per day). Types in `types/site.ts`, every number nullable, `—` when null |

## Tech stack

- Nuxt 4, Vue 3, vue-router, TypeScript
- TanStack Query (`@tanstack/vue-query`) for server data, set up in `plugins/vue-query.ts`
- axios for HTTP requests (see API instances)
- Nuxt UI (`@nuxt/ui` v4) with Tailwind CSS v4 for the UI (see UI)
- zod for form validation (see Validation)
- `@nuxtjs/i18n` for languages: Uzbek, Russian, English (see Languages)
- Apache ECharts (`echarts` v6) for charts, only through `base/chart/` components (see Charts)
- Client state management is not chosen yet (TBD)

## Commands

```bash
npm install        # install dependencies
npm run dev        # start the dev server
npm run build      # production build
npm run preview    # preview the build
npm run typecheck  # type-check the whole app (vue-tsc)
npm run i18n:check # check the translation files (see Languages)
```

Run `npm run typecheck` and `npm run i18n:check` after changes. Both must pass with no errors.

## Folder structure

All code lives in `app/`. The one exception is `i18n/locales/` at the project root: the translation files (see Languages).

```
app/
├── api/           # axios instances per topic + token interceptor
├── assets/css/    # main.css: Tailwind, Nuxt UI, global styles, theme tokens
├── auth/          # (TBD)
├── components/
│   ├── base/      # Base* wrappers around Nuxt UI, grouped by kind
│   ├── common/    # app-wide parts: header, sidebar, user menu…
│   └── icons/     # SVG icon components (Icon<Name>.vue)
├── composables/   # useXxx composables
├── constants/     # constants: per page + app-wide in common/
│   └── common/
├── features/      # page-specific components, mirrors pages/
├── layouts/       # Nuxt layouts
├── lib/           # helper library code: echarts.ts (tree-shaken ECharts setup)
├── middleware/    # route middleware
├── pages/         # pages (file-based routing)
├── plugins/       # Nuxt plugins
├── rest/
│   ├── service/   # functions that call endpoints
│   └── query/     # TanStack Query hooks
├── store/         # global state (TBD)
├── types/         # interfaces and types, same structure as constants/
├── utils/         # helper functions (auto-imported)
└── validate/      # zod form validation schemas
i18n/locales/      # uz.json, ru.json, en.json
scripts/           # check-i18n.mjs
public/            # static files
```

| Folder | Purpose |
|---|---|
| `api/` | axios instances per topic and the token interceptor (see API instances) |
| `assets/` | Styles, fonts, images processed by the build. Global CSS is `assets/css/main.css` |
| `auth/` | (TBD) |
| `components/` | Shared Vue components: `base/`, `common/` and `icons/` (see Shared components) |
| `composables/` | `useXxx` composables (auto-imported) |
| `constants/` | Constants: per page, and app-wide ones in `constants/common/` |
| `features/` | Page-specific components. Mirrors the `pages/` structure |
| `layouts/` | Nuxt layouts |
| `lib/` | Helper library code. `echarts.ts` registers the ECharts parts we use |
| `middleware/` | Route middleware, such as auth and role checks |
| `pages/` | Pages (file-based routing) |
| `plugins/` | Nuxt plugins |
| `rest/` | REST API layer: `service/` and `query/` |
| `store/` | Global state (TBD) |
| `types/` | TypeScript interfaces and types. Same structure as `constants/` |
| `utils/` | Small pure helper functions (auto-imported) |
| `validate/` | zod form validation schemas |

## Pages (`pages/`)

- Every page is its own folder with an `index.vue` inside. Do not use a plain `name.vue` file: `finance/index.vue` is correct, `finance.vue` is not. The only exception is `pages/index.vue` for `/`.
- Every page must have a single root element, or the page transition does not run.
- Moving between pages is animated: `app.pageTransition` in `nuxt.config.ts` (`name: 'page'`, `mode: 'out-in'`) with the `.page-*` classes in `main.css`.
- **A page is the orchestrator**: route state, shared page queries, page-level loading/error/empty guards and tab selection. Page-specific rendered UI goes into components in the matching `features/` folder, passed data through props.
- Pages for one menu section live in sibling route folders, not nested under the first page (`/x/payments`, not `/x/finance/payments`).

## Shared components (`components/`)

`components/` holds components used by more than one page:

```
components/
├── base/     # small building blocks, grouped by kind
├── common/   # app-wide parts: header, sidebar and so on
└── icons/    # SVG icon components
```

### `base/`

Small, generic building blocks. Usually a thin wrapper around one Nuxt UI component with our default props and styles. No API calls, no business logic.

- `base/` is split into folders by kind: `input/`, `select/`, `modal/`, `button/`, `table/` and so on. Folder names are singular and kebab-case.
- Every file name starts with `Base`. The file name is the component name.
- The folders inside `base/` are not part of the component name: `base/input/BasePasswordInput.vue` is `<BasePasswordInput />`. This is set in `nuxt.config.ts` (`pathPrefix: false` for `~/components/base`). Do not remove that setting.
- Props types of `base/` components go in `types/base.ts`.

**Base components everywhere (strict rule)**

- Nuxt UI components are used only inside `base/` components. Pages, `features/`, `common/` and layouts use `Base*` components: `BaseButton`, not `UButton`; `BaseInput`, not `UInput`.
- When a page needs an element that has no Base component yet, create the Base component first in `base/<kind>/Base<Name>.vue`, then use it.

  | Need | Base component | Wraps |
  |---|---|---|
  | Input / textarea / number | `base/input/BaseInput.vue`, `BaseTextarea.vue`, `BaseInputNumber.vue` | `UFormField` + `UInput` / `UTextarea` / `UInputNumber` |
  | Button | `base/button/BaseButton.vue` | `UButton` |
  | Select | `base/select/BaseSelect.vue` | `USelect` / `USelectMenu` |
  | Date | `base/date/BaseDatePicker.vue` | `UCalendar` in a `UPopover` |
  | Checkbox, switch, radio | `base/checkbox/BaseCheckbox.vue`, `base/switch/BaseSwitch.vue`, `base/radio/BaseRadioGroup.vue` | `UCheckbox`, `USwitch`, `URadioGroup` |
  | Table | `base/table/BaseTable.vue` | `UTable` |
  | Form | `base/form/BaseForm.vue`, `BaseFormField.vue` | `UForm`, `UFormField` |
  | Modal | `base/modal/BaseModalCenter.vue`, `BaseModalSide.vue` | `UModal`, `USlideover` |
  | Tooltip, dropdown, popover | `base/tooltip/BaseTooltip.vue`, `base/dropdown/BaseDropdownMenu.vue`, `base/popover/BasePopover.vue` | `UTooltip`, `UDropdownMenu`, `UPopover` |
  | Step line chart | `base/chart/BaseStepChart.vue` | ECharts `line` with `step` |
  | Daily bar chart (+ trend plot) | `base/chart/BaseBarChart.vue` | ECharts `bar` (+ `line` in a second grid) |
  | Tabs, segmented control | `base/tabs/BaseTabs.vue` | `UTabs` (`content: false`, `pill` / `link`) |
  | File upload | `base/upload/BaseFileUpload.vue` | `UFileUpload` (single file, `v-model` file or `null`) |
  | Badge | `base/badge/BaseBadge.vue` | `UBadge` |
  | Avatar, skeleton, separator, alert | `base/avatar/BaseAvatar.vue`, `base/skeleton/BaseSkeleton.vue`, `base/separator/BaseSeparator.vue`, `base/alert/BaseAlert.vue` | `UAvatar`, `USkeleton`, `USeparator`, `UAlert` |

- Expose only the props the app needs; add a prop when a real case needs it.
- The only Nuxt UI component outside `base/` is `UApp` in `app.vue`.

### `common/`

App-wide parts used across the whole project, not by one page: header, sidebar, user menu, logo, theme toggle, locale switch.

- Nuxt adds the folder name as a prefix, so do not repeat it in the file name: `common/Header.vue` is `<CommonHeader />`.

### Rules for both

- `common/` components can use `base/` components. `base/` components never use `common/` components.
- `base/` components work only through props and emits (`v-model` through `defineModel`). They never call `rest/` queries, stores or other data sources.
- `common/` components may read app state through composables (`useAuth`, `useColorMode`…). They never call `rest/` queries; server data comes in through props from the layout or page.
- Every `base/` and `common/` component takes its own built-in texts (aria labels, menu items) from `useI18n()`. Page-dependent texts come in through props, already translated.
- Both are auto-imported, no `import` needed.
- A component used by only one page goes in `features/`, not here.

### Icons (`components/icons/`)

- One file per icon: `components/icons/Icon<Name>.vue` (`pathPrefix: false` in `nuxt.config.ts`).
- Source: the Lucide set, taken from `node_modules/@iconify-json/lucide/icons.json` (follow `aliases`), so every icon has one style.
- SVG template:

  ```vue
  <template>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="..." />
    </svg>
  </template>
  ```

  No `width`/`height` (size comes from a class), `currentColor` only, `aria-hidden="true"`, no script, no props.
- Always import icons explicitly, also in templates: `import IconPhone from '~/components/icons/IconPhone.vue'`.
- Pass icons to `icon` props as the imported component (`:icon="IconPhone"`), never as an Iconify string (`i-lucide-*`). Do not use `UIcon`.
- Keep `@iconify-json/lucide` installed: Nuxt UI uses it for its own built-in icons.
- After adding a new components folder to `nuxt.config.ts`, restart the dev server.

### Modals (strict rule)

Every modal in the app is one of two components:

| Component | Opens | Use it for |
|---|---|---|
| `BaseModalCenter` | Middle of the screen | Confirmations, short messages, small forms of 1–3 fields |
| `BaseModalSide` | From the right edge, full height | `CreateOrUpdate` forms, detail views, filters, anything long |

- Never use `UModal`, `USlideover`, `UDrawer` or a hand-made overlay in pages or `features/`.
- Shared API: `v-model:open`, `title`, `description`, `size`, `dismissible`, `dirty`; default slot and `#footer` slot get `{ close, done }` (`close` is guarded, `done` closes at once).
- Form modals: close only on success (`await mutateAsync(...)`, then emit `success`, page binds `@success="done"`); while the request runs the modal is not dismissible; if any field is filled, closing asks for confirmation first.

## Page components (`features/`)

Components that belong to one page (`CreateOrUpdate`, tables, cards, tabs) go in `features/`. The folder path in `features/` matches the page path in `pages/`.

```
pages/<section>/<page>/index.vue   →   features/<section>/<page>/CreateOrUpdate.vue
```

- `features/` has a folder for every page folder in `pages/`. When you add a page, add its `features/` folder too (with a `.gitkeep` until it gets a component).
- Import `features/` components explicitly. Do not add `features/` to component auto-import (many pages have a `CreateOrUpdate.vue`, names would collide):

  ```vue
  <script setup lang="ts">
  import CreateOrUpdate from '~/features/<section>/<page>/CreateOrUpdate.vue'
  </script>
  ```

- **Tabs**: the page owns the tab definitions, selected tab and which tab component is rendered. Each tab component lives directly in the page's `features/` folder (no nested `tabs/` folder) and owns its own display preparation, local state, actions, validation, mutations and notifications.
- A component used by more than one page goes in `components/` instead.

## Constants (`constants/`)

Constant data used by a page or its `features/` components (option lists, table columns, statuses) goes in `constants/`, not inside the `.vue` file.

- One `.ts` file per page; the folder path matches the page folder, and the file is named after it: `pages/<section>/students/` → `constants/<section>/students.ts`.
- App-wide constants go in `constants/common/`, one file per subject (`auth.ts`, `menu.ts`, `theme.ts`, `notify.ts`, `layout.ts`, `date.ts`, `table.ts`…).
- Create the file only when the page gets its first constant.
- Import constants explicitly (`import { X } from '~/constants/common/menu'`). They are not auto-imported.
- Constants hold translation keys, not texts (`labelKey: 'menu.students'`).

## Types (`types/`)

Interfaces and types go in `types/`, never inside `.vue` files or other code files. Same structure as `constants/`: one file per page.

```
types/
├── common.ts   # app-wide types: ApiError, LocaleCode, Translate, IconComponent…
├── base.ts     # props types of base/ components
├── env.d.ts    # types of .env variables
└── <section>/
    └── <page>.ts
```

- Write an interface everywhere a type is needed: props, emits, API requests and responses, form data, store state, constants. Do not use `any`.
- Use `import type` when importing from `types/`.
- The page, its `features/` components and its constants file share the same types file.
- Backend data can be incomplete: type nullable fields as `string | null` and show a translated fallback.

## Validation (`validate/`)

Form validation uses zod schemas, passed to the form through `:schema`.

- One file per page, same folder path as `pages/` (`validate/<section>/<page>.ts`).
- Messages depend on the language, so export a function that takes the translate function: `createLoginSchema(t)`. In the page: `const schema = computed(() => createLoginSchema(t))`.
- Messages are keys under `validation.*` in the translation files, never text in the schema.

## Environment variables

Set in `.env` (not committed, `.env.example` is). Read them with `import.meta.env`. Their types are in `types/env.d.ts`; add new variables there too, and to `ARG`/`ENV` in the `Dockerfile`.

| Variable | Purpose |
|---|---|
| `VITE_BASE_API_URL` | Base URL of `hisba-main`, including `/api` (`http://localhost:8080/api` locally) |
| `VITE_AI_API_URL` | Base URL of `hisba-ai`, without a path (`http://localhost:8082` locally); services write `/v1/...` paths |

Dev server: `npm run dev` runs on port `8000` (`--port 8000` in the `dev` script and `devServer.port` in `nuxt.config.ts`), host `0.0.0.0`, so it is reachable from other devices on the local network at `http://<your-ip>:8000`. Do not use port `6000`: browsers block it (`ERR_UNSAFE_PORT`) and Nuxt silently falls back to `3000`. `hisba-main` must allow this origin in its CORS config.

## API instances (`api/`)

`api/` holds the axios instances. Services in `rest/service/` send their requests through them.

```
api/
├── intercept.ts      # token interceptor
├── brand.api.ts                  # hisba-main /api/brands
├── product.api.ts                # hisba-main /api/products
├── product-price-history.api.ts  # hisba-main /api/product-price-history
├── site.api.ts                   # hisba-main /api/sites
└── check.api.ts                  # hisba-ai /v1/checks, /v1/meta (VITE_AI_API_URL)
```

Topic files match the `hisba-main` features. Every instance uses `VITE_BASE_API_URL` (which already ends with `/api`), so services write paths without `/api`: `brandApi.get('/brands')`. When `hisba-main` gets a new feature, add its `<topic>.api.ts` here and the same topic folder in `rest/service/` and `rest/query/`.

- `intercept.ts` exports `intercept(instance)`: it adds a request interceptor that reads the `token` cookie (`TOKEN_COOKIE`) and sends `Authorization: Bearer <token>`. All token handling (refresh, `401`) lives in this file only.
- One file per topic, named `<topic>.api.ts`, using the same topic names as `rest/`. Each creates an axios instance with its base URL from `.env` and exports it as `<topic>Api`:

  ```ts
  import axios from 'axios'
  import { intercept } from './intercept'

  export const productApi = intercept(
    axios.create({ baseURL: import.meta.env.VITE_BASE_API_URL }),
  )
  ```

- Endpoints without a token (login) export the plain `axios.create(...)` without `intercept()`.

## REST API (`rest/`)

All work with the REST API goes through `rest/`.

```
rest/
├── service/   # calls the endpoints
│   └── <topic>/<topic>.service.ts
└── query/     # TanStack Query hooks built on top of services
    └── <topic>/<topic>.query.ts
```

The layers call each other in one direction only:

```
component / page  →  query  →  service  →  api instance  →  endpoint
```

- **service** — plain async functions that send requests through the topic's instance from `api/` and return the data. A service file exports one object `<topic>Service`. No `axios` directly, no TanStack Query code.

  ```ts
  import { authApi } from '~/api/auth.api'
  import type { LoginRequest, LoginResponse } from '~/types/common'

  export const authService = {
    async login(body: LoginRequest): Promise<LoginResponse> {
      const { data } = await authApi.post<LoginResponse>('/auth/login', body)
      return data
    },
  }
  ```

- **query** — `useQuery` / `useMutation` hooks that call service functions. Type the error as `AxiosError<ApiError>`. Each query file exports one composable `use<Topic>Query()` that declares every hook inside and returns them:

  ```ts
  export function useAuthQuery() {
    const queryClient = useQueryClient()

    const useLoginMutation = () => useMutation<LoginResponse, AxiosError<ApiError>, LoginRequest>({
      mutationFn: authService.login,
    })

    return { useLoginMutation }
  }
  ```

  ```ts
  const { useLoginMutation } = useAuthQuery()
  const login = useLoginMutation()
  ```

- **Strict rule: everything TanStack Query lives in `rest/query/`.** `useQuery`, `useMutation`, `useQueryClient`, query keys, `invalidateQueries`, `setQueryData` are written only in `<topic>.query.ts` (plus the client setup in `plugins/vue-query.ts`). Pages, features, components and composables never import `@tanstack/vue-query`.
- Query keys start with the topic name: `['product', 'list', branchId]`.
- Hooks take inputs as `MaybeRefOrGetter`, put them in the query key, and use `enabled` to wait until required inputs exist.
- A mutation invalidates the queries it changes in its own `onSuccess` and returns the promise. Everything the invalidation needs must be in the mutation variables. Components keep only UI reactions (notify, close modal, reset form).
- Folders are split by **topic, not by role**. `service/` and `query/` always have the same topic folders; names are singular and kebab-case. No `owner/`/`admin/` folders.
- Request and response types go in `types/`.

## UI

- `nuxt.config.ts` registers `@nuxt/ui` and loads `assets/css/main.css`.
- `assets/css/main.css` imports Tailwind CSS and Nuxt UI. Global styles, theme tokens (`@theme static`), utilities (`@utility`) and dark-mode overrides (`.dark`) live here.
- `app.config.ts` sets the theme colors (`ui.colors`) and global Nuxt UI component overrides.
- `app.vue` wraps the app in `<UApp :locale>` (toasts, modals and tooltips need it) and sets `<html lang>`.
- Use Nuxt UI semantic classes (`bg-default`, `bg-muted`, `text-highlighted`, `text-muted`, `text-primary`…). No hex colors or raw Tailwind colors in components; change the look only through tokens in `main.css`.
- Color means something (primary for action, `success`/`warning`/`error` for state), never decoration.
- Style with Tailwind classes only. Do not add another UI or CSS library.
- Every clickable element shows `cursor-pointer` (set globally in `main.css` for buttons, menu items, options, tabs, etc.; do not remove that rule). Other clickable elements get it themselves — better, make them a real `<button>` or link.
- Notifications only through a `useNotify()` composable (wraps `useToast()`); never call `useToast()` in pages or components.
- In-page API error text through `useApiError().apiErrorMessage(error)`: the backend `message`, or `errors.network` when the backend did not answer.
### Charts

- Library: Apache ECharts. Import it only through `lib/echarts.ts` (register new chart types/components there, never import `echarts` in full). Charts live only in `base/chart/Base<Kind>Chart.vue`; pages and `features/` pass data through props.
- Charts render on the client only: `lib/echarts.ts` is loaded with a dynamic `import()` in `onMounted`; the chart resizes with a `ResizeObserver` and is disposed on unmount.
- Colors come from the `--hisba-chart-*` tokens, read by `useChartTheme(el)` (resolved to rgba, re-read when the color mode changes). Never write colors in chart options.
- Series colors follow the order of `series`, at most 6. Keep the order stable for an entity (for example sort marketplaces by id), so a filter never repaints the others. More than 6 → fold into "Other" or split the chart.
- One y-axis per chart. Two measures of different scale → two charts. `BaseBarChart` does this inside one panel: the bars on top, the `trend` series in its own grid below, both on the same dates with one shared crosshair and tooltip (never a second y-axis on the same plot).
- The chart lifecycle (lazy `import('~/lib/echarts')`, `init`, `setOption`, `ResizeObserver`, `dispose`) is `useEChart(container, option)`; every `Base*Chart` uses it. Animations follow `prefersReducedMotion()` (`utils/motion.ts`).
- Numbers and dates are formatted with `useNumberFormat()` (`formatInteger`, `formatSignedInteger`, `formatPercent` (takes 18.4 for 18,4 %), `formatSignedDecimal`, `formatShortDate`, `formatLongDate`); they return `null` for missing values. Backend `LocalDate` strings are parsed with `parseIsoDate()` (`utils/date.ts`), never `new Date('YYYY-MM-DD')` (that is UTC midnight and can shift the day).
- Every chart has a crosshair tooltip, a legend when there are 2+ series, `tabular-nums` numbers formatted with `Intl` in the current locale, and a `label` (its accessible name; `aria-label` cannot be a prop name, Vue treats it as a native attribute). Text from the backend (series names) is escaped with `escapeHtml` before going into tooltip HTML.
- Time series data: `ChartSeries` = `{ name, points: [isoTime, value | null][] }` (`types/base.ts`). `null` draws a gap.

### Visual style

Modern, dense, precise analytics UI (in the spirit of Linear, Vercel, Datadog).

- **Colors**: `primary` → the `hisba` palette (indigo, `hisba-500` = `#6366f1`), `neutral` → `zinc`. Defined in `@theme static` in `main.css`, wired in `app.config.ts`.
- **Dark palette**: `.dark` in `main.css` overrides Nuxt UI surfaces: `--ui-bg` `#0f1014`, `--ui-bg-muted` `#15161b`, `--ui-bg-elevated` `#191a20`, `--ui-bg-accented` `#22232a`, borders `#23242b` / `#1d1e24` / `#30313a`.
- **Surface tokens** (`main.css`, light / dark): `--hisba-page` (`#ffffff` pure white / `#000000` pure black, page background; panels and the sidebar stand out by their border, not by color), `--hisba-sidebar` (= `--hisba-page`: the sidebar and header share the page background, pure white / pure black, separated only by a border), `--hisba-panel` (`--ui-bg`, panels and stats), `--hisba-chart-1`…`6` (categorical series colors, validated for color blindness in both modes) and `--hisba-chart-text` / `-text-strong` / `-grid` / `-axis` / `-crosshair` / `-tooltip` / `-surface` (chart chrome), `--hisba-sidebar-hover`, `--hisba-sidebar-active` (primary tint), `--hisba-panel-ring`, `--hisba-panel-shadow`, `--hisba-card`, `--hisba-card-ring`, `--hisba-glass`, `--hisba-glass-edge`, `--hisba-brand-glow` (logo glow). Change the look only through these tokens. Shadow tokens that are used inside a `box-shadow` list (`--hisba-panel-shadow`, `--hisba-liquid-glow`…) are never `none`: `0 0 0 1px X, none` is invalid CSS and the browser drops the whole `box-shadow` (the border ring disappears). Give the light and dark value the same shape and use transparent colors to hide it (`0 1px 2px 0 rgb(0 0 0 / 0)`), so the theme switch interpolates smoothly.
- **Utilities**: `glass` (translucent blurred surface: header, mobile drawer, floating layers), `panel-surface` (solid panel: `BasePanel`, `BaseStat`), `card-surface` (lifted card inside a panel). Never glass on tables, charts, forms or long text.
- **Typography**: Inter (`@nuxt/fonts`, `cv11 ss01 ss03`). Use only the type scale from `main.css`: `text-display` (28, KPI numbers), `text-h1` (24, page titles), `text-h2` (18), `text-h3` (15, panel titles), `text-body` (14), `text-caption` (12), `text-overline` (11, uppercase group labels). No `text-sm`/`text-lg`/`text-[..px]`. Use `tabular-nums` for every number.
- **Smooth by default** (`main.css`): every interactive element (links, buttons, inputs, menu items, options, tabs, switches) and every `svg` transitions color, background, border, shadow, opacity and transform with `--hisba-ease` (`cubic-bezier(0.2, 0, 0, 1)`) over `--hisba-duration` (160 ms); slower moves use `--hisba-duration-slow` (280 ms). Do not add `transition-colors` / `duration-*` to these elements unless a case needs a different timing; use the `ease-smooth` utility when you write a custom transition. `html` has `scroll-behavior: smooth`.
- Theme switching cross-fades the whole UI: change the theme only through `useTheme().setTheme(value)` (`composables/useTheme.ts`). It uses the View Transitions API (`document.startViewTransition`): the browser snapshots the old screen, the theme class flips at once (with `theme-switching` on `<html>`, which turns off every CSS transition so nothing lags behind), and the old snapshot fades into the new one (`::view-transition-old/new(root)`, `--hisba-duration-slow`, `ease-in-out`). Borders, text, backgrounds and charts therefore change together. Browsers without the API fall back to the `theme-transition` class (per-element color transitions for `THEME_TRANSITION_MS`); with reduce motion on the theme switches instantly. Never set `useColorMode().preference` directly, and do not animate theme colors per element.
- **Liquid tabs**: `BaseTabs` has a liquid indicator. `pill`: a glass pill (`liquid-glass` utility + `--hisba-liquid-fill` / `--hisba-liquid-shadow`: primary tint, top highlight, ring, glow) behind the active label; `link`: a 2 px primary line with `--hisba-liquid-line-glow`. On every change the indicator slides with a spring (`--hisba-liquid-ease`, `--hisba-liquid-duration` 520 ms) and squishes once (`liquid-stretch` keyframes on `scale`). `LIQUID_DURATION_MS` (`constants/common/motion.ts`) must match `--hisba-liquid-duration`; the indicator classes are `TABS_LIQUID_INDICATOR` there. Active labels are `text-highlighted` (never `text-inverted` on our indicator).
- Content that appears with `v-if` (sidebar labels when it expands) uses the `fade-in` utility (fade + 4 px slide).
- With "reduce motion" on, all transitions, animations and smooth scrolling are turned off globally. Do not remove that rule.
- Scrollbars are hidden across the whole app (`main.css`); scrolling still works. Do not style scrollbars per component.
- Popovers, dropdowns, selects, tooltips and toasts are glass, set in `app.config.ts`; modal backdrops are a light blur.
- Base components now: `BaseButton`, `BaseDrawer`, `BaseTooltip`, `BaseDropdownMenu`, `BaseSkeleton`, `BasePageTitle` (title, description, `#actions`), `BasePanel` (title, description, `#actions`, body), `BaseStat` (label, value, icon, hint or `#hint` slot, loading), `BaseEmptyState` (icon, title, description), `BaseAvatar` (src, alt, size, square; initials fallback when the image is missing or fails), `BaseInput` (`v-model`, name, label, hint, help, type, inputmode, icon), `BaseForm` (generic zod `schema`, `state`, emits validated `submit` data), `BaseFileUpload` (`v-model` file, accept, label, description, icon), `BaseBadge` (label, color, variant, size, icon), `BaseAlert` (title, description, icon, color, `#actions`), `BaseTabs` (generic `v-model`, items `{ value, label }`, label, variant `pill` / `link`), `BaseBarChart` (bars, label, trend, trendUnit, height, loading, `#empty`), `BaseStepChart` (series, label, step, currency, height, loading, zoom, `#empty`). Props types in `types/base.ts`.

- **Dark mode**: every screen works in light and dark mode. Use `useColorMode()` (default "system"); never read the theme to pick colors in code, use semantic classes and `dark:` variants.

### Responsive design

Every page and component must work on phones, tablets, laptops and large monitors. Check every screen at 375, 768, 1024 and 1440 px, in light and dark mode.

- Mobile first: phone layout without a prefix, then `sm:`, `md:`, `lg:`, `xl:`.
- No horizontal page scroll. Use `min-w-0` on flex/grid children with text, `truncate` or wrapping for long values. Only tables may scroll sideways (in their own `overflow-x-auto` container).
- Grids wrap: `grid-cols-1 sm:grid-cols-2 xl:grid-cols-3`. Forms are one column on phones.
- Modals and slideovers fit a phone screen; long forms open as a full-height slideover.
- Touch targets at least 40 × 40 px; nothing reachable only by hover.
- Hide secondary parts on small screens (`hidden sm:block`) instead of squeezing.

## Languages (i18n)

The app is available in Uzbek (`uz`, default and base of all texts), Russian (`ru`) and English (`en`).

- **Config**: the `i18n` block in `nuxt.config.ts`. The language is not in the URL (`no_prefix`); the choice is saved in the `locale` cookie; first visit uses the browser language if supported, otherwise `uz`.
- **Messages**: `i18n/locales/uz.json`, `ru.json`, `en.json`. Keys grouped by area in camelCase: `auth.welcome`, `menu.products`. Shared groups: `common`, `base`, `errors`, `validation`, `roles`, `theme`, `menu`, `date`. Page texts go under the page name.
- **No user-visible text in templates, components, composables or constants.** Everything goes through `t('key')` / `$t('key')`.
- Variables: `{name}` in the message, `t('key', { name })`. Avoid plural forms.
- **Adding a text**: add the key to all three files in the same change, Uzbek first, then run `npm run i18n:check` (fails on missing keys, differing `{variables}`, empty messages, or unknown keys used in code). Keys built at runtime need their prefix in `DYNAMIC_PREFIXES` in `scripts/check-i18n.mjs`.
- Outside components (validation schemas, helpers) take the translate function as an argument (`Translate` type) instead of importing `useI18n`.
- **Adding a language**: add `i18n/locales/<code>.json`, add it to `locales` in `nuxt.config.ts`, add the code to `LocaleCode` in `types/common.ts`. Nuxt UI must have the same language in `@nuxt/ui/locale`.

## Deployment

- `Dockerfile`: three stages (`deps` → `build` → `runtime`) on `node:24-alpine`. `VITE_*` variables are passed as build args, because Vite inlines them at build time. The runtime runs `.output/server/index.mjs` on port 3000 as the `node` user.
- `.dockerignore` keeps `node_modules`, build outputs, `.env` and git files out of the image.

## Dependency notes

- `package.json` has an `overrides` entry that forces `esbuild` `^0.28.2` under `fontless` (pulled in by `@nuxt/ui`), for advisory GHSA-g7r4-m6w7-qqqr. Remove it once `@nuxt/ui` ships a patched `fontless`.
- Do not run `npm audit fix --force`: it downgrades `nuxt` to v3.
- `typescript` is pinned to `~6.0.3`. TypeScript 7 does not ship the compiler API that `vue-tsc` needs. Do not upgrade until `vue-tsc` supports it.

## Rules

- Every page is a folder with `index.vue` (see Pages).
- Every modal is `BaseModalCenter` or `BaseModalSide` (see Modals).
- Base components everywhere; Nuxt UI only inside `base/`.
- Icons are our own SVG components in `components/icons/`.
- Everything TanStack Query lives in `rest/query/`.
- Types in `types/`, constants in `constants/`, validation in `validate/` — never inside `.vue` files.
- Components use `<script setup lang="ts">`.
- Every page and component is responsive and works in light and dark mode.
- **No code comments.** Make the code clear through names instead. Write a comment only where the user explicitly asks for one.
- Empty folders keep a `.gitkeep`. Delete it once a file is added to the folder.
- Write this file in English only.
