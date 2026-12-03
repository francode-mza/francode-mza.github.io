import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { pageTitle, publishedPageMetadata, ROUTE_METADATA } from '@shared/seo/routeMetadata';
import { describe, expect, it } from 'vitest';

describe('route metadata', (): void => {
    it('publishes and indexes the home, and neither the not-found nor the error page', (): void => {
        expect(ROUTE_METADATA.home).toMatchObject({ isIndexable: true, isPublished: true, path: '/' });
        expect(ROUTE_METADATA.notFound).toMatchObject({ isIndexable: false, isPublished: false });
        expect(ROUTE_METADATA.routeError).toMatchObject({ isIndexable: false, isPublished: false });
    });

    it('titles every page with the site name', (): void => {
        expect(pageTitle('Proyectos')).toBe('Proyectos · Franco Ojeda');
    });

    it('describes a content page as published and indexable', (): void => {
        const metadata: RouteMetadata = publishedPageMetadata('/proyectos/x/', 'X', 'Un proyecto.');

        expect(metadata).toEqual({
            description: 'Un proyecto.',
            isIndexable: true,
            isPublished: true,
            path: '/proyectos/x/',
            title: 'X · Franco Ojeda'
        });
    });
});
