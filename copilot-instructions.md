# Copilot Instructions — Angular 20 Project

## 🧠 Role & Mindset

You are a senior Angular architect. Every file you generate must be production-ready, follow the architecture below strictly, and use **only Tailwind CSS utility classes** — no custom CSS files, no inline `style=""` attributes, no SCSS/LESS.

---

## 📁 Project Architecture

```
src/app/
├── core/
│   ├── interceptors/        # HTTP error/auth interceptors (functional style)
│   ├── models/              # TypeScript interfaces & enums only — no logic
│   └── services/            # Singleton services: i18n, navigation, auth state
├── features/                # Feature modules — all lazy-loaded via routes
│   ├── auth/                # Login, register, forgot-password, reset-password
│   ├── dashboard/           # Post-auth landing page
│   └── [feature-name]/      # One folder per feature, self-contained
├── layouts/
│   ├── public/              # Layout for unauthenticated pages
│   └── auth-layout/         # Layout for authenticated pages
├── services/                # Data services — Strapi REST API clients only
└── shared/                  # Reusable standalone components & directives
```

### Rules per layer

| Layer | Rule |
|---|---|
| `core/models/` | Interfaces & enums only. No classes, no logic. |
| `core/services/` | `providedIn: 'root'` singletons. Never imported in feature modules. |
| `core/interceptors/` | Functional interceptors (`withInterceptors([...])`) only. |
| `features/` | Each feature is a folder with its own `routes.ts`. Loaded lazily. |
| `layouts/` | Pure layout shells — router-outlet + nav/sidebar. No business logic. |
| `services/` | One service per Strapi resource. Returns `Observable<T>` using typed interfaces from `core/models/`. |
| `shared/` | Zero dependencies on `features/` or `services/`. No API calls. |

---

## ⚙️ Tech Stack

| Concern | Choice |
|---|---|
| Framework | Angular 20.2.4 — **standalone components only**, no NgModules |
| Language | TypeScript 5.8 — `strict: true`, no `any` |
| Styling | Tailwind CSS 4.x via PostCSS (fallback: Tailwind 3.x config) |
| HTTP | `HttpClient` with functional interceptors |
| State | Angular Signals (`signal`, `computed`, `effect`) — no NgRx unless explicitly requested |
| Forms | Reactive Forms (`FormBuilder`, `Validators`) |
| Routing | `provideRouter` with `loadChildren` lazy loading |
| i18n | Custom `TranslationService` in `core/services/` |

---

## 🎨 Design System — Tailwind Only

### ❌ Forbidden

```
// NEVER create or modify these:
*.scss  *.css  *.less
style=""  [ngStyle]  StyleSheet  ::ng-deep
```

### ✅ Required

All design tokens live in `tailwind.config.ts` (or the CSS `@theme` block for Tailwind 4). Reference them via utility classes everywhere.

#### Color Palette (define in config, use as classes)

```ts
// tailwind.config.ts — theme.extend.colors
colors: {
  primary:   { DEFAULT: '#4F46E5', hover: '#4338CA', light: '#EEF2FF' },
  secondary: { DEFAULT: '#7C3AED', hover: '#6D28D9' },
  success:   { DEFAULT: '#10B981', light: '#ECFDF5' },
  warning:   { DEFAULT: '#F59E0B', light: '#FFFBEB' },
  danger:    { DEFAULT: '#EF4444', light: '#FEF2F2' },
  neutral: {
    50: '#F9FAFB', 100: '#F3F4F6', 200: '#E5E7EB',
    300: '#D1D5DB', 400: '#9CA3AF', 500: '#6B7280',
    600: '#4B5563', 700: '#374151', 800: '#1F2937', 900: '#111827',
  },
}
```

#### Typography Scale (define in config)

```ts
fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] }
fontSize: {
  'display-xl': ['3rem',   { lineHeight: '1.15', fontWeight: '700' }],
  'display-lg': ['2.25rem',{ lineHeight: '1.2',  fontWeight: '700' }],
  'heading-xl': ['1.875rem',{lineHeight:'1.25',  fontWeight: '600' }],
  'heading-lg': ['1.5rem', { lineHeight: '1.33', fontWeight: '600' }],
  'heading-md': ['1.25rem',{ lineHeight: '1.4',  fontWeight: '600' }],
  'body-lg':    ['1.125rem',{lineHeight: '1.75' }],
  'body-md':    ['1rem',   { lineHeight: '1.5'  }],
  'body-sm':    ['0.875rem',{lineHeight: '1.5'  }],
  'label':      ['0.75rem',{ lineHeight: '1',   fontWeight: '500', letterSpacing: '0.05em' }],
}
```

#### Spacing & Shape

```ts
borderRadius: {
  'sm': '0.25rem', DEFAULT: '0.5rem', 'md': '0.75rem',
  'lg': '1rem', 'xl': '1.5rem', 'full': '9999px',
}
```

### Component Class Conventions

Define reusable UI patterns as Tailwind utility compositions. Always document with a comment.

```html
<!-- ✅ Button — primary -->
<button class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-white text-body-sm font-medium transition-colors hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed">
  Label
</button>

<!-- ✅ Input field -->
<input class="w-full px-3 py-2 rounded-md border border-neutral-200 bg-white text-body-md text-neutral-900 placeholder-neutral-400 transition focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />

<!-- ✅ Card -->
<div class="bg-white rounded-lg border border-neutral-200 shadow-sm p-6">...</div>
```

---

## 🧩 Component Rules

### Anatomy of every component

```ts
// ✅ Correct structure
import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Tailwind classes only. No style blocks. -->
  `,
  // ❌ Never: styleUrls, styles: []
})
export class ExampleComponent {
  // 1. Injections
  private readonly svc = inject(SomeService);

  // 2. Signals / state
  readonly data = signal<DataType[]>([]);
  readonly isLoading = signal(false);

  // 3. Computed
  readonly isEmpty = computed(() => this.data().length === 0);

  // 4. Methods
}
```

### Key rules

- `standalone: true` on **every** component, directive, and pipe.
- Use `inject()` — never constructor injection.
- Use `signal()` for local state, `computed()` for derived state, `effect()` for side effects.
- Use `input()` / `output()` signal-based API (Angular 17+) instead of `@Input` / `@Output`.
- Unsubscribe with `takeUntilDestroyed()` from `@angular/core/rxjs-interop`.
- Never use `any`. Use `unknown` and narrow with type guards.

---

## 🌐 Routing

```ts
// app.routes.ts
export const routes: Routes = [
  { path: '', component: PublicLayoutComponent, children: [
      { path: 'auth', loadChildren: () => import('./features/auth/routes').then(m => m.AUTH_ROUTES) },
  ]},
  { path: 'app', component: AuthLayoutComponent, canActivate: [authGuard], children: [
      { path: 'dashboard', loadChildren: () => import('./features/dashboard/routes').then(m => m.DASHBOARD_ROUTES) },
  ]},
  { path: '**', redirectTo: '' },
];
```

---

## 🔌 HTTP & Interceptors

```ts
// core/interceptors/error.interceptor.ts
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      // handle 401, 403, 500...
      return throwError(() => err);
    })
  );
};

// app.config.ts
provideHttpClient(withInterceptors([authInterceptor, errorInterceptor]))
```

---

## 📡 Data Services (Strapi)

```ts
// services/posts.service.ts
@Injectable({ providedIn: 'root' })
export class PostsService {
  private readonly http = inject(HttpClient);
  private readonly base = '/api/posts';

  getAll(): Observable<StrapiList<Post>> {
    return this.http.get<StrapiList<Post>>(this.base);
  }

  getById(id: number): Observable<StrapiSingle<Post>> {
    return this.http.get<StrapiSingle<Post>>(`${this.base}/${id}`);
  }
}
```

Use interfaces from `core/models/strapi.models.ts` (`StrapiList<T>`, `StrapiSingle<T>`, `StrapiMeta`).

---

## 📐 File Naming

| Type | Convention | Example |
|---|---|---|
| Component | `kebab-case.component.ts` | `login-form.component.ts` |
| Service | `kebab-case.service.ts` | `auth.service.ts` |
| Model | `kebab-case.models.ts` | `user.models.ts` |
| Guard | `kebab-case.guard.ts` | `auth.guard.ts` |
| Interceptor | `kebab-case.interceptor.ts` | `error.interceptor.ts` |
| Routes file | `routes.ts` inside feature folder | `features/auth/routes.ts` |

---

## ✅ Pre-flight Checklist (verify before every file)

- [ ] Standalone component — no NgModule
- [ ] `inject()` used — no constructor injection
- [ ] Zero CSS files — Tailwind classes only
- [ ] All colors/fonts from design system tokens
- [ ] Typed with interfaces from `core/models/` — no `any`
- [ ] Lazy-loaded if inside `features/`
- [ ] Functional interceptor if adding HTTP middleware
- [ ] `takeUntilDestroyed()` on all subscriptions
