import { toCanonicalUrl } from '@shared/seo/documentHead';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { INDEXABLE_ROUTES } from '@shared/seo/routeMetadata';

export function buildSitemapXml(routes: readonly RouteMetadata[] = INDEXABLE_ROUTES): string {
    const urls: string = routes.map((metadata: RouteMetadata): string =>
        `  <url>\n    <loc>${toCanonicalUrl(metadata.path)}</loc>\n  </url>`
    ).join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function buildRobotsTxt(): string {
    return `User-agent: *\nAllow: /\n\nSitemap: ${toCanonicalUrl('/sitemap.xml')}\n`;
}
