import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { INDEXABLE_ROUTES, PUBLISHED_ROUTES, ROUTE_METADATA } from '@shared/seo/routeMetadata';
import { describe, expect, it } from 'vitest';

const ALL_ROUTES: readonly RouteMetadata[] = Object.values(ROUTE_METADATA);

describe('route metadata', (): void => {
    it('publishes and indexes the home only, for now', (): void => {
        expect(PUBLISHED_ROUTES).toEqual([ROUTE_METADATA.home]);
        expect(INDEXABLE_ROUTES).toEqual([ROUTE_METADATA.home]);
    });

    it('never indexes a page it does not publish', (): void => {
        for (const metadata of INDEXABLE_ROUTES) {
            expect(metadata.isPublished).toBe(true);
        }
    });

    it('ends every published path in a slash so Pages serves it with no redirect', (): void => {
        for (const metadata of PUBLISHED_ROUTES) {
            expect(metadata.path).toMatch(/^\/(.+\/)?$/);
        }
    });

    it('keeps indexable titles and descriptions within what search results show', (): void => {
        for (const metadata of INDEXABLE_ROUTES) {
            expect(metadata.title.length).toBeLessThanOrEqual(65);
            expect(metadata.description.length).toBeLessThanOrEqual(160);
        }
    });

    it('gives every route a distinct title', (): void => {
        expect(new Set(ALL_ROUTES.map((metadata: RouteMetadata): string => metadata.title)).size).toBe(ALL_ROUTES.length);
    });
});
