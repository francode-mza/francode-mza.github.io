import { createCareerRoutes } from '@features/career';
import { createProfileRoutes } from '@features/profile';
import { createProjectRoutes } from '@features/projects';
import type { SiteRoute } from '@shared/routing/siteRoute';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { ROUTE_METADATA } from '@shared/seo/routeMetadata';
import type { ReactElement } from 'react';
import { createElement } from 'react';

export const HOME_ROUTE: SiteRoute = {
    loadPage: async (): Promise<ReactElement> => {
        const pageModule = await import('@app/home/HomePage');
        return createElement(pageModule.HomePage);
    },
    metadata: ROUTE_METADATA.home,
    pageModule: 'src/app/home/HomePage.tsx'
};

export function createSiteRoutes(): readonly SiteRoute[] {
    return [HOME_ROUTE, ...createProfileRoutes(), ...createProjectRoutes(), ...createCareerRoutes()];
}

export function publishedRoutes(routes: readonly SiteRoute[]): readonly SiteRoute[] {
    return routes.filter((route: SiteRoute): boolean => route.metadata.isPublished);
}

export function indexableMetadata(routes: readonly SiteRoute[]): readonly RouteMetadata[] {
    return routes.map((route: SiteRoute): RouteMetadata => route.metadata).filter((metadata: RouteMetadata): boolean =>
        metadata.isIndexable
    );
}
