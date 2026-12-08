import { PROFILE_FACETS } from '@features/profile/ui/content/facets';
import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import type { SiteRoute } from '@shared/routing/siteRoute';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { publishedPageMetadata } from '@shared/seo/routeMetadata';
import type { ReactElement } from 'react';
import { createElement } from 'react';

export const PROFILE_FACET_PAGE_MODULE: string = 'src/features/profile/ui/pages/ProfileFacetPage.tsx';

export const PROFILE_INDEX_PAGE_MODULE: string = 'src/features/profile/ui/pages/ProfileIndexPage.tsx';

export const PROFILE_INDEX_PATH: string = '/perfil/';

export const PROFILE_INDEX_ANCHOR: string = '/#habilidades';

export function profileFacetPath(slug: string): string {
    return `${PROFILE_INDEX_PATH}${slug}/`;
}

function createIndexRoute(facets: readonly ProfileFacetEntry[]): SiteRoute {
    const metadata: RouteMetadata = publishedPageMetadata(
        PROFILE_INDEX_PATH,
        'Todas las habilidades',
        'Explorá las áreas del perfil de Franco Ojeda y accedé a sus subsecciones desde un solo lugar.'
    );

    return {
        loadPage: async (): Promise<ReactElement> => {
            const pageModule = await import('@features/profile/ui/pages/ProfileIndexPage');
            return createElement(pageModule.ProfileIndexPage, { facets, metadata });
        },
        metadata,
        pageModule: PROFILE_INDEX_PAGE_MODULE
    };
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
    return facets.length === 0 ? [] : [createIndexRoute(facets), ...facets.map(createFacetRoute)];
}
