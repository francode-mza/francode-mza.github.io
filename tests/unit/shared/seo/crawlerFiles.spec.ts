import { buildRobotsTxt, buildSitemapXml } from '@shared/seo/crawlerFiles';
import { buildLlmsTxt } from '@shared/seo/llmsTxt';
import { ROUTE_METADATA } from '@shared/seo/routeMetadata';
import { describe, expect, it } from 'vitest';

describe('crawler files', (): void => {
    it('lists the indexable routes in the sitemap', (): void => {
        expect(buildSitemapXml([ROUTE_METADATA.home])).toBe(
            '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                + '  <url>\n    <loc>https://francode-mza.github.io/</loc>\n  </url>\n</urlset>\n'
        );
    });

    it('lists the routes it receives in the sitemap', (): void => {
        expect(buildSitemapXml([{ ...ROUTE_METADATA.home, path: '/proyectos/' }])).toContain(
            '<loc>https://francode-mza.github.io/proyectos/</loc>'
        );
    });

    it('allows every crawler and points it to the sitemap', (): void => {
        expect(buildRobotsTxt()).toBe('User-agent: *\nAllow: /\n\nSitemap: https://francode-mza.github.io/sitemap.xml\n');
    });

    it('summarizes the site and its indexable pages in llms.txt', (): void => {
        expect(buildLlmsTxt([ROUTE_METADATA.home])).toBe(
            '# Franco Ojeda\n\n> Portfolio de Franco Ojeda: perfil, proyectos y trayectoria laboral.\n\n## Páginas\n\n'
                + '- [Franco Ojeda · Perfil, proyectos y trayectoria](https://francode-mza.github.io/): '
                + 'Portfolio de Franco Ojeda: perfil, proyectos y trayectoria laboral.\n'
        );
    });
});
