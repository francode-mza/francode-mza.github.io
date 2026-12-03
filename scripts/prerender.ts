import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSiteRoutes, indexableMetadata, publishedRoutes } from '../src/app/router/siteRoutes';
import { buildPageDocument } from '../src/app/seo/pageDocument';
import type { BuildManifest } from '../src/app/seo/pageStylesheets';
import { pageStylesheetTags } from '../src/app/seo/pageStylesheets';
import { renderRouteMarkup } from '../src/app/seo/renderRouteMarkup';
import type { SiteRoute } from '../src/shared/routing/siteRoute';
import { buildRobotsTxt, buildSitemapXml } from '../src/shared/seo/crawlerFiles';
import { buildLlmsTxt } from '../src/shared/seo/llmsTxt';
import type { RouteMetadata } from '../src/shared/seo/routeMetadata';
import { ROUTE_METADATA } from '../src/shared/seo/routeMetadata';

interface PrerenderedPage {
    readonly location: string;
    readonly metadata: RouteMetadata;
    readonly outputPath: string;
    readonly pageModules: readonly string[];
}

const distDirectory: string = fileURLToPath(new URL('../dist/', import.meta.url));
const manifestDirectory: string = path.join(distDirectory, '.vite');

function toOutputPath(routePath: string): string {
    return path.join(routePath.replace(/^\/|\/$/g, ''), 'index.html');
}

const siteRoutes: readonly SiteRoute[] = createSiteRoutes();
const template: string = await fs.readFile(path.join(distDirectory, 'index.html'), 'utf8');
const manifest: BuildManifest = JSON.parse(await fs.readFile(path.join(manifestDirectory, 'manifest.json'), 'utf8')) as BuildManifest;
const pages: readonly PrerenderedPage[] = [
    ...publishedRoutes(siteRoutes).map((route: SiteRoute): PrerenderedPage => ({
        location: route.metadata.path,
        metadata: route.metadata,
        outputPath: toOutputPath(route.metadata.path),
        pageModules: [route.pageModule]
    })),
    { location: '/pagina-no-encontrada/', metadata: ROUTE_METADATA.notFound, outputPath: '404.html', pageModules: [] }
];

for (const page of pages) {
    const html: string = buildPageDocument(template, {
        markup: await renderRouteMarkup(page.location),
        metadata: page.metadata,
        stylesheetTags: pageStylesheetTags(manifest, page.pageModules)
    });
    const target: string = path.join(distDirectory, page.outputPath);

    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, html, 'utf8');
    console.log(`prerendered ${page.location} -> ${page.outputPath}`);
}

await fs.writeFile(path.join(distDirectory, 'sitemap.xml'), buildSitemapXml(indexableMetadata(siteRoutes)), 'utf8');
await fs.writeFile(path.join(distDirectory, 'robots.txt'), buildRobotsTxt(), 'utf8');
await fs.writeFile(path.join(distDirectory, 'llms.txt'), buildLlmsTxt(indexableMetadata(siteRoutes)), 'utf8');
await fs.rm(manifestDirectory, { force: true, recursive: true });
console.log('wrote sitemap.xml, robots.txt and llms.txt');
