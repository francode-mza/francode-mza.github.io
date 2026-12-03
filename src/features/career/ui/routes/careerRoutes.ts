import type { CareerEntry } from '@features/career/ui/content/CareerEntry';
import { isExperienceGroup } from '@features/career/ui/content/CareerEntry';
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

function createCareerRoute(entries: readonly CareerEntry[]): SiteRoute {
    const metadata: RouteMetadata = publishedPageMetadata(CAREER_PATH, 'Trayectoria', CAREER_DESCRIPTION);

    return {
        loadPage: async (): Promise<ReactElement> => {
            const pageModule = await import('@features/career/ui/pages/CareerPage');
            return createElement(pageModule.CareerPage, { entries, metadata });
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

export function createCareerRoutes(entries: readonly CareerEntry[] = EXPERIENCES): readonly SiteRoute[] {
    if (entries.length === 0) {
        return [];
    }

    const contributionRoutes: readonly SiteRoute[] = entries.flatMap((entry: CareerEntry): SiteRoute[] =>
        isExperienceGroup(entry)
            ? []
            : entry.contributions.flatMap((contribution: ContributionEntry): SiteRoute[] =>
                contribution.Body === undefined ? [] : [createContributionRoute(entry, contribution, contribution.Body)]
            )
    );

    return [createCareerRoute(entries), ...contributionRoutes];
}

export function createCareerNavigation(entries: readonly CareerEntry[] = EXPERIENCES): readonly SiteNavigationLink[] {
    return entries.length === 0 ? [] : [{ label: 'Trayectoria', to: CAREER_PATH }];
}
