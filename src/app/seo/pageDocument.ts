import { CONTENT_SECURITY_POLICY } from '@app/seo/contentSecurityPolicy';
import { buildHeadTags, buildStructuredData, canonicalUrlFor } from '@shared/seo/documentHead';
import type { RouteMetadata } from '@shared/seo/routeMetadata';

export interface PageDocumentInput {
    readonly markup: string;
    readonly metadata: RouteMetadata;
    readonly stylesheetTags: readonly string[];
}

interface TemplateAnchor {
    readonly name: string;
    readonly pattern: RegExp;
}

const CHARSET_PATTERN: RegExp = /<meta charset="UTF-8" \/>/;
const TITLE_PATTERN: RegExp = /<title>[^<]*<\/title>/;
const ENTRY_STYLESHEET_PATTERN: RegExp = /<link rel="stylesheet"[^>]*>/;
const ROOT_PATTERN: RegExp = /<div id="root"><\/div>/;

const TEMPLATE_ANCHORS: readonly TemplateAnchor[] = [
    { name: 'the charset meta tag', pattern: CHARSET_PATTERN },
    { name: 'the title', pattern: TITLE_PATTERN },
    { name: 'the entry stylesheet', pattern: ENTRY_STYLESHEET_PATTERN },
    { name: 'the empty root element', pattern: ROOT_PATTERN }
];

export function escapeHtml(value: string): string {
    return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function renderHeadTags(metadata: RouteMetadata): string {
    const canonicalUrl: string | null = canonicalUrlFor(metadata);
    const tags: string[] = canonicalUrl === null
        ? []
        : [`<link rel="canonical" href="${escapeHtml(canonicalUrl)}">`, `<meta property="og:url" content="${escapeHtml(canonicalUrl)}">`];

    for (const tag of buildHeadTags(metadata)) {
        tags.push(`<meta ${tag.attribute}="${tag.key}" content="${escapeHtml(tag.content)}">`);
    }

    tags.push(`<script type="application/ld+json">${buildStructuredData().replaceAll('<', '\\u003c')}</script>`);
    tags.push(`<title>${escapeHtml(metadata.title)}</title>`);

    return tags.join('\n        ');
}

export function buildPageDocument(template: string, page: PageDocumentInput): string {
    for (const anchor of TEMPLATE_ANCHORS) {
        if (!anchor.pattern.test(template)) {
            throw new Error(`The page template lacks ${anchor.name}.`);
        }
    }

    return template.replace(
        CHARSET_PATTERN,
        (charset: string): string => `${charset}\n        <meta http-equiv="Content-Security-Policy" content="${CONTENT_SECURITY_POLICY}">`
    ).replace(TITLE_PATTERN, (): string => renderHeadTags(page.metadata)).replace(
        ENTRY_STYLESHEET_PATTERN,
        (entry: string): string => [entry, ...page.stylesheetTags].join('\n        ')
    ).replace(ROOT_PATTERN, (): string => `<div id="root">${page.markup}</div>`);
}
