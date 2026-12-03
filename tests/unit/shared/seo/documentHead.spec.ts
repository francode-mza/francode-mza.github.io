import type { HeadTag } from '@shared/seo/documentHead';
import { buildHeadTags, buildStructuredData, canonicalUrlFor, toCanonicalUrl } from '@shared/seo/documentHead';
import { ROUTE_METADATA } from '@shared/seo/routeMetadata';
import { describe, expect, it } from 'vitest';

function contentOf(tags: readonly HeadTag[], key: string): string | undefined {
    return tags.find((tag: HeadTag): boolean => tag.key === key)?.content;
}

describe('document head', (): void => {
    it('builds canonical urls on the site domain', (): void => {
        expect(toCanonicalUrl('/proyectos/')).toBe('https://francode-mza.github.io/proyectos/');
    });

    it('gives a canonical url only to indexable routes', (): void => {
        expect(canonicalUrlFor(ROUTE_METADATA.home)).toBe('https://francode-mza.github.io/');
        expect(canonicalUrlFor(ROUTE_METADATA.notFound)).toBeNull();
    });

    it('describes an indexable route for search engines and link previews', (): void => {
        const tags: readonly HeadTag[] = buildHeadTags(ROUTE_METADATA.home);

        expect(contentOf(tags, 'robots')).toBe('index, follow');
        expect(contentOf(tags, 'og:title')).toBe(ROUTE_METADATA.home.title);
        expect(contentOf(tags, 'og:locale')).toBe('es_AR');
        expect(contentOf(tags, 'twitter:card')).toBe('summary');
        expect(contentOf(tags, 'og:url')).toBeUndefined();
    });

    it('keeps a non-indexable route out of the index', (): void => {
        expect(contentOf(buildHeadTags(ROUTE_METADATA.notFound), 'robots')).toBe('noindex, follow');
    });

    it('declares the owner as a person with his public profiles', (): void => {
        const graph: Record<string, unknown>[] = (JSON.parse(buildStructuredData()) as { '@graph': Record<string, unknown>[]; })['@graph'];

        expect(graph[0]).toMatchObject({
            '@type': 'Person',
            name: 'Franco Ojeda',
            sameAs: ['https://github.com/francode-mza', 'https://www.linkedin.com/in/franco-ojeda-tech/']
        });
        expect(graph[1]).toMatchObject({
            '@type': 'WebSite',
            author: { '@id': 'https://francode-mza.github.io/#person' },
            inLanguage: 'es-AR'
        });
    });
});
