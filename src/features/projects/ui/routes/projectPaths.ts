export const PROJECTS_PATH: string = '/proyectos/';

export function projectPath(slug: string): string {
    return `${PROJECTS_PATH}${slug}/`;
}

export function projectSectionPath(projectSlug: string, sectionSlug: string): string {
    return `${projectPath(projectSlug)}${sectionSlug}/`;
}
