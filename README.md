# lenyadev/freelance

Персональное портфолио и витрина проектов.

- **Сайт (EN):** https://lenyadev.github.io/freelance/
- **Сайт (RU):** https://lenyadev.github.io/freelance/ru/
- **Автор:** Leonid Menshov — https://github.com/lenyadev

## Стек

- [Astro](https://astro.build) + TypeScript
- Чистый CSS (переменные в `src/styles/global.css`)
- [Bun](https://bun.sh) — пакетный менеджер и раннер
- [Mermaid](https://mermaid.js.org) — архитектурные диаграммы в кейсах
- Деплой: GitHub Pages через GitHub Actions

## Локальный запуск

```bash
bun install
bun run dev      # http://localhost:4321/freelance/
bun run build    # сборка в dist/
bun run preview  # предпросмотр собранного сайта
```

## Структура

```
src/
├── components/           # UI-компоненты (Header, Hero, ...)
│   └── project/          # компоненты страницы кейса
├── data/projects/        # данные проектов + реестр
├── i18n/                 # переводы UI (en / ru)
├── layouts/              # Layout, ProjectLayout
├── pages/                # маршруты (Astro file-based routing)
│   ├── projects/         # /projects/ и /projects/<slug>/
│   └── ru/               # /ru/ и /ru/projects/...
└── styles/global.css     # переменные, reset, общие правила
```

## Как добавить проект

1. **Данные** — создать `src/data/projects/<slug>.ts`:

   ```ts
   import type { Project } from "./types";

   export const <slug>: Project = {
     en: { /* ... */ },
     ru: { /* ... */ },
   };
   ```

   Скопировать `spendlog.ts` как шаблон. Обязательные ключи в каждой локали: `title`, `subtitle`, `description`, `overview`, `features`, `architecture`, `engineering`, `techStack`, `gallery`, `footer`, `links.github`, `catalog`.

   Языконезависимое (`title`, `chart`, `links.github`, `catalog.technologies`) вынести в константы над объектом.

2. **Реестр** — добавить в `src/data/projects/index.ts`:

   ```ts
   import { <slug> } from "./<slug>";

   export const projects = {
     spendlog,
     <slug>,
   } satisfies Record<string, Project>;
   ```

   Порядок ключей = порядок в каталоге и нумерация `01, 02, …`.

3. **Страницы** — две обёртки:

   `src/pages/projects/<slug>/index.astro`:
   ```astro
   ---
   import ProjectPage from "@components/project/ProjectPage.astro";
   import { projects } from "@data/projects";
   ---
   <ProjectPage project={projects.<slug>} lang="en" />
   ```

   `src/pages/ru/projects/<slug>/index.astro` — то же с `lang="ru"`.

Каталог (`/projects/`, `/ru/projects/`) и главная подхватят проект автоматически. `catalog.featured: true` — показывать на главной.

ID секций (`#overview`, `#features`, `#architecture`, `#engineering`, `#tech-stack`, `#gallery`) — контракт `ProjectPage.astro`, не менять.

## Деплой

Push в `main` -> GitHub Actions собирает `bun run build` → публикует `dist/` на GitHub Pages.

## Переменные CSS

Палитра и параметры в `src/styles/global.css`:

| Переменная | Значение | Назначение |
|---|---|---|
| `--bg-primary` | `#111315` | фон страницы |
| `--bg-secondary` | `#191c1f` | фон карточек |
| `--text-primary` | `#e8e9e7` | основной текст |
| `--text-secondary` | `#92999b` | вторичный текст |
| `--accent` | `#7aa2f7` | акцент |
| `--accent-hover` | `#9bbcf9` | акцент при hover |
| `--border` | `#292e30` | границы |
| `--glass-background` | `rgba(25, 28, 31, 0.78)` | стеклянный фон |
| `--glass-blur` | `16px` | blur стекла |
