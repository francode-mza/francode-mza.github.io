import { ROUTE_METADATA } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('useDocumentMetadata', (): void => {
    it('updates the meta tags already in the document instead of adding new ones', (): void => {
        const description: HTMLMetaElement = document.createElement('meta');

        description.name = 'description';
        description.content = 'Descripción anterior';
        document.head.append(description);

        renderHook((): void => useDocumentMetadata(ROUTE_METADATA.home));

        expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
        expect(description.content).toBe(ROUTE_METADATA.home.description);
    });

    it('creates the meta tags the document lacks', (): void => {
        renderHook((): void => useDocumentMetadata(ROUTE_METADATA.notFound));

        expect(document.title).toBe(ROUTE_METADATA.notFound.title);
        expect(document.head.querySelector<HTMLMetaElement>('meta[name="robots"]')?.content).toBe('noindex, follow');
    });
});
