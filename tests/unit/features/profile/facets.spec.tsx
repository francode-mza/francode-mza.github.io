import { PROFILE_FACETS } from '@features/profile/ui/content/facets';
import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

describe.each(PROFILE_FACETS.map((facet: ProfileFacetEntry): [string, ProfileFacetEntry] => [facet.slug, facet]))(
    'the subsections of %s',
    (_slug: string, facet: ProfileFacetEntry): void => {
        it('have distinct titles and anchor slugs', (): void => {
            expect(facet.sections.length).toBeGreaterThan(0);
            expect(new Set(facet.sections.map(section => section.title)).size).toBe(facet.sections.length);
            expect(new Set(facet.sections.map(section => section.slug)).size).toBe(facet.sections.length);

            for (const section of facet.sections) {
                expect(section.slug).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
                expect(section.title.trim()).not.toBe('');
            }
        });

        it('link to evidence in their prose', (): void => {
            for (const section of facet.sections) {
                const markup: string = renderToStaticMarkup(
                    <MemoryRouter>
                        <section.Body />
                    </MemoryRouter>
                );
                const content: Document = new DOMParser().parseFromString(markup, 'text/html');
                const evidence: HTMLAnchorElement | null = content.querySelector('p a[href^="/proyectos/"], p a[href^="/trayectoria/"]');
                expect(evidence?.textContent).toMatch(/\S/);
            }
        });
    }
);
