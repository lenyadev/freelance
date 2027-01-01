import type { Project } from "./types";

const title = "Spendlog";
const githubUrl = "https://github.com/lenyadev/spendlog";

const catalogTechnologies = [
  "Python",
  "FastAPI",
  "Svelte 5",
  "PostgreSQL",
  "Rust",
  "Docker",
];

const chart = `
    flowchart TB
        Browser["Browser / PWA"]
        Telegram["Telegram"]

        subgraph Application["Application"]
            Nginx["Nginx"]
            Frontend["SvelteKit Frontend"]
            Backend["FastAPI Backend"]
            Bot["Aiogram Bot<br/>(+ Notification Scheduler)"]
        end

        subgraph Background["Background Processes"]
            Worker["Backend Worker<br/>(recurring payments, ML retraining)"]
        end

        DB[("PostgreSQL")]
        Exporter["Rust Exporter"]

        Browser --> Nginx
        Nginx --> Frontend
        Nginx --> Backend

        Telegram <--> Bot
        Bot --> Backend

        Worker --> DB

        Backend --> DB
        Backend -->|"stdin/stdout"| Exporter
`;

export const spendlog: Project = {
  en: {
    title,
    subtitle: "Personal finance management platform",
    description:
      "A self-hosted personal finance tracker for managing transactions, budgets, savings goals and recurring payments.",

    overview: {
      title: "Overview",
      description:
        "Spendlog helps users understand and manage their personal finances. It combines transaction tracking, budgeting, analytics and Telegram integration in one self-hosted platform.",
    },

    features: [
      {
        title: "Transaction management",
        description:
          "Track income and expenses, organize transactions with tags, use templates and configure recurring payments.",
      },
      {
        title: "Budgeting",
        description:
          "Apply the 50/30/20 budgeting method, set monthly limits and track savings goals.",
      },
      {
        title: "Analytics and exports",
        description:
          "Analyze spending patterns, compare periods and export financial data to CSV, XLSX and PDF.",
      },
      {
        title: "Telegram integration",
        description:
          "Manage transactions, request statistics and receive budget alerts and scheduled financial summaries.",
      },
      {
        title: "Self-hosting",
        description:
          "Deploy the application using Docker Compose and keep financial data in your own PostgreSQL database.",
      },
    ],

    architecture: {
      title: "Architecture",
      description:
        "The application consists of independent services connected through the backend API.",
      chart,
    },

    engineering: {
      title: "Engineering decisions",
      items: [
        {
          title: "Layered backend architecture",
          description:
            "Separate routers, services, repositories and database models to keep application logic organized.",
        },
        {
          title: "Reliable financial calculations",
          description:
            "Use PostgreSQL NUMERIC and Python Decimal to avoid floating-point precision issues in financial data.",
        },
        {
          title: "Authentication",
          description:
            "Keep access tokens in memory and use rotating refresh tokens stored in HttpOnly cookies.",
        },
        {
          title: "Independent export service",
          description:
            "Use a Rust-based exporter for generating CSV, XLSX and PDF documents.",
        },
      ],
    },

    techStack: {
      title: "Tech Stack",
      groups: [
        {
          category: "Backend",
          technologies: [
            "Python 3.14",
            "FastAPI",
            "SQLAlchemy 2",
            "Pydantic v2",
            "Alembic",
            "asyncpg",
          ],
        },
        {
          category: "Frontend",
          technologies: [
            "Svelte 5",
            "SvelteKit",
            "TypeScript",
            "Tailwind CSS v4",
            "shadcn-svelte",
            "Bits UI",
          ],
        },
        {
          category: "Database",
          technologies: ["PostgreSQL 16"],
        },
        {
          category: "Telegram Bot",
          technologies: [
            "Python 3.14",
            "aiogram 3",
            "matplotlib",
            "httpx",
          ],
        },
        {
          category: "Exporter",
          technologies: [
            "Rust",
            "clap",
            "serde",
            "csv",
            "rust_xlsxwriter",
            "genpdf",
          ],
        },
        {
          category: "Infrastructure",
          technologies: [
            "Docker Compose",
            "Nginx",
            "GitHub Actions",
            "GitHub Container Registry",
            "Bun",
            "uv",
          ],
        },
      ],
    },

    gallery: {
      title: "Screenshots",
      images: [
        {
          src: "images/projects/spendlog/dashboard-dark.png",
          alt: "Spendlog dashboard in dark theme",
          caption: "Dashboard — Dark theme",
        },
        {
          src: "images/projects/spendlog/dashboard-light.png",
          alt: "Spendlog dashboard in light theme",
          caption: "Dashboard — Light theme",
        },
      ],
    },

    footer: {
      title: "Explore the project",
      description: "Interested in the implementation?",
      githubLabel: "View source on GitHub",
    },

    links: {
      github: githubUrl,
    },

    catalog: {
      category: "Personal Finance Application",
      technologies: catalogTechnologies,
      featured: true,
    },
  },

  ru: {
    title,
    subtitle: "Платформа управления личными финансами",
    description:
      "Self-hosted приложение для учёта личных финансов, управления бюджетом, накоплениями и регулярными платежами.",

    overview: {
      title: "Обзор",
      description:
        "Spendlog помогает пользователям контролировать личные финансы. Приложение объединяет учёт транзакций, бюджетирование, аналитику и интеграцию с Telegram в одной self-hosted платформе.",
    },

    features: [
      {
        title: "Учёт транзакций",
        description:
          "Учёт доходов и расходов, теги, шаблоны операций и регулярные платежи.",
      },
      {
        title: "Бюджетирование",
        description:
          "Бюджет по методу 50/30/20, месячные лимиты и финансовые цели.",
      },
      {
        title: "Аналитика и экспорт",
        description:
          "Анализ расходов, сравнение периодов и экспорт данных в CSV, XLSX и PDF.",
      },
      {
        title: "Интеграция с Telegram",
        description:
          "Управление транзакциями, получение статистики и уведомлений о состоянии бюджета.",
      },
      {
        title: "Self-hosting",
        description:
          "Развёртывание через Docker Compose с хранением финансовых данных в собственной базе PostgreSQL.",
      },
    ],

    architecture: {
      title: "Архитектура",
      description:
        "Приложение состоит из независимых сервисов, взаимодействующих через API бэкенда.",
      chart,
    },

    engineering: {
      title: "Инженерные решения",
      items: [
        {
          title: "Слоистая архитектура backend",
          description:
            "Разделение роутеров, сервисов, репозиториев и моделей базы данных.",
        },
        {
          title: "Точность финансовых вычислений",
          description:
            "Использование PostgreSQL NUMERIC и Python Decimal для предотвращения ошибок округления при работе с денежными значениями.",
        },
        {
          title: "Аутентификация",
          description:
            "Хранение access token в памяти и использование обновляемых refresh token в HttpOnly cookies.",
        },
        {
          title: "Отдельный сервис экспорта",
          description:
            "Использование экспортёра на Rust для генерации CSV, XLSX и PDF.",
        },
      ],
    },

    techStack: {
      title: "Технологический стек",
      groups: [
        {
          category: "Backend",
          technologies: [
            "Python 3.14",
            "FastAPI",
            "SQLAlchemy 2",
            "Pydantic v2",
            "Alembic",
            "asyncpg",
          ],
        },
        {
          category: "Frontend",
          technologies: [
            "Svelte 5",
            "SvelteKit",
            "TypeScript",
            "Tailwind CSS v4",
            "shadcn-svelte",
            "Bits UI",
          ],
        },
        {
          category: "Database",
          technologies: ["PostgreSQL 16"],
        },
        {
          category: "Telegram Bot",
          technologies: [
            "Python 3.14",
            "aiogram 3",
            "matplotlib",
            "httpx",
          ],
        },
        {
          category: "Exporter",
          technologies: [
            "Rust",
            "clap",
            "serde",
            "csv",
            "rust_xlsxwriter",
            "genpdf",
          ],
        },
        {
          category: "Infrastructure",
          technologies: [
            "Docker Compose",
            "Nginx",
            "GitHub Actions",
            "GitHub Container Registry",
            "Bun",
            "uv",
          ],
        },
      ],
    },

    gallery: {
      title: "Скриншоты",
      images: [
        {
          src: "images/projects/spendlog/dashboard-dark.png",
          alt: "Spendlog главная страница в темной теме",
          caption: "Dashboard — Dark theme",
        },
        {
          src: "images/projects/spendlog/dashboard-light.png",
          alt: "Spendlog главная страница в светлой теме",
          caption: "Dashboard — Light theme",
        },
      ],
    },

    footer: {
      title: "Исходный код",
      description: "Хотите изучить реализацию?",
      githubLabel: "Посмотреть на GitHub",
    },

    links: {
      github: githubUrl,
    },

    catalog: {
      category: "Приложение для учёта финансов",
      technologies: catalogTechnologies,
      featured: true,
    },
  },
};
