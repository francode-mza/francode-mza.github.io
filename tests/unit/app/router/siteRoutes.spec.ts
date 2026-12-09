import { createSiteRoutes, HOME_ROUTE, indexableMetadata, publishedRoutes } from '@app/router/siteRoutes';
import { createCareerNavigation, createCareerRoutes } from '@features/career/ui/routes/careerRoutes';
import { createProfileRoutes } from '@features/profile/ui/routes/profileRoutes';
import { createProjectRoutes, createProjectsNavigation } from '@features/projects/ui/routes/projectRoutes';
import type { SiteRoute } from '@shared/routing/siteRoute';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { ROUTE_METADATA } from '@shared/seo/routeMetadata';
import { EXPERIENCES_FIXTURE, FACET, FIXTURE_SITE_ROUTES, PROJECT } from '@tests/fixtures/content';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const SLUG_PATTERN: RegExp = /^[a-z0-9]+(-[a-z0-9]+)*$/;

describe.each([['the real content', createSiteRoutes()], ['the fixture content', FIXTURE_SITE_ROUTES]])(
    'site routes over %s',
    (_name: string, routes: readonly SiteRoute[]): void => {
        it('starts with the home', (): void => {
            expect(routes[0]).toBe(HOME_ROUTE);
        });

        it('gives every route a distinct path ending in a slash, built from valid slugs', (): void => {
            const paths: string[] = routes.map((route: SiteRoute): string => route.metadata.path);

            expect(new Set(paths).size).toBe(paths.length);

            for (const routePath of paths) {
                expect(routePath).toMatch(/^\/(.+\/)?$/);
                expect(
                    routePath.split('/').filter((segment: string): boolean => segment !== '').every((segment: string): boolean =>
                        SLUG_PATTERN.test(segment)
                    )
                ).toBe(true);
            }
        });

        it('keeps titles and descriptions within what search results show', (): void => {
            for (const { metadata } of routes) {
                expect(metadata.title.length).toBeLessThanOrEqual(65);
                expect(metadata.description.length).toBeLessThanOrEqual(160);
            }
        });

        it('names page modules that exist, so their css reaches the prerendered page', (): void => {
            for (const route of routes) {
                expect(existsSync(path.resolve(route.pageModule))).toBe(true);
            }
        });

        it('publishes and indexes every route it declares', (): void => {
            expect(publishedRoutes(routes)).toEqual(routes);
            expect(indexableMetadata(routes)).toEqual(routes.map((route: SiteRoute): RouteMetadata => route.metadata));
        });
    }
);

describe('site route helpers', (): void => {
    it('leaves unpublished and non-indexable routes out', (): void => {
        const hidden: SiteRoute = { ...HOME_ROUTE, metadata: ROUTE_METADATA.notFound };

        expect(publishedRoutes([HOME_ROUTE, hidden])).toEqual([HOME_ROUTE]);
        expect(indexableMetadata([HOME_ROUTE, hidden])).toEqual([ROUTE_METADATA.home]);
    });

    it('builds the career page and one page per contribution with a body', (): void => {
        expect(createCareerRoutes(EXPERIENCES_FIXTURE).map((route: SiteRoute): string => route.metadata.path)).toEqual([
            '/trayectoria/',
            '/trayectoria/empresa-actual/motor-de-contratos/'
        ]);
        expect(createCareerRoutes([])).toEqual([]);
    });

    it('builds the projects page and one page per project', (): void => {
        expect(createProjectRoutes([PROJECT]).map((route: SiteRoute): string => route.metadata.path)).toEqual([
            '/proyectos/',
            '/proyectos/visto-bueno/'
        ]);
        expect(createProjectRoutes([])).toEqual([]);
    });

    it('declares the Visto Bueno cover and its five detail routes in reading order', (): void => {
        const prefix: string = '/proyectos/visto-bueno/';
        const paths: string[] = createProjectRoutes().map((route: SiteRoute): string => route.metadata.path).filter((
            routePath: string
        ): boolean => routePath.startsWith(prefix));

        expect(paths).toEqual([
            prefix,
            `${prefix}producto/`,
            `${prefix}expediente/`,
            `${prefix}contratos/`,
            `${prefix}ia-en-produccion/`,
            `${prefix}arquitectura/`
        ]);
    });

    it('builds one page per profile facet', (): void => {
        expect(createProfileRoutes([FACET]).map((route: SiteRoute): string => route.metadata.path)).toEqual(['/perfil/backend/']);
        expect(createProfileRoutes([])).toEqual([]);
    });

    it('links each section from the navigation only once it has content', (): void => {
        expect(createProjectsNavigation([])).toEqual([]);
        expect(createCareerNavigation([])).toEqual([]);
        expect(createProjectsNavigation([PROJECT])).toEqual([{ label: 'Proyectos', to: '/proyectos/' }]);
        expect(createCareerNavigation(EXPERIENCES_FIXTURE)).toEqual([{ label: 'Trayectoria', to: '/trayectoria/' }]);
    });
});
