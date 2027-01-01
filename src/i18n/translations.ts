export const translations = {
    en: {
        navigation: {
            about: "About",
            projects: "Projects",
            services: "Services",
            contact: "Contact",
        },

        hero: {
            eyebrow: "PYTHON DEVELOPER / BACKEND & AUTOMATION",
            firstName: "Leonid",
            lastName: "Menshov.",
            title: "Building useful software, one problem at a time.",
            description:
                "I develop backend services, automation tools and integrations that solve practical problems.",
            projectsButton: "View projects",
            contactButton: "Get in touch",
            technologiesLabel: "TECHNOLOGIES",
        },

        about: {
            sectionLabel: "01 / ABOUT",
            title: "A little about me.",
            paragraphs: [
                "I'm a Python developer focused on backend development, automation and building practical software solutions.",
                "I enjoy understanding how systems work, exploring new technologies and turning ideas into working applications.",
                "Currently, I'm developing Spendlog - a personal finance tracking application built with Python and modern backend tools.",
            ],
            focusLabel: "CURRENT FOCUS",
            focus: [
                "Backend development",
                "Python automation",
                "Infrastructure",
            ],
        },

        projects: {
            sectionLabel: "02 / PROJECTS",
            title: "Selected projects.",
            allProjects: "View all projects",
            spendlog: {
                category: "Personal Finance Application",
                description:
                    "A personal finance tracking application focused on managing expenses and understanding financial activity.",
                link: "View on GitHub",
                caseLink: "Explore case study",
            },
        },

        services: {
            sectionLabel: "03 / SERVICES",
            title: "What I can help with.",
            intro: "Practical development services for individuals and small businesses.",
            items: [
                {
                    number: "01",
                    title: "Python Automation",
                    description:
                        "Scripts and tools for automating repetitive tasks, processing files, working with APIs and extracting data.",
                    tags: ["Python", "HTTP APIs", "CSV / Excel"],
                },
                {
                    number: "02",
                    title: "Telegram Bots",
                    description:
                        "Custom Telegram bots with commands, interactive keyboards, conversation flows and business logic.",
                    tags: ["Python", "Telegram Bot API", "FSM"],
                },
                {
                    number: "03",
                    title: "Backend Development",
                    description:
                        "REST APIs and backend services with authentication, database integration and structured application architecture.",
                    tags: ["FastAPI", "PostgreSQL", "SQLAlchemy"],
                },
                {
                    number: "04",
                    title: "Deployment & Infrastructure",
                    description:
                        "Containerization, Linux server configuration and deployment of applications to VPS environments.",
                    tags: ["Docker", "Linux", "Nginx"],
                },
            ],
        },

        contact: {
            sectionLabel: "04 / CONTACT",
            eyebrow: "HAVE A PROJECT IN MIND?",
            title: "Let's work together.",
            description:
                "Have a task to solve or an idea to discuss? Feel free to get in touch.",
        },

        footer: {
            builtWith: "Built with Astro.",
        },
    },

    ru: {
        navigation: {
            about: "Обо мне",
            projects: "Проекты",
            services: "Услуги",
            contact: "Контакты",
        },

        hero: {
            eyebrow: "PYTHON-РАЗРАБОТЧИК / BACKEND И АВТОМАТИЗАЦИЯ",
            firstName: "Леонид",
            lastName: "Меньшов.",
            title: "Создаю полезное программное обеспечение, решая реальные задачи.",
            description:
                "Разрабатываю backend-сервисы, инструменты автоматизации и интеграции для решения практических задач.",
            projectsButton: "Мои проекты",
            contactButton: "Связаться",
            technologiesLabel: "ТЕХНОЛОГИИ",
        },

        about: {
            sectionLabel: "01 / ОБО МНЕ",
            title: "Немного обо мне.",
            paragraphs: [
                "Я Python-разработчик, специализирующийся на backend-разработке, автоматизации и создании практичных программных решений.",
                "Мне интересно разбираться в устройстве систем, изучать новые технологии и превращать идеи в работающие приложения.",
                "Сейчас я развиваю Spendlog - приложение для учёта личных финансов, созданное с использованием Python и современных backend-инструментов.",
            ],
            focusLabel: "ТЕКУЩИЕ НАПРАВЛЕНИЯ",
            focus: [
                "Backend-разработка",
                "Автоматизация на Python",
                "Инфраструктура",
            ],
        },

        projects: {
            sectionLabel: "02 / ПРОЕКТЫ",
            title: "Избранные проекты.",
            allProjects: "Все проекты",
            spendlog: {
                category: "Приложение для учёта финансов",
                description:
                    "Приложение для учёта личных финансов, управления расходами и анализа финансовой активности.",
                link: "Открыть на GitHub",
                caseLink: "Подробнее о проекте",
            },
        },

        services: {
            sectionLabel: "03 / УСЛУГИ",
            title: "Чем могу помочь.",
            intro: "Разработка программных решений для частных клиентов и небольших компаний.",
            items: [
                {
                    number: "01",
                    title: "Автоматизация на Python",
                    description:
                        "Скрипты и инструменты для автоматизации рутинных задач, обработки файлов, работы с API и сбора данных.",
                    tags: ["Python", "HTTP API", "CSV / Excel"],
                },
                {
                    number: "02",
                    title: "Telegram-боты",
                    description:
                        "Разработка Telegram-ботов с командами, интерактивными клавиатурами, сценариями диалогов и бизнес-логикой.",
                    tags: ["Python", "Telegram Bot API", "FSM"],
                },
                {
                    number: "03",
                    title: "Backend-разработка",
                    description:
                        "REST API и backend-сервисы с аутентификацией, интеграцией баз данных и структурированной архитектурой.",
                    tags: ["FastAPI", "PostgreSQL", "SQLAlchemy"],
                },
                {
                    number: "04",
                    title: "Развёртывание и инфраструктура",
                    description:
                        "Контейнеризация, настройка Linux-серверов и развёртывание приложений на VPS.",
                    tags: ["Docker", "Linux", "Nginx"],
                },
            ],
        },

        contact: {
            sectionLabel: "04 / КОНТАКТЫ",
            eyebrow: "ЕСТЬ ИДЕЯ ИЛИ ЗАДАЧА?",
            title: "Давайте работать вместе.",
            description:
                "Есть задача, которую нужно решить, или идея для обсуждения? Напишите мне.",
        },

        footer: {
            builtWith: "Создано с помощью Astro.",
        },
    },
} as const;

export type Locale = keyof typeof translations;
