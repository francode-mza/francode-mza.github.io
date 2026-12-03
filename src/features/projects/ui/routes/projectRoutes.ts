import type { ProjectEntry } from '@features/projects/ui/content/ProjectEntry';
import { PROJECTS } from '@features/projects/ui/content/projects';
import { PROJECTS_LEAD } from '@features/projects/ui/content/projectsLead';
import type { SiteNavigationLink, SiteRoute } from '@shared/routing/siteRoute';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { publishedPageMetadata } from '@shared/seo/routeMetadata';
import type { ReactElement } from 'react';
import { createElement } from 'react';

export const PROJECT_PAGE_MODULE: string = 'src/features/projects/ui/pages/ProjectPage.tsx';

export const PROJECTS_PAGE_MODULE: string = 'src/features/projects/ui/pages/ProjectsPage.tsx';

export const PROJECTS_PATH: string = '/proyectos/';

export function projectPath(slug: string): string {
    return `${PROJECTS_PATH}${slug}/`;
}

function createProjectsRoute(projects: readonly ProjectEntry[]): SiteRoute {
    const metadata: RouteMetadata = publishedPageMetadata(PROJECTS_PATH, 'Proyectos', PROJECTS_LEAD);

    return {
        loadPage: async (): Promise<ReactElement> => {
            const pageModule = await import('@features/projects/ui/pages/ProjectsPage');
            return createElement(pageModule.ProjectsPage, { lead: PROJECTS_LEAD, metadata, projects });
        },
        metadata,
        pageModule: PROJECTS_PAGE_MODULE
    };
}

function createProjectRoute(project: ProjectEntry): SiteRoute {
    const metadata: RouteMetadata = publishedPageMetadata(projectPath(project.slug), project.title, project.summary);

    return {
        loadPage: async (): Promise<ReactElement> => {
            const pageModule = await import('@features/projects/ui/pages/ProjectPage');
            return createElement(pageModule.ProjectPage, { metadata, project });
        },
        metadata,
        pageModule: PROJECT_PAGE_MODULE
    };
}

export function createProjectRoutes(projects: readonly ProjectEntry[] = PROJECTS): readonly SiteRoute[] {
    if (projects.length === 0) {
        return [];
    }

    return [createProjectsRoute(projects), ...projects.map(createProjectRoute)];
}

export function createProjectsNavigation(projects: readonly ProjectEntry[] = PROJECTS): readonly SiteNavigationLink[] {
    return projects.length === 0 ? [] : [{ label: 'Proyectos', to: PROJECTS_PATH }];
}
