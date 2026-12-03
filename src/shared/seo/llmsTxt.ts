import { toCanonicalUrl } from '@shared/seo/documentHead';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { INDEXABLE_ROUTES, ROUTE_METADATA, SITE_NAME } from '@shared/seo/routeMetadata';

export function buildLlmsTxt(routes: readonly RouteMetadata[] = INDEXABLE_ROUTES): string {
    const pages: string = routes.map((metadata: RouteMetadata): string =>
        `- [${metadata.title}](${toCanonicalUrl(metadata.path)}): ${metadata.description}`
    ).join('\n');

    return `# ${SITE_NAME}\n\n> ${ROUTE_METADATA.home.description}\n\n## Páginas\n\n${pages}\n`;
}
