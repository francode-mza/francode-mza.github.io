import { createSiteRoutes } from '@app/router/siteRoutes';
import type { SiteRoute } from '@shared/routing/siteRoute';
import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

const INTERNAL_HREF: RegExp = /href="(\/[^"]*)"/g;

async function renderPage(route: SiteRoute): Promise<string> {
    const page: ReactElement = await route.loadPage();
    return renderToStaticMarkup(<MemoryRouter initialEntries={[route.metadata.path]}>{page}</MemoryRouter>);
}

describe('internal links of the published content', (): void => {
    it('lead to published routes, and to anchors that exist on them', async (): Promise<void> => {
        const pages: Map<string, string> = new Map();

        for (const route of createSiteRoutes()) {
            pages.set(route.metadata.path, await renderPage(route));
        }

        for (const [from, markup] of pages) {
            for (const match of markup.matchAll(INTERNAL_HREF)) {
                const href: string = match[1] ?? '';
                const [pathname = '', anchor] = href.split('#');

                expect(pages.has(pathname), `${from} links to ${href}`).toBe(true);

                if (anchor !== undefined) {
                    expect(pages.get(pathname), `${from} links to ${href}`).toContain(`id="${anchor}"`);
                }
            }
        }
    });
});
