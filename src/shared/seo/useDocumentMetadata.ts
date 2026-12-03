import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { useEffect } from 'react';

function upsertNamedMeta(name: string, content: string): void {
    const existing: HTMLMetaElement | null = document.head.querySelector(`meta[name="${name}"]`);

    if (existing !== null) {
        existing.content = content;

        return;
    }

    const created: HTMLMetaElement = document.createElement('meta');

    created.name = name;
    created.content = content;
    document.head.append(created);
}

export function useDocumentMetadata(metadata: RouteMetadata): void {
    useEffect((): void => {
        document.title = metadata.title;
        upsertNamedMeta('description', metadata.description);
        upsertNamedMeta('robots', metadata.isIndexable ? 'index, follow' : 'noindex, follow');
    }, [metadata]);
}
