import type { ContributionEntry, ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import { EXPERIENCES } from '@features/career/ui/content/experiences';
import type { SiteNavigationLink, SiteRoute } from '@shared/routing/siteRoute';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { publishedPageMetadata, SITE_NAME } from '@shared/seo/routeMetadata';
import type { ReactElement } from 'react';
import { createElement } from 'react';

export const CAREER_PAGE_MODULE: string = 'src/features/career/ui/pages/CareerPage.tsx';

export const CONTRIBUTION_PAGE_MODULE: string = 'src/features/career/ui/pages/ContributionPage.tsx';

export const CAREER_PATH: string = '/trayectoria/';

export const CAREER_DESCRIPTION: string = `Trayectoria laboral de ${SITE_NAME}: experiencias, roles y aportes.`;

export function contributionPath(experience: ExperienceEntry, contribution: ContributionEntry): string {
    return `${CAREER_PATH}${experience.slug}/${contribution.slug}/`;
}

function createCareerRoute(experiences: readonly ExperienceEntry[]): SiteRoute {
    const metadata: RouteMetadata = publishedPageMetadata(CAREER_PATH, 'Trayectoria', CAREER_DESCRIPTION);

    return {
        loadPage: async (): Promise<ReactElement> => {
            const pageModule = await import('@features/career/ui/pages/CareerPage');
            return createElement(pageModule.CareerPage, { experiences, metadata });
        },
        metadata,
        pageModule: CAREER_PAGE_MODULE
    };
}

function createContributionRoute(experience: ExperienceEntry, contribution: ContributionEntry, Body: () => ReactElement): SiteRoute {
    const metadata: RouteMetadata = publishedPageMetadata(
        contributionPath(experience, contribution),
        contribution.title,
        contribution.summary
    );

    return {
        loadPage: async (): Promise<ReactElement> => {
            const pageModule = await import('@features/career/ui/pages/ContributionPage');
            return createElement(pageModule.ContributionPage, { Body, contribution, experience, metadata });
        },
        metadata,
        pageModule: CONTRIBUTION_PAGE_MODULE
    };
}

export function createCareerRoutes(experiences: readonly ExperienceEntry[] = EXPERIENCES): readonly SiteRoute[] {
    if (experiences.length === 0) {
        return [];
    }

    const contributionRoutes: readonly SiteRoute[] = experiences.flatMap((experience: ExperienceEntry): SiteRoute[] =>
        experience.contributions.flatMap((contribution: ContributionEntry): SiteRoute[] =>
            contribution.Body === undefined ? [] : [createContributionRoute(experience, contribution, contribution.Body)]
        )
    );

    return [createCareerRoute(experiences), ...contributionRoutes];
}

export function createCareerNavigation(experiences: readonly ExperienceEntry[] = EXPERIENCES): readonly SiteNavigationLink[] {
    return experiences.length === 0 ? [] : [{ label: 'Trayectoria', to: CAREER_PATH }];
}
