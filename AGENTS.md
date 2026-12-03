# AGENTS.md — Hisba ERP (frontend)

This is the main guide for the project. The project is built according to the rules written here. When a new decision is made, add it to this file.

## About the project

Hisba is a diagnostics and analytics platform for online marketplaces. It tracks products on marketplaces, stores their history (prices and other changes) and shows it with charts and diagrams. The app works with large amounts of data, so charts, dense tables and fast, precise UI are the core of every screen.

Services:

| Service | Role |
|---|---|
| `hisba-crawler` (`../hisba-crawler`) | Scrapes marketplaces and sends data to `hisba-main` through Kafka. The frontend never talks to it |
| `hisba-main` (`../hisba-main`, Spring Boot) | The backend this frontend uses. Features now: `auth`, `user` (with `/employees`), `brand`, `product`, `productpricehistory`, `site`, `promotion`, `fakediscount`. Errors are RFC 9457 `ProblemDetail` (`{ title, status, detail }`, `detail` in English). Read its `AGENTS.md` and Swagger before adding an endpoint |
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

- **Scrolling (strict rule)**: only the main content scrolls; the sidebar never moves. `html` and `body` are `height: 100%; overflow: hidden` (`main.css`), so the document itself can never scroll, whatever a teleport, toast or dev tool adds to `<body>`. `layouts/default.vue` is a viewport shell: `flex h-dvh overflow-hidden`; the sidebar `<aside>` is a plain full-height column (not `sticky`); the right column is the one scroll container (`app-scroll` utility: `100dvh`, `overflow-y: auto`, no horizontal overflow, `overscroll-behavior: contain`, smooth scroll except with reduced motion), holding the sticky glass header and `<main>`. On every path change the layout scrolls that container back to the top (query changes such as tabs keep the position). `layouts/auth.vue` is its own `app-scroll` container. Never add `min-h-dvh` page wrappers or scroll on `window`; anything that needs the scroll position uses the layout container.
- **Brand** (`common/Brand.vue`, `<CommonBrand :icon-only>`): the logo images from `public/images/`, paths in `constants/common/brand.ts`. The icon is the same in light and dark mode: `hisba-icon.svg` (`BRAND_ICON`, lime tile with a black "h" and a dot at its top right). The wordmark swaps by mode with `dark:hidden` / `hidden dark:block`: black `hisba-logo-qora-shaffof.png` in light, white `hisba-logo-oq-shaffof.png` in dark. The icon is a `size-8` tile with `rounded-[9px]` and a thin ring; the wordmark is `h-7` next to it. Collapsed sidebar shows only the icon. The images have `alt=""`; the link carries `aria-label="Hisba"`. Never redraw the logo in SVG or text. The favicon (`app.vue`, `image/svg+xml`) is the same `hisba-icon.svg` (`BRAND_FAVICON`), and page titles use the template `<title> · Hisba`.
- **Sidebar** (`common/Sidebar.vue` + `common/SidebarMenu.vue`): brand, menu groups, and a status row at the bottom. Desktop (`lg`+): a fixed column, `w-64`, or `w-18` collapsed (icons only, names in a right tooltip). The collapsed state is the `sidebarCollapsed` cookie (`SIDEBAR_COLLAPSED_COOKIE`), so SSR renders it right. Phones and tablets: hidden; the header's menu button opens the same sidebar in `BaseDrawer` (glass), which closes on navigation.
- **Header** (`common/Header.vue`): sticky transparent bar (`glass-clear`: page color at 40% with a light `backdrop-blur-md`, token `--hisba-glass-clear`), the content stays visible under it, `h-14`: menu button (below `lg`) or collapse button (`lg`+), breadcrumb "Hisba / Section / Page" (from `useNavigation`; "Hisba" from `md`, section from `sm`), a `right` slot for page actions, then `<CommonLocaleSwitch />` and `<CommonThemeToggle />`.
- **Menu** (`MENU` in `constants/common/menu.ts`): a list of `MenuGroup` (`labelKey`, `items`). An item is a `MenuLink` (`labelKey`, `icon`, `to`) or a `MenuSection` (`labelKey`, `icon`, `children`, one level deep). A section opens by itself when it holds the current page, animates with `grid-template-rows`, and its closed pages are `inert`. A link is active on its path and sub-paths. A link is `min-h-10 rounded-[10px] px-3 py-2.5 gap-3`, icon `size-4.5 stroke-[1.8]` in the text color, label `font-medium text-toned`; groups are `space-y-5`, links `space-y-0.5`, group labels `text-overline text-muted uppercase`. The active link gets `bg-(--hisba-sidebar-active)`, `font-semibold text-highlighted`, and a primary icon. No colored bar on the left edge.
- **Role-only items**: a `MenuLink` or `MenuSection` may carry `roles` (`UserRole[]`). `useNavigation` hides an item when the signed-in user has none of them (`useRoleAccess().hasRole`) and drops a group that ends up empty, so sidebar and breadcrumb never show a page the user cannot open. Use the same role constant for the menu item and for the page (`definePageMeta({ roles })`).
- **Backend-driven sections**: a `MenuSection` with `dynamicChildren: '<key>'` (`MenuDynamicKey` in `types/common.ts`) gets its pages from the server. The layout runs the query and writes `{ status, links }` with `useMenuChildren().setMenuChildren(key, …)` (shared `useState`); `useNavigation` merges them, so sidebar and breadcrumb both see them. Common components never call the query themselves. While loading the section shows `SIDEBAR_SECTION_SKELETON_ROWS` skeleton rows, then the links, or a muted "empty" / "could not load" row. In the collapsed sidebar a section is an icon button that opens its pages in a `BaseDropdownMenu` on the right. Marketplace'lar is the first one: `useSiteListQuery()` → `MARKETPLACES_PATH/<id>` links. A dynamic link may carry `imageUrl` (the site `logoUrl`): it shows as a small square `BaseAvatar` before the label and as the item avatar in the collapsed dropdown; a missing or broken image falls back to initials.
- **State**: `useSidebar()` (`collapsed` cookie, `mobileOpen` shared state, `toggleCollapsed`), `useNavigation()` (translated `groups`, `current`, `currentSection`, `home`). Sidebar and header both read `useNavigation`, so they always agree.
- `/` redirects to `HOME_PATH` (`/dashboard`, `constants/common/layout.ts`).

Current menu:

| Group | Pages |
|---|---|
| Radar | Dashboard (`/dashboard`), Aksiyalar (`/promotions`), Marketplace'lar (section, children from the backend: `/marketplaces/<site.id>`), Aksiya tekshiruvi (`/promotion-check`), Raqobatchilar (`/competitors`) |
| Nazorat | Soxta chegirmalar (`/fake-discounts`, `EMPLOYEE` and `ADMIN`), Xodimlar (`/employees`, `ADMIN` only). Hidden for everyone else |

## Authentication

Signing in is **optional**: every page works for guests. On the backend only `/api/users/**` needs a token.

- **Backend** (`hisba-main` `/api/auth`, all public): `register` (`{ email, password, fullName }` → `202 RegistrationResponse`; a 6-digit code is e-mailed; Gmail only by default) → `register/verify` (`{ email, code }` → `201 AuthTokenResponse`, the user is logged in), `register/resend`, `login` → `AuthTokenResponse`, `refresh` (rotating: every call returns a new access **and** refresh token), `logout` (revokes the refresh token). Access token: JWT, 15 min. Refresh token: 30 days. Roles `CITIZEN` (self-registered), `EMPLOYEE` (Competition Committee employee, created by the admin) and `ADMIN` (super admin, from the backend bootstrap). `/api/fake-discounts/**` needs `EMPLOYEE` or `ADMIN`, `/api/employees/**` needs `ADMIN`. A public endpoint called with an expired token answers `401`, so stale tokens must never be sent.
- **Session** (`composables/useAuth.ts`): `useState` (`AUTH_SESSION_STATE`) is the source of truth, persisted in one cookie `authSession` (`AUTH_SESSION_COOKIE`: `{ accessToken, accessTokenExpiresAt, refreshToken, user }`, expires with the refresh token, `sameSite: lax`), so SSR renders the right header. `useAuth()` → `user`, `isAuthenticated`, `setSession(response)`, `clearSession()`, `accessToken()` (`null` once it is within `ACCESS_TOKEN_EXPIRY_MARGIN_MS` of expiry), `refreshToken()`. Never read tokens through a fresh `useCookie`: Nuxt writes cookies in a watcher, so a read right after a write is stale. `useAuth` reads the cookie with a plain `useCookie` in setup; on the **server** `nuxtApp.runWithContext` returns a Promise, so code that needs the Nuxt context outside setup (the interceptor) must `await` it.
- **Token handling** (`api/intercept.ts`, the only place): the request interceptor sends `Authorization: Bearer` with a valid access token; on the client, when the access token is missing or expired but a refresh token exists, it refreshes first. On a `401` for a request that carried a token it refreshes once and retries; if the refresh fails it clears the session and retries **without** a token. Refreshes are single-flight (`pendingRefresh`); the server never refreshes. `api/auth.api.ts` is a plain axios instance (no interceptor), used by `rest/service/auth` and by the interceptor for `/auth/refresh`.
- **Queries** (`rest/query/auth/auth.query.ts`): `useLoginMutation` and `useVerifyRegistrationMutation` call `setSession` in `onSuccess`; `useLogoutMutation` calls `clearSession` in `onSettled` (logout works even when the backend fails). Login, verify and logout also remove the cached role-only queries (`employee`, `fake-discount`), so the next user never sees the previous one's data; add every new role-only topic there. Register and resend only return `RegistrationResponse`.
- **Pages**: `/login` (`LOGIN_PATH`) and `/register` (`REGISTER_PATH`) use `layouts/auth.vue` (brand linking home, locale and theme switch, a centered `CommonAuthCard`, "continue without an account" link) and the `guest` middleware (signed-in users go to `HOME_PATH`). Both read `?redirect=` (`AUTH_REDIRECT_QUERY`, made safe by `safeRedirectPath` in `utils/redirect.ts`) and go there after success; the links between them keep the query. `/register` has two steps owned by the page (`registration` state): `features/register/RegisterForm.vue` → `RegisterVerify.vue` (`BasePinInput` that submits on the 6th digit, code expiry time, resend button with a countdown to `resendAvailableAt`, "change email" goes back and keeps the e-mail). Login is `features/login/LoginForm.vue`. Forms call `mutate(..., { onSuccess })` and show errors in a `BaseAlert`.
- **Role pages**: a page that needs a role sets `definePageMeta({ roles: <CONSTANT> })` (`FAKE_DISCOUNT_ROLES`, `EMPLOYEE_MANAGER_ROLES` in `constants/common/auth.ts`; `PageMeta.roles` is typed in `types/router.d.ts`). The global `middleware/role.global.ts` sends a guest to `/login?redirect=<path>` and a signed-in user without the role to `HOME_PATH`. `layouts/default.vue` watches the access of the current page and leaves it the moment it is lost (logout, session cleared). The backend still checks the role; the UI only hides what the user cannot use. `403` maps to `errors.forbidden`.
- **Errors**: `useApiError().apiErrorMessageByStatus(error, keys)` maps an HTTP status to a translation (`LOGIN_ERROR_KEYS` in `constants/login.ts`, `REGISTER_ERROR_KEYS` / `VERIFY_ERROR_KEYS` in `constants/register.ts`, shape `{ 409: { messageKey } }`) and otherwise falls back to `apiErrorMessage`.
- **Header**: guests see only a "Kirish" button (primary soft: indigo tint, no icon) linking to `/login?redirect=<current path>`; registration is reached from the login page. Signed-in users see only `CommonUserMenu` (the separate locale and theme buttons are hidden). It follows the `talimet-erp` user menu: the trigger is a plain `<button>` with the avatar initials and, from `sm`, the name over the role label and a chevron that turns on `data-state=open`. It opens a wide `BaseDropdownMenu` (`wide` → `w-64`): a `#user` label slot (avatar, name, e-mail, role), then "Mavzu" (`IconPalette`, submenu with the theme options as checkboxes through `useTheme().setTheme`) and "Til" (`IconLanguages`, submenu with the languages as checkboxes through `setLocale`), then "Chiqish" (error color). Guests still get `CommonLocaleSwitch` and `CommonThemeToggle` in the header. The menu emits `logout`, `CommonHeader` re-emits it, and `layouts/default.vue` runs the logout mutation (common components never call queries).
- Auth constants (paths, cookie, password 8–72 characters and ≤ 72 UTF-8 bytes, code length 6, roles) live in `constants/common/auth.ts`; API types in `types/auth.ts`; zod schemas in `validate/login.ts` and `validate/register.ts`.

## AI chat

A floating assistant on every page of the default layout. It answers questions about one promotion at a time through `hisba-ai` `POST /v1/promotions/{promotionId}/explain` (body `{ question? }`; without a question it explains the result; response `PromotionExplanation`: `answer` (ready Uzbek/Russian text with bullet lines), `answerSource` `ai` / `template` (the model was unavailable, a fixed text was used; the request still succeeds), `verdict`, `title`; errors `{ error, detail }`, `promotion_not_found` → 404). The promotion id is the `id` from hisba-main `/api/promotions`, so hisba-ai must read the same hisba-main (`HISBA_HISBA_MAIN__BASE_URL`).

- **Launcher** (`common/AiChat.vue`): a round `size-14` button with the brand icon, `fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-40`; it opens the panel and is removed while the panel is open (the panel takes its place); closing the panel (X or Escape) brings it back and moves focus to it.
- **Panel** (`common/AiChatPanel.vue`, solid `panel-surface`, never glass because it holds long text): full screen on phones (`inset-2`), from `sm` a `28rem` × `min(42rem, 100dvh − 3rem)` window in the launcher's corner (`right-6 bottom-6`); fade + slide transition, Escape closes. Header (brand icon, "Hisba AI", subtitle, "new conversation" and close icon buttons), a context bar for the chosen promotion (image, name, marketplace, price, discount badge), the message list (scrolls to the newest message; `aria-live`), quick-question chips (`AI_CHAT_SUGGESTIONS`) after the first answer until the user asks something, and the composer (`BaseInput` + send button; disabled without a promotion or while an answer is pending; questions are cut to `AI_QUESTION_MAX_LENGTH` 500). Without a promotion it shows a welcome message with a link to `PROMOTIONS_PATH`.
- **Full information first, then the conclusion**: the model's answer is short, so for the general explanation (a request without a question) the frontend writes the facts itself from the response (`promotion` and `check`), stored on the message as `details` (`AiChatDetails`) and rendered by `common/AiChatDetails.vue`: an "Aksiya haqida" section of full sentences (`aiChat.details.*`: where and since when it is on sale; the start price, the shown old price and the advertised discount; the latest price; the 30-day window with min / max / average and how many observations were in stock; the 120-day min / max; which old price the rule requires and the real saving), then "Tekshiruv natijalari" (the backend rule messages with a status icon from `AI_CHAT_RULE_STYLES`, `skipped` rules left out; shown only when `answerSource` is `ai`, because the `template` answer already lists the rules as "•" lines), then "AI xulosasi" with the verdict badge and the model's answer. Such a bubble takes the full panel width. Follow-up questions show only the answer. Uzbek suffixes are written onto the value (`{date}dan`, `{min}dan {max}gacha`).
- **Typing effect (like ChatGPT)**: the API is not streamed, so the frontend reveals a finished answer letter by letter. `useTypewriter(total, enabled, onDone)` (`requestAnimationFrame`; speed `max(AI_TYPEWRITER_MIN_CHARS_PER_SECOND, total / AI_TYPEWRITER_MAX_DURATION_MS)`, so a long answer still ends within about 6 s; instant with reduced motion) gives a character budget for the whole message: first the "Aksiya haqida" sentences, then the rule lines, then the conclusion (its heading and verdict badge appear when the answer starts). The text builder is `useAiChatDetailsText(details, includeRules)` (paragraphs, rule lines, total length); `AiChatDetails` only slices them by `budget`. A blinking `typing-caret` (`main.css` utility, primary color) sits at the end of the line being written. When typing ends, `useAiChat().markTyped(id)` sets `typed`, so reopening the chat never types an answer again. The panel follows the growing text with a `ResizeObserver` while the user is within `AI_CHAT_STICK_TO_BOTTOM_PX` of the bottom; scrolling up stops it, a new message scrolls down again.
- **Messages** (`common/AiChatMessage.vue`): user messages on the right in a primary tint; assistant messages on the left with the brand icon, a verdict badge (`title`, color from `AI_CHAT_VERDICT_STYLES`), the answer (`whitespace-pre-line`), a note when `answerSource` is `template`; pending = three bouncing dots; error = translated text (`AI_CHAT_ERROR_KEYS`, otherwise `aiChat.errors.unavailable`) and a retry button.
- **State** (`composables/useAiChat.ts`, shared `useState` `AI_CHAT_STATE`, not persisted): `isOpen`, `promotion` (`AiChatPromotion`), `messages`, `busy`; actions `open` / `close` / `toggle`, `askAboutPromotion(promotion)` (sets the context, starts a new conversation, opens the panel and asks for the general explanation), `ask(question)`, `retry(messageId)`, `reset`. Every answer request is put in `request`; **`layouts/default.vue` owns the API call**: it watches `request`, takes it (`takeRequest`), runs `useExplainPromotionMutation` (`rest/query/explanation`) and writes the result back with `resolve` / `fail`. Common components never call queries.
- **Entry points**: the "AI batafsil" button (`IconSparkles`, primary soft, 40 px high) in the actions column of every `PromotionsTable` row calls `askAboutPromotion` with the row's data, next to the external link.
- API: `api/explanation.api.ts` is a plain axios instance on `VITE_AI_API_URL` (no interceptor: hisba-main tokens are not sent to hisba-ai). Types in `types/explanation.ts` (API) and `types/ai-chat.ts` (chat state and props), constants in `constants/common/ai-chat.ts`, texts under `aiChat.*`.

## Pages built

| Page | What it shows | Data |
|---|---|---|
| `dashboard/` | `BasePageTitle`; KPI row (`features/dashboard/DashboardStats.vue`: tracked products, marketplaces, brands, price changes in the last 24 h with up/down counts in the hint) as `BaseStat`, fed by the page through the `overview` prop (skeleton while loading, `BaseAlert` with `dashboard.loadError` on error); `features/dashboard/DashboardPromotionRanking.vue` ("Top aksiyachilar": marketplaces by `rank`, each row a link to `/marketplaces/<siteId>` with rank tile (rank 1 in primary tint), logo `BaseAvatar`, share-on-sale meter with `onSale / priced` counts, average discount; sites with no products on sale are dimmed; skeleton rows `DASHBOARD_RANKING_SKELETON_ROWS`). Definitions in `constants/dashboard.ts`, types in `types/dashboard.ts` | KPI row: `GET /sites/overview` → `SitesOverview` (`{ products, sites, brands, priceChanges: { total, up, down, from, to }, promotionRanking: SitePromotionRank[] }`, `useSiteOverviewQuery()`, types in `types/site.ts`) |
| `promotions/` | Active promotions as a **table** (one promotion per row, never cards side by side). `BasePageTitle` with a total count `BaseBadge` in `#actions`; one `BasePanel` with `PromotionsToolbar` (debounced search `PROMOTIONS_SEARCH_DEBOUNCE_MS`, marketplace `BaseSelect` (sites sorted by id, "all" = `PROMOTIONS_ALL_SITES`), minimum discount `BaseSelect` (any / 10 / 30 / 50 %), sort `BaseSelect` (`PROMOTIONS_SORT_OPTIONS`)), `PromotionsTable` (a `BaseTable`, columns in `PROMOTIONS_TABLE_COLUMNS`: product (square image, name, brand · category, an availability badge when not in stock), marketplace logo + name, price with the old price struck through, a success discount badge and "since <date>", actions: an "AI batafsil" button that opens the AI chat about this promotion (see AI chat) and an external link to the product page), and a footer with "first–last / total" and `BasePagination` when there is more than one page. Filters and page live in the URL (`?q=&site=&discount=&sort=&page=`, 1-based page, defaults left out); changing a filter resets the page. The previous page stays dimmed while the next one loads (`keepPreviousData`); first load shows `PROMOTIONS_SKELETON_ROWS` skeleton rows; error and empty / no-results states are `plain` `BaseEmptyState` inside the panel. Definitions in `constants/promotions.ts`, page types in `types/promotions.ts` | `GET /promotions?siteId&q&minDiscount&sort&page&size` → `PromotionPage` (`{ items: Promotion[], page, size, totalElements, totalPages }`, 0-based page, `PROMOTIONS_PAGE_SIZE` 20); `usePromotionPageQuery(params)` in `rest/query/promotion`; API types in `types/promotion.ts` (prices are numbers). `GET /promotions/{id}` (details with price history) is not used yet |
| `fake-discounts/` | Competition Committee work queue (`EMPLOYEE`, `ADMIN`). `BasePageTitle` with a count badge; one `BasePanel` with `FakeDiscountsToolbar` (status `BaseTabs`: Yangi (default) / Ko'rib chiqilgan / Hammasi; marketplace and type `BaseSelect`), `FakeDiscountsTable` (a `selectable` `BaseTable`, columns in `FAKE_DISCOUNTS_TABLE_COLUMNS`: product image and name with type badges, marketplace, promo price with the claimed old price struck through, claimed discount badge with the real discount under it (`formatDiscount`; error color when the real discount is 0 or a price rise), status badge and last detection date; clicking a row or pressing Enter on it opens the case), pagination footer. Filters, page and the open case live in the URL (`?status=&site=&type=&page=&case=<id>`). Opening a row opens a `BaseModalSide` (`lg`) with `FakeDiscountDetails` (product, status and type badges, 4 key tiles: promo price, claimed discount, real discount against the 30-day low, 30-day price range; "Nima aniqlandi" alerts per type with full sentences from the evidence; "Kuzatuv" facts; review info when reviewed) and, for `NEW` cases, `FakeDiscountReviewForm` (optional note ≤ 2000, a "Xabar yuborish" button (`IconSend`, primary soft) that sends the warning to the seller through `POST /fake-discounts/{id}/warning` (`useSendFakeDiscountWarningMutation`; the form emits `warned` and the page shows a success toast with the send time, the modal stays open so the employee can mark the case reviewed next; `503` → `fakeDiscounts.warning.unavailable`; the button first opens a `BaseModalCenter` confirmation ("Yuborish"), errors show inside it; while a request runs both actions are disabled, and after a successful send the button turns into a disabled "Yuborildi" until the modal closes, so it cannot be sent twice in a row; the backend itself allows sending again later), "Ko'rib chiqildi"; dirty note asks before closing; `409` → already reviewed). The detail query uses the row from the list cache as placeholder. Definitions in `constants/fake-discounts.ts`, page types in `types/fake-discounts.ts`, schema in `validate/fake-discounts.ts` | `GET /fake-discounts?status&siteId&type&page&size` → `FakeDiscountPage` (newest `lastDetectedAt` first), `GET /fake-discounts/{id}`, `POST /fake-discounts/{id}/review` (`{ note? }`), `POST /fake-discounts/{id}/warning` (no body → `202` `{ messageId, fakeDiscountId, topic, sentAt }`; publishes the case with all promotion data to the Kafka topic `warning-promotion`). API types in `types/fake-discount.ts`. `types[]` can hold both `PRICE_RAISED_BEFORE_DISCOUNT` and `INFLATED_OLD_PRICE` |
| `employees/` | Employee accounts, super admin only. `BasePageTitle` with a count badge and "Xodim qo'shish"; one `BasePanel` with `EmployeesToolbar` (debounced search, status `BaseSelect` all / active / inactive), `EmployeesTable` (a `BaseTable`, columns in `EMPLOYEE_TABLE_COLUMNS`: employee (initials avatar + name), e-mail, status badge, added date, a row actions menu: one 40 px ghost `IconEllipsisVertical` button (`BaseDropdownMenu`, aria-label `employees.actionsFor`) with "Tahrirlash" (`IconPencil`) and "Faolsizlantirish" (`IconUserX`, error color, disabled for an inactive employee); inactive people are dimmed; empty and error states in the table) and pagination. `?q=&status=&page=` in the URL. Create and edit open `BaseModalSide` with `features/employees/CreateOrUpdate.vue` (name, e-mail, password; on edit the password is optional and an "active" `BaseSwitch` appears). Deactivate opens `BaseModalCenter` with `EmployeeDeactivate` (explains that sessions end and the account is kept). Definitions in `constants/employees.ts`, page types in `types/employees.ts`, schema in `validate/employees.ts` | `GET /employees?q&enabled&page&size` → `{ items: Employee[], … }`, `POST /employees` (`{ email, password, fullName }`), `PUT /employees/{id}` (`{ email, fullName, enabled, password? }`; a new password or `enabled: false` ends the sessions), `DELETE /employees/{id}` (deactivates). API types in `types/employee.ts`; `409` = e-mail taken |
| `competitors/` | `BasePageTitle` + `<CommonComingSoon :icon>` (placeholder "coming soon" empty state). Texts under `<page>.title` / `<page>.description` | None yet |
| `promotion-check/` | Promotion honesty check. Mode `BaseTabs` (Rasm / Havola yoki QR, `?mode=link`) above a two-column grid (`lg:grid-cols-2`, one column on phones): left `PromotionCheckForm` (`BaseFileUpload` with full image preview, type/size checked against `/v1/meta`, or a link `BaseForm`), right `PromotionCheckConclusion` ("AI xulosasi" panel: empty state → pulsing "analyzing" skeleton while a photo/link check runs → error `BaseAlert` → verdict tile and badges, backend `title` and `summary`, the prices the AI read from `claim` (old price struck through, promo price, discount) and the check time; dimmed while a manual re-check runs). The page owns the mutations and the latest report; under the grid `PromotionCheckReport` shows a review alert + price correction form (`PromotionCheckClaimForm`, not for `code` source), candidates for `ambiguous_product` (`PromotionCheckCandidates`), 5 `BaseStat` (`PromotionCheckAnalysis`), price history `BaseStepChart` with the 30-day lowest price over its window (`PromotionCheckHistory`), product card and rules list. Choosing a candidate or correcting prices calls `/v1/checks/manual`. Verdict, rule and error codes map to translated labels in `constants/promotion-check.ts`; backend `title`/`summary`/rule `message` are Uzbek and shown as they are. Types in `types/check.ts` (API) and `types/promotion-check.ts`, zod schemas in `validate/promotion-check.ts` | `hisba-ai`: `POST /v1/checks/photo` (multipart `image`), `POST /v1/checks/code` (`{ text }`), `POST /v1/checks/manual`, `GET /v1/meta` |
| `marketplaces/[id]/` | One shared page for every marketplace. Finds the site by `id` in `useSiteListQuery()` (same cached query as the sidebar); skeleton while loading, `BaseEmptyState` on error or unknown id. Then `MarketplaceHeader` (logo as a square `BaseAvatar` + name), section `BaseTabs` (`variant="link"`: Umumiy, Aksiyalar, Brendlar) and, under them, a left-aligned period `BaseTabs` (7 / 30 / 90 days → `lastDaysRange()` → `from`/`to`, used by every tab). Period and tab live in the URL query (`?period=7&tab=brands`, defaults are left out); switching tabs keeps only `MARKETPLACE_SHARED_QUERY_KEYS` (period) and drops the other tab's filters. **Umumiy**: `MarketplaceOverview` runs the dashboard query (keeps the previous data dimmed while a new period loads) and renders `MarketplaceStats` (6 `BaseStat` with `#hint`) and `MarketplacePromotionChart` (`BaseBarChart`: products on sale per day, average discount % as the trend plot). **Aksiyalar**: `MarketplacePromotions` (a `BasePanel` with a count badge) owns its URL filters (`?q=&status=&brand=&discount=&sort=&page=`, `queryText` from `utils/query.ts`): `MarketplacePromotionsToolbar` (debounced search, status all / active / ended, brand `BaseSelect` from `/sites/{id}/brands` sorted by name, minimum discount, sort), `MarketplacePromotionsTable` (`BaseTable` `36rem` high: product, price with old price, discount badge, status badge (Faol / Tugagan) with "since <date>" or "<start> – <end>", "AI batafsil" + external link) and pagination. **Brendlar**: `MarketplaceBrands` (`BasePanel` with a count badge): local search by name and a sort `BaseSelect` (`?sort=`; products, on sale, discount, price changes, new promotions; nulls last, then by name), `MarketplaceBrandsTable` (`selectable` `BaseTable`: brand avatar + name, products with "+N new", on sale count + share meter, average discount badge, price changes with up/down, promotions started, out of stock). Clicking a brand opens the Aksiyalar tab filtered by that brand (`?tab=promotions&brand=<id>`). Definitions in `constants/marketplaces.ts`, types in `types/marketplaces.ts` | `GET /sites` → `Site[]` (`{ id, name, logoUrl }`); `GET /sites/{siteId}/dashboard?from&to` → `SiteDashboard` (summary cards + `promotions[]` per day); `GET /sites/{siteId}/promotions?from&to&status&brandId&q&minDiscount&sort&page&size` → `PromotionPage` (promotions running in the period, `status` `ACTIVE` / `ENDED`, `endedAt`); `GET /sites/{siteId}/brands` → `SiteBrand[]`; `GET /sites/{siteId}/brands/stats?from&to` → `SiteBrandStatsResponse` (`brands[]`, most products first). Queries `useSiteDashboardQuery`, `useSitePromotionPageQuery`, `useSiteBrandListQuery`, `useSiteBrandStatsQuery`. Types in `types/site.ts`, every number nullable, `—` when null |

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

Write a type in `types/` **before** the `.vue` file that imports it. The dev server's Vue SFC compiler caches imported type files: a component created before its props type exists fails with "Unresolvable type reference" until the component file is saved again. When removing a component, go the other way: delete the `.vue` file and its imports first, then its types (removing the type first makes the dev server recompile the still-existing file and the error overlay keeps the error; `touch nuxt.config.ts` restarts the dev server and clears it). After changing a props type, re-save the components that use it and check the module on the running dev server (`curl http://localhost:8000/_nuxt/<path>.vue`).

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
  | Select | `base/select/BaseSelect.vue` | `USelect` (generic string `v-model`, items `{ value, label }`, `label` as the accessible name, optional icon) / `USelectMenu` |
  | Date | `base/date/BaseDatePicker.vue` | `UCalendar` in a `UPopover` |
  | Checkbox, switch, radio | `base/checkbox/BaseCheckbox.vue`, `base/switch/BaseSwitch.vue`, `base/radio/BaseRadioGroup.vue` | `UCheckbox`, `USwitch`, `URadioGroup` |
  | Table | `base/table/BaseTable.vue` | `UTable` (generic `data`, `columns` `{ key, label, align, class, hideLabel }`, `label`, `loading` → skeleton rows inside the table, `dimmed` while the next page loads; fixed `height` (default `TABLE_DEFAULT_HEIGHT` 24rem, `constants/common/table.ts`): the rows scroll inside under a sticky header, the page never grows with the data; never scrolls sideways: `table-fixed` at the container width, long text truncates, and columns that do not fit a phone get `visibleFrom` (`sm` / `md` / `lg` / `xl`, classes in `TABLE_VISIBLE_FROM_CLASS`) so they appear only from that width; cells through `#<key>-cell="{ row }"` slots, `#empty` for empty and error states; rounded bordered frame, never scrolls sideways) |
  | Form | `base/form/BaseForm.vue`, `BaseFormField.vue` | `UForm`, `UFormField` |
  | Modal | `base/modal/BaseModalCenter.vue`, `BaseModalSide.vue` | `UModal`, `USlideover` |
  | Tooltip, dropdown, popover | `base/tooltip/BaseTooltip.vue`, `base/dropdown/BaseDropdownMenu.vue`, `base/popover/BasePopover.vue` | `UTooltip`, `UDropdownMenu`, `UPopover` |
  | Step line chart | `base/chart/BaseStepChart.vue` | ECharts `line` with `step` |
  | Daily bar chart (+ trend plot) | `base/chart/BaseBarChart.vue` | ECharts `bar` (+ `line` in a second grid) |
  | Tabs, segmented control | `base/tabs/BaseTabs.vue` | `UTabs` (`content: false`, `pill` / `link`) |
  | File upload | `base/upload/BaseFileUpload.vue` | `UFileUpload` (single file, `v-model` file or `null`; fixed `h-72 sm:h-80`, `position="inside"`: a chosen image fills the dropzone with `object-contain`, a glass bar over its bottom shows name, size (`Intl` kB/MB, `constants/common/upload.ts`) and 40 px change / remove icon buttons; clicking or dropping a new file replaces it; the object URL is revoked on change) |
  | Badge | `base/badge/BaseBadge.vue` | `UBadge` |
  | Pagination | `base/pagination/BasePagination.vue` | `UPagination` (`v-model:page` 1-based, `total`, `pageSize`; 40 px items, active page primary soft) |
  | Textarea | `base/input/BaseTextarea.vue` | `UFormField` + `UTextarea` (`v-model`, name, label, help, rows, maxlength) |
  | Password input, code input | `base/input/BasePasswordInput.vue`, `base/input/BasePinInput.vue` | `UFormField` + `UInput` with a show/hide button; `UFormField` + `UPinInput` (`otp`, `v-model` string, emits `complete`) |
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
| `VITE_AI_API_URL` | Base URL of `hisba-ai`, without a path (`http://localhost:9091` locally now); services write `/v1/...` paths |

Dev server: `npm run dev` runs on port `8000` (`--port 8000` in the `dev` script and `devServer.port` in `nuxt.config.ts`), host `0.0.0.0`, so it is reachable from other devices on the local network at `http://<your-ip>:8000`. Do not use port `6000`: browsers block it (`ERR_UNSAFE_PORT`) and Nuxt silently falls back to `3000`. `hisba-main` must allow this origin in its CORS config.

## API instances (`api/`)

`api/` holds the axios instances. Services in `rest/service/` send their requests through them.

```
api/
├── intercept.ts      # token interceptor + refresh (see Authentication)
├── auth.api.ts                   # hisba-main /api/auth (plain axios, no interceptor)
├── brand.api.ts                  # hisba-main /api/brands
├── product.api.ts                # hisba-main /api/products
├── product-price-history.api.ts  # hisba-main /api/product-price-history
├── site.api.ts                   # hisba-main /api/sites
├── promotion.api.ts              # hisba-main /api/promotions
├── check.api.ts                  # hisba-ai /v1/checks, /v1/meta (VITE_AI_API_URL)
├── explanation.api.ts            # hisba-ai /v1/promotions/{id}/explain (plain axios, VITE_AI_API_URL)
├── fake-discount.api.ts          # hisba-main /api/fake-discounts (EMPLOYEE, ADMIN)
└── employee.api.ts               # hisba-main /api/employees (ADMIN)
```

Topic files match the `hisba-main` features. Every instance uses `VITE_BASE_API_URL` (which already ends with `/api`), so services write paths without `/api`: `brandApi.get('/brands')`. When `hisba-main` gets a new feature, add its `<topic>.api.ts` here and the same topic folder in `rest/service/` and `rest/query/`.

- `intercept.ts` exports `intercept(instance)`: it sends `Authorization: Bearer <accessToken>` from `useAuth()`, refreshes expired tokens and retries a `401` once (see Authentication). All token handling (refresh, `401`) lives in this file only.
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
- Notifications only through `useNotify()` (`success`, `info`, `warning`, `error`; wraps `useToast()`, colors, icons and durations in `NOTIFY_STYLE`, `constants/common/notify.ts`); never call `useToast()` in pages or components. Pages notify after a successful form modal ("Xodim qo'shildi").
- In-page API error text through `useApiError().apiErrorMessage(error)`: the backend `detail` (or `message`), or `errors.network` when the backend did not answer. When the user needs a translated text, use `apiErrorMessageByStatus(error, keys)` with a per-page `{ status: { messageKey } }` map.
### Charts

- Library: Apache ECharts. Import it only through `lib/echarts.ts` (register new chart types/components there, never import `echarts` in full). Charts live only in `base/chart/Base<Kind>Chart.vue`; pages and `features/` pass data through props.
- Charts render on the client only: `lib/echarts.ts` is loaded with a dynamic `import()` in `onMounted`; the chart resizes with a `ResizeObserver` and is disposed on unmount.
- Colors come from the `--hisba-chart-*` tokens, read by `useChartTheme(el)` (resolved to rgba, re-read when the color mode changes). Never write colors in chart options.
- Series colors follow the order of `series`, at most 6. Keep the order stable for an entity (for example sort marketplaces by id), so a filter never repaints the others. More than 6 → fold into "Other" or split the chart.
- One y-axis per chart. Two measures of different scale → two charts. `BaseBarChart` does this inside one panel: the bars on top, the `trend` series in its own grid below, both on the same dates with one shared crosshair and tooltip (never a second y-axis on the same plot).
- The chart lifecycle (lazy `import('~/lib/echarts')`, `init`, `setOption`, `ResizeObserver`, `dispose`) is `useEChart(container, option)`; every `Base*Chart` uses it. Animations follow `prefersReducedMotion()` (`utils/motion.ts`).
- Numbers are formatted with `useNumberFormat()` (`formatInteger`, `formatSignedInteger`, `formatPercent` (takes 18.4 for 18,4 %), `formatDiscount` (a discount percent with its sign: 40 → "−40 %", −2 → "+2 %", for claimed and real discounts), `formatSignedDecimal`, `formatDecimalPercent`, `formatMoney` (number or decimal string)); they return `null` for missing values.
- **Dates (strict rule)**: every date shown to the user goes through `useDate()` (`composables/useDate.ts`), in components and charts alike. Never use `Intl.DateTimeFormat`, `toLocaleDateString` or ECharts' default time labels for dates: `Intl` has no Uzbek month names and prints "2026 M12 2". Month and weekday names are translations (`date.months.*`, `date.monthsShort.*`, `date.weekdays.*`, lists `MONTHS` / `MONTHS_SHORT` / `WEEKDAYS` in `constants/common/date.ts`), and the order comes from `date.dayMonth` / `date.dayMonthYear` / `date.withTime` / `date.withWeekday` / `date.range` (uz "2-dekabr", "2-dekabr, 2025"; ru "2 декабря"; en "December 2"). The year is shown only when it is not the current year. Functions (all take a `YYYY-MM-DD` string, an ISO instant, a timestamp or a `Date`, and return `null` for missing values): `formatDate` ("2-dekabr"), `formatDateShort` ("2-dek", for dense rows and chart axes), `formatTime` ("14:30", 24 h), `formatDateTime` ("2-dekabr, 14:30"), `formatWeekdayDate` ("Chorshanba, 2-dekabr", chart tooltips), `formatDateRange` ("11-noyabr – 11-dekabr"). `YYYY-MM-DD` strings are read with `parseIsoDate()` (`utils/date.ts`), never `new Date('YYYY-MM-DD')` (that is UTC midnight and can shift the day); instants are shown in the browser's time zone. In dense rows a short date sits on one line (`whitespace-nowrap`) with the full date in `title`.
- Every chart has a crosshair tooltip, a legend when there are 2+ series, `tabular-nums` numbers formatted with `Intl` in the current locale, and a `label` (its accessible name; `aria-label` cannot be a prop name, Vue treats it as a native attribute). Text from the backend (series names) is escaped with `escapeHtml` before going into tooltip HTML.
- Time series data: `ChartSeries` = `{ name, points: [isoTime, value | null][] }` (`types/base.ts`). `null` draws a gap.

### Visual style

Modern, dense, precise analytics UI (in the spirit of Linear, Vercel, Datadog).

- **Colors**: `primary` → the `hisba` palette (indigo, `hisba-500` = `#6366f1`), `neutral` → `zinc`. Defined in `@theme static` in `main.css`, wired in `app.config.ts`.
- **Dark palette**: `.dark` in `main.css` overrides Nuxt UI surfaces: `--ui-bg` `#0f1014`, `--ui-bg-muted` `#15161b`, `--ui-bg-elevated` `#191a20`, `--ui-bg-accented` `#22232a`, borders `#23242b` / `#1d1e24` / `#30313a`.
- **Surface tokens** (`main.css`, light / dark): `--hisba-page` (`#ffffff` pure white / `#000000` pure black, page background; panels and the sidebar stand out by their border, not by color), `--hisba-sidebar` (= `--hisba-page`: the sidebar and header share the page background, pure white / pure black, separated only by a border), `--hisba-panel` (`--ui-bg`, panels and stats), `--hisba-chart-1`…`6` (categorical series colors, validated for color blindness in both modes) and `--hisba-chart-text` / `-text-strong` / `-grid` / `-axis` / `-crosshair` / `-tooltip` / `-surface` (chart chrome), `--hisba-sidebar-hover`, `--hisba-sidebar-active` (primary tint), `--hisba-panel-ring`, `--hisba-panel-shadow`, `--hisba-card`, `--hisba-card-ring`, `--hisba-glass`, `--hisba-glass-edge`, `--hisba-brand-glow` (logo glow). Change the look only through these tokens. Shadow tokens that are used inside a `box-shadow` list (`--hisba-panel-shadow`, `--hisba-liquid-glow`…) are never `none`: `0 0 0 1px X, none` is invalid CSS and the browser drops the whole `box-shadow` (the border ring disappears). Give the light and dark value the same shape and use transparent colors to hide it (`0 1px 2px 0 rgb(0 0 0 / 0)`), so the theme switch interpolates smoothly.
- **Utilities**: `glass` (translucent blurred surface: header, mobile drawer, floating layers), `panel-surface` (solid panel: `BasePanel`, `BaseStat`), `card-surface` (lifted card inside a panel). Never glass on tables, charts, forms or long text.
- **Typography**: Inter (`@nuxt/fonts`, `cv11 ss01 ss03`). Use only the type scale from `main.css`: `text-display` (28, KPI numbers), `text-h1` (24, page titles), `text-h2` (18), `text-h3` (15, panel titles), `text-body` (14), `text-caption` (12), `text-overline` (11, uppercase group labels). No `text-sm`/`text-lg`/`text-[..px]`. Use `tabular-nums` for every number.
- **Smooth by default** (`main.css`): every interactive element (links, buttons, inputs, menu items, options, tabs, switches) and every `svg` transitions color, background, border, shadow, opacity and transform with `--hisba-ease` (`cubic-bezier(0.2, 0, 0, 1)`) over `--hisba-duration` (160 ms); slower moves use `--hisba-duration-slow` (280 ms). Do not add `transition-colors` / `duration-*` to these elements unless a case needs a different timing; use the `ease-smooth` utility when you write a custom transition. Scroll containers (`app-scroll`) have `scroll-behavior: smooth`.
- Theme switching cross-fades the whole UI: change the theme only through `useTheme().setTheme(value)` (`composables/useTheme.ts`). It uses the View Transitions API (`document.startViewTransition`): the browser snapshots the old screen, the theme class flips at once (with `theme-switching` on `<html>`, which turns off every CSS transition so nothing lags behind), and the old snapshot fades into the new one (`::view-transition-old/new(root)`, `--hisba-duration-slow`, `ease-in-out`). Borders, text, backgrounds and charts therefore change together. Browsers without the API fall back to the `theme-transition` class (per-element color transitions for `THEME_TRANSITION_MS`); with reduce motion on the theme switches instantly. Never set `useColorMode().preference` directly, and do not animate theme colors per element.
- **Liquid tabs**: `BaseTabs` has a liquid indicator. `pill`: a glass pill (`liquid-glass` utility + `--hisba-liquid-fill` / `--hisba-liquid-shadow`: primary tint, top highlight, ring, glow) behind the active label; `link`: a 2 px primary line with `--hisba-liquid-line-glow`. On every change the indicator slides with a spring (`--hisba-liquid-ease`, `--hisba-liquid-duration` 520 ms) and squishes once (`liquid-stretch` keyframes on `scale`). `LIQUID_DURATION_MS` (`constants/common/motion.ts`) must match `--hisba-liquid-duration`; the indicator classes are `TABS_LIQUID_INDICATOR` there. Active labels are `text-highlighted` (never `text-inverted` on our indicator).
- Content that appears with `v-if` (sidebar labels when it expands) uses the `fade-in` utility (fade + 4 px slide).
- With "reduce motion" on, all transitions, animations and smooth scrolling are turned off globally. Do not remove that rule.
- Scrollbars are hidden across the whole app (`main.css`); scrolling still works. Do not style scrollbars per component.
- Popovers, dropdowns, selects, tooltips and toasts are glass, set in `app.config.ts`; modal backdrops are a light blur.
- Base components now: `BaseButton` (also `to` for links), `BaseSeparator`, `BaseDrawer`, `BaseTooltip`, `BaseDropdownMenu` (items, side, align, `wide`; forwards every slot, such as `#user`), `BaseSkeleton`, `BasePageTitle` (title, description, `#actions`), `BasePanel` (title, description, `#actions`, body), `BaseStat` (label, value, icon, hint or `#hint` slot, loading), `BaseEmptyState` (icon, title, description, `plain` for no border inside a panel), `BaseAvatar` (src, alt, size, square; initials fallback when the image is missing or fails), `BaseInput` (`v-model`, name, label, hint, help, type, inputmode, autocomplete, icon), `BasePasswordInput` (`v-model`, name, label, help, autocomplete), `BasePinInput` (`v-model`, length, label, `complete`), `BaseForm` (generic zod `schema`, `state`, emits validated `submit` data), `BaseFileUpload` (`v-model` file, accept, label, description, icon), `BaseBadge` (label, color, variant, size, icon), `BaseAlert` (title, description, icon, color, `#actions`), `BaseTabs` (generic `v-model`, items `{ value, label }`, label, variant `pill` / `link`), `BaseBarChart` (bars, label, trend, trendUnit, height, loading, `#empty`), `BaseStepChart` (series, label, step, currency, height, loading, zoom, `#empty`), `BaseModalCenter` / `BaseModalSide` (see Modals; the guard is `useModalGuard`, the close confirmation `BaseModalCloseConfirm`, and a form inside syncs its `pending` / `dirty` to the page with `useModalFormSync`), `BaseTextarea`, `BaseSwitch` (`v-model` boolean, label, description), `BaseTable` (see the table above). Every list of records (promotions, fake discounts, employees…) is a `BaseTable`, never a hand-made row list. Columns are a `BaseTableColumnDefinition[]` constant (`key`, `labelKey`, `align`, `class` (a fixed width such as `w-32`; one column, usually the main one, has no width and takes the rest), `hideLabel`, `visibleFrom`) translated by `useTableColumns(definitions)`; rows that open something use `selectable` and `@select`. `BaseButton` also takes `target` for external links. Props types in `types/base.ts`.

- **Stable layout (strict rule)**: the UI never jumps. Choosing a file, switching a tab or mode, showing a validation message or loading data must not change the size of what is already on screen.
  - Panels side by side have the same structure (both with a `BasePanel` title and description, or both without) and the same fixed minimum height on desktop (`h-full lg:min-h-128` in a grid), so their tops and bottoms line up and switching content inside them does not resize the row.
  - Areas whose content changes get a fixed height and fit the content inside: `BaseFileUpload` is `h-72 sm:h-80` both empty and with a preview; the image is `object-contain` inside, and the file name and buttons sit in a glass bar over the image, not under it.
  - Action rows sit at the bottom of their panel (`flex h-full flex-col`, `mt-auto`). A message that replaces a hint takes the hint's place (same line), never a new line.
  - Loading states keep the final layout: skeletons the size of the real content, inside the same panel.
- **No frame inside a frame**: `BaseEmptyState` has a dashed border on its own; inside a `BasePanel` or a chart use `plain` (no border).
- **Dark mode**: every screen works in light and dark mode. Use `useColorMode()` (default "system"); never read the theme to pick colors in code, use semantic classes and `dark:` variants.

### Responsive design

Every page and component must work on phones, tablets, laptops and large monitors. Check every screen at 375, 768, 1024 and 1440 px, in light and dark mode.

- Mobile first: phone layout without a prefix, then `sm:`, `md:`, `lg:`, `xl:`.
- No horizontal page scroll. Use `min-w-0` on flex/grid children with text, `truncate` or wrapping for long values. Tables do not scroll sideways either: `BaseTable` hides secondary columns on small screens (`visibleFrom`).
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
- **Adding a text**: add the key to all three files in the same change, Uzbek first, then run `npm run i18n:check` (fails on missing keys, differing `{variables}`, empty messages, or unknown keys used in code). Keys built at runtime need their prefix in `DYNAMIC_PREFIXES` in `scripts/check-i18n.mjs`. The checker finds keys in `t('…')` calls and in `…Key: '…'` properties, so constant maps use `{ labelKey }` / `{ messageKey }` objects.
- vue-i18n treats `@` as linked-message syntax: write it as `{'@'}` (`you{'@'}gmail.com`), or the message fails to compile and the page returns 500. `i18n:check` fails on a bare `@`.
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
