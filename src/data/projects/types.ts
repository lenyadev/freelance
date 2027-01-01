export interface ProjectFeature {
    title: string;
    description: string;
}

export interface ProjectEngineeringItem {
    title: string;
    description: string;
}

export interface StackGroup {
    category: string;
    technologies: string[];
}

export interface GalleryImage {
    src: string;
    alt: string;
    caption: string;
}

export interface ProjectCatalogMeta {
    category: string;
    technologies: string[];
    featured?: boolean;
}

export interface ProjectContent {
    title: string;
    subtitle: string;
    description: string;
    overview: { title: string; description: string };
    features: ProjectFeature[];
    architecture: { title: string; description: string; chart: string };
    engineering: { title: string; items: ProjectEngineeringItem[] };
    techStack: { title: string; groups: StackGroup[] };
    gallery: { title: string; images: GalleryImage[] };
    footer: { title: string; description: string; githubLabel: string };
    links: { github: string };
    catalog: ProjectCatalogMeta;
}

export interface Project {
    en: ProjectContent;
    ru: ProjectContent;
}
