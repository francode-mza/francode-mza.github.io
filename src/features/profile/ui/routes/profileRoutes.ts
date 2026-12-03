import { PROFILE_FACETS } from '@features/profile/ui/content/facets';
import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import type { SiteNavigationLink, SiteRoute } from '@shared/routing/siteRoute';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { publishedPageMetadata } from '@shared/seo/routeMetadata';
import type { ReactElement } from 'react';
import { createElement } from 'react';

export const PROFILE_FACET_PAGE_MODULE: string = 'src/features/profile/ui/pages/ProfileFacetPage.tsx';

export const PROFILE_ANCHOR: string = '/#perfil';

export function profileFacetPath(slug: string): string {
    return `/perfil/${slug}/`;
}

function createFacetRoute(facet: ProfileFacetEntry): SiteRoute {
    const metadata: RouteMetadata = publishedPageMetadata(profileFacetPath(facet.slug), facet.title, facet.summary);

    return {
        loadPage: async (): Promise<ReactElement> => {
            const pageModule = await import('@features/profile/ui/pages/ProfileFacetPage');
            return createElement(pageModule.ProfileFacetPage, { facet, metadata });
        },
        metadata,
        pageModule: PROFILE_FACET_PAGE_MODULE
    };
}

export function createProfileRoutes(facets: readonly ProfileFacetEntry[] = PROFILE_FACETS): readonly SiteRoute[] {
    return facets.map(createFacetRoute);
}

export function createProfileNavigation(facets: readonly ProfileFacetEntry[] = PROFILE_FACETS): readonly SiteNavigationLink[] {
    return facets.length === 0 ? [] : [{ label: 'Perfil', to: PROFILE_ANCHOR }];
}
