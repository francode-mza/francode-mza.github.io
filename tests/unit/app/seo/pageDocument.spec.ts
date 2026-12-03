import { CONTENT_SECURITY_POLICY } from '@app/seo/contentSecurityPolicy';
import { buildPageDocument, escapeHtml } from '@app/seo/pageDocument';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { ROUTE_METADATA } from '@shared/seo/routeMetadata';
import { describe, expect, it } from 'vitest';

const TEMPLATE: string = [
    '<!doctype html>',
    '<html lang="es-AR">',
    '    <head>',
    '        <meta charset="UTF-8" />',
    '        <title>Plantilla</title>',
    '        <script type="module" crossorigin src="/assets/index.js"></script>',
    '        <link rel="stylesheet" crossorigin href="/assets/index.css">',
    '    </head>',
    '    <body>',
    '        <div id="root"></div>',
    '    </body>',
    '</html>'
].join('\n');

function build(metadata: RouteMetadata = ROUTE_METADATA.home, markup: string = '<h1>Hola</h1>'): string {
    return buildPageDocument(TEMPLATE, { markup, metadata, stylesheetTags: ['<link rel="stylesheet" href="/assets/home.css">'] });
}

describe('page document', (): void => {
    it('declares the content security policy right after the charset', (): void => {
        expect(build()).toContain(
            `<meta charset="UTF-8" />\n        <meta http-equiv="Content-Security-Policy" content="${CONTENT_SECURITY_POLICY}">`
        );
    });

    it('allows only same-origin scripts and styles', (): void => {
        expect(CONTENT_SECURITY_POLICY).toContain("script-src 'self'");
        expect(CONTENT_SECURITY_POLICY).toContain("style-src 'self'");
        expect(CONTENT_SECURITY_POLICY).not.toContain('unsafe-inline');
    });

    it('replaces the template title with the route head', (): void => {
        const html: string = build();

        expect(html).not.toContain('<title>Plantilla</title>');
        expect(html).toContain(`<title>${ROUTE_METADATA.home.title}</title>`);
        expect(html).toContain('<link rel="canonical" href="https://francode-mza.github.io/">');
        expect(html).toContain('<meta property="og:url" content="https://francode-mza.github.io/">');
        expect(html).toContain('<meta name="robots" content="index, follow">');
        expect(html).toContain('<script type="application/ld+json">{"@context":"https://schema.org"');
    });

    it('writes no canonical url for a non-indexable route', (): void => {
        const html: string = build(ROUTE_METADATA.notFound);

        expect(html).not.toContain('rel="canonical"');
        expect(html).not.toContain('og:url');
        expect(html).toContain('<meta name="robots" content="noindex, follow">');
    });

    it('links the page stylesheets after the entry stylesheet', (): void => {
        expect(build()).toContain(
            '<link rel="stylesheet" crossorigin href="/assets/index.css">\n        <link rel="stylesheet" href="/assets/home.css">'
        );
    });

    it('places the markup in the root element verbatim', (): void => {
        expect(build(ROUTE_METADATA.home, '<p>$& y $1</p>')).toContain('<div id="root"><p>$& y $1</p></div>');
    });

    it('escapes the metadata it writes into attributes and the title', (): void => {
        const html: string = build({ ...ROUTE_METADATA.home, description: 'Uno "dos" & <tres>', title: 'A & B' });

        expect(html).toContain('<meta name="description" content="Uno &quot;dos&quot; &amp; &lt;tres&gt;">');
        expect(html).toContain('<title>A &amp; B</title>');
        expect(escapeHtml('<&">')).toBe('&lt;&amp;&quot;&gt;');
    });

    it.each([['the charset meta tag', '<meta charset="UTF-8" />'], ['the title', '<title>Plantilla</title>'], [
        'the entry stylesheet',
        '<link rel="stylesheet" crossorigin href="/assets/index.css">'
    ], ['the empty root element', '<div id="root"></div>']])('refuses a template that lacks %s', (name: string, anchor: string): void => {
        expect((): string =>
            buildPageDocument(TEMPLATE.replace(anchor, ''), { markup: '', metadata: ROUTE_METADATA.home, stylesheetTags: [] })
        ).toThrow(`The page template lacks ${name}.`);
    });
});
