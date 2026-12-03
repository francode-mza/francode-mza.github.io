import { SITE_OWNER } from '@shared/identity/siteOwner';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { SITE_NAME } from '@shared/seo/routeMetadata';

export interface HeadTag {
    readonly attribute: 'name' | 'property';
    readonly content: string;
    readonly key: string;
}

export function toCanonicalUrl(path: string): string {
    return `${SITE_OWNER.siteUrl}${path}`;
}

export function canonicalUrlFor(metadata: RouteMetadata): string | null {
    return metadata.isIndexable ? toCanonicalUrl(metadata.path) : null;
}

export function buildHeadTags(metadata: RouteMetadata): readonly HeadTag[] {
    return [
        { attribute: 'name', content: metadata.description, key: 'description' },
        { attribute: 'name', content: metadata.isIndexable ? 'index, follow' : 'noindex, follow', key: 'robots' },
        { attribute: 'property', content: 'website', key: 'og:type' },
        { attribute: 'property', content: 'es_AR', key: 'og:locale' },
        { attribute: 'property', content: SITE_NAME, key: 'og:site_name' },
        { attribute: 'property', content: metadata.title, key: 'og:title' },
        { attribute: 'property', content: metadata.description, key: 'og:description' },
        { attribute: 'name', content: 'summary', key: 'twitter:card' },
        { attribute: 'name', content: metadata.title, key: 'twitter:title' },
        { attribute: 'name', content: metadata.description, key: 'twitter:description' }
    ];
}

export function buildStructuredData(): string {
    const homeUrl: string = toCanonicalUrl('/');

    return JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [{
            '@id': `${homeUrl}#person`,
            '@type': 'Person',
            name: SITE_OWNER.name,
            sameAs: [SITE_OWNER.githubUrl, SITE_OWNER.linkedinUrl],
            url: homeUrl
        }, {
            '@id': `${homeUrl}#website`,
            '@type': 'WebSite',
            author: { '@id': `${homeUrl}#person` },
            inLanguage: 'es-AR',
            name: SITE_NAME,
            url: homeUrl
        }]
    });
}
