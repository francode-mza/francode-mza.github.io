import type { ProfileFacetList } from '@features/profile/domain/entities/ProfileFacetList';
import { PROFILE_FACETS } from '@features/profile/ui/content/facets';
import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import { describe, expect, it } from 'vitest';

describe.each(PROFILE_FACETS.map((facet: ProfileFacetEntry): [string, ProfileFacetEntry] => [facet.slug, facet]))(
    'the «Qué hago» content of %s',
    (_slug: string, facet: ProfileFacetEntry): void => {
        it('opens with an intro and three or four key points of one sentence each', (): void => {
            expect(facet.intro.trim()).not.toBe('');
            expect(facet.highlights.length).toBeGreaterThanOrEqual(3);
            expect(facet.highlights.length).toBeLessThanOrEqual(4);

            for (const highlight of facet.highlights) {
                expect(highlight).toMatch(/^[^.]+\.$/);
            }
        });

        it('closes with one or more titled lists of distinct items', (): void => {
            expect(facet.lists.length).toBeGreaterThan(0);
            expect(new Set(facet.lists.map((list: ProfileFacetList): string => list.title)).size).toBe(facet.lists.length);

            for (const list of facet.lists) {
                expect(list.title.trim()).not.toBe('');
                expect(list.items.length).toBeGreaterThan(0);
                expect(new Set(list.items).size).toBe(list.items.length);
            }
        });
    }
);
