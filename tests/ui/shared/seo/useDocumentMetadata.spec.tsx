import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { ROUTE_METADATA } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

function canonicalHref(): string | undefined {
    return document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
}

function ogUrl(): string | undefined {
    return document.head.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.content;
}

describe('useDocumentMetadata', (): void => {
    it('updates the tags the prerendered page already carries instead of adding new ones', (): void => {
        const description: HTMLMetaElement = document.createElement('meta');
        const canonical: HTMLLinkElement = document.createElement('link');

        description.name = 'description';
        description.content = 'Lo que dejó el prerender';
        canonical.rel = 'canonical';
        canonical.href = 'https://example.com/';
        document.head.append(description, canonical);

        renderHook((): void => useDocumentMetadata(ROUTE_METADATA.home));

        expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
        expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
        expect(description.content).toBe(ROUTE_METADATA.home.description);
        expect(canonical.href).toBe('https://francode-mza.github.io/');
        expect(ogUrl()).toBe('https://francode-mza.github.io/');
    });

    it('writes a non-indexable page without canonical url', (): void => {
        renderHook((): void => useDocumentMetadata(ROUTE_METADATA.notFound));

        expect(document.title).toBe(ROUTE_METADATA.notFound.title);
        expect(document.head.querySelector<HTMLMetaElement>('meta[name="robots"]')?.content).toBe('noindex, follow');
        expect(canonicalHref()).toBeUndefined();
        expect(ogUrl()).toBeUndefined();
    });

    it('drops the canonical url when the visitor moves to a non-indexable page', (): void => {
        const { rerender } = renderHook((metadata: RouteMetadata): void => useDocumentMetadata(metadata), {
            initialProps: ROUTE_METADATA.home
        });

        expect(canonicalHref()).toBe('https://francode-mza.github.io/');

        rerender(ROUTE_METADATA.notFound);

        expect(canonicalHref()).toBeUndefined();
        expect(ogUrl()).toBeUndefined();
        expect(document.title).toBe(ROUTE_METADATA.notFound.title);
    });
});
