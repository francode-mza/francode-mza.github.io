import type { ProjectEntry } from '@features/projects/ui/content/ProjectEntry';
import { PROJECTS } from '@features/projects/ui/content/projects';
import type { SiteNavigationLink, SiteRoute } from '@shared/routing/siteRoute';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { publishedPageMetadata } from '@shared/seo/routeMetadata';
import type { ReactElement } from 'react';
import { createElement } from 'react';

export const PROJECT_PAGE_MODULE: string = 'src/features/projects/ui/pages/ProjectPage.tsx';

export const PROJECTS_ANCHOR: string = '/#proyectos';

export function projectPath(slug: string): string {
    return `/proyectos/${slug}/`;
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
    return projects.map(createProjectRoute);
}

export function createProjectsNavigation(projects: readonly ProjectEntry[] = PROJECTS): readonly SiteNavigationLink[] {
    return projects.length === 0 ? [] : [{ label: 'Proyectos', to: PROJECTS_ANCHOR }];
}
