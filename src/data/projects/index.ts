import type { Project } from "./types";
import { spendlog } from "./spendlog";

export const projects = {
  spendlog,
} as const satisfies Record<string, Project>;

export type ProjectSlug = keyof typeof projects;
export type ProjectLocale = keyof Project;

export interface ProjectEntry {
    slug: ProjectSlug;
    project: Project;
    index: number;
}

export const projectList: ProjectEntry[] = Object.entries(projects).map(
    ([slug, project], index) => ({
        slug: slug as ProjectSlug,
        project,
        index,
    }),
);

export function getFeaturedProjects(lang: ProjectLocale): ProjectEntry[] {
    return projectList.filter((entry) => entry.project[lang].catalog.featured);
}

export function projectCaseUrl(
    baseUrl: string,
    lang: ProjectLocale,
    slug: ProjectSlug,
): string {
    const prefix = lang === "en" ? baseUrl : `${baseUrl}/ru`;
    return `${prefix}/projects/${slug}/`;
}

export function projectNumber(index: number): string {
    return String(index + 1).padStart(2, "0");
}
