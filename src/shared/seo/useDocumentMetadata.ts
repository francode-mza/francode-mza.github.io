import type { HeadTag } from '@shared/seo/documentHead';
import { buildHeadTags, canonicalUrlFor } from '@shared/seo/documentHead';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { useEffect } from 'react';

function upsertMetaTag({ attribute, content, key }: HeadTag): void {
    const existing: HTMLMetaElement | null = document.head.querySelector(`meta[${attribute}="${key}"]`);

    if (existing !== null) {
        existing.content = content;

        return;
    }

    const created: HTMLMetaElement = document.createElement('meta');

    created.setAttribute(attribute, key);
    created.content = content;
    document.head.append(created);
}

function removeElement(selector: string): void {
    document.head.querySelector(selector)?.remove();
}

function upsertCanonicalLink(href: string): void {
    const existing: HTMLLinkElement | null = document.head.querySelector('link[rel="canonical"]');

    if (existing !== null) {
        existing.href = href;

        return;
    }

    const created: HTMLLinkElement = document.createElement('link');

    created.rel = 'canonical';
    created.href = href;
    document.head.append(created);
}

function syncCanonicalUrl(canonicalUrl: string | null): void {
    if (canonicalUrl === null) {
        removeElement('link[rel="canonical"]');
        removeElement('meta[property="og:url"]');

        return;
    }

    upsertCanonicalLink(canonicalUrl);
    upsertMetaTag({ attribute: 'property', content: canonicalUrl, key: 'og:url' });
}

export function useDocumentMetadata(metadata: RouteMetadata): void {
    useEffect((): void => {
        document.title = metadata.title;
        buildHeadTags(metadata).forEach(upsertMetaTag);
        syncCanonicalUrl(canonicalUrlFor(metadata));
    }, [metadata]);
}
