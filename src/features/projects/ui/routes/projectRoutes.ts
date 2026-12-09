import type { ProjectEntry, ProjectSectionEntry } from '@features/projects/ui/content/ProjectEntry';
import { PROJECTS } from '@features/projects/ui/content/projects';
import { PROJECTS_LEAD } from '@features/projects/ui/content/projectsLead';
import { projectPath, PROJECTS_PATH, projectSectionPath } from '@features/projects/ui/routes/projectPaths';
import type { SiteNavigationLink, SiteRoute } from '@shared/routing/siteRoute';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { publishedPageMetadata } from '@shared/seo/routeMetadata';
import type { ReactElement } from 'react';
import { createElement } from 'react';

export const PROJECT_PAGE_MODULE: string = 'src/features/projects/ui/pages/ProjectPage.tsx';

export const PROJECTS_PAGE_MODULE: string = 'src/features/projects/ui/pages/ProjectsPage.tsx';

export const PROJECT_SECTION_PAGE_MODULE: string = 'src/features/projects/ui/pages/ProjectSectionPage.tsx';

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

function createProjectSectionRoute(project: ProjectEntry, section: ProjectSectionEntry): SiteRoute {
    const metadata: RouteMetadata = publishedPageMetadata(
        projectSectionPath(project.slug, section.slug),
        `${section.title} · ${project.title}`,
        section.summary
    );
    return {
        loadPage: async (): Promise<ReactElement> => {
            const pageModule = await import('@features/projects/ui/pages/ProjectSectionPage');
            return createElement(pageModule.ProjectSectionPage, { metadata, project, section });
        },
        metadata,
        pageModule: PROJECT_SECTION_PAGE_MODULE
    };
}

export function createProjectRoutes(projects: readonly ProjectEntry[] = PROJECTS): readonly SiteRoute[] {
    if (projects.length === 0) {
        return [];
    }

    const projectPages: SiteRoute[] = projects.flatMap((
        project: ProjectEntry
    ): SiteRoute[] => [
        createProjectRoute(project),
        ...(project.sections ?? []).map((section: ProjectSectionEntry): SiteRoute => createProjectSectionRoute(project, section))
    ]);
    return [createProjectsRoute(projects), ...projectPages];
}

export function createProjectsNavigation(projects: readonly ProjectEntry[] = PROJECTS): readonly SiteNavigationLink[] {
    return projects.length === 0 ? [] : [{ label: 'Proyectos', to: PROJECTS_PATH }];
}
