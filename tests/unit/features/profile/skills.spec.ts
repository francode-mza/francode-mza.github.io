import { createSiteRoutes, publishedRoutes } from '@app/router/siteRoutes';
import { SKILL_SCORE_MAX } from '@features/profile/domain/policies/skillRadar';
import { PROFILE_FACETS } from '@features/profile/ui/content/facets';
import { profileFacetPath } from '@features/profile/ui/routes/profileRoutes';
import type { SiteRoute } from '@shared/routing/siteRoute';
import { describe, expect, it } from 'vitest';

describe('the skills of the home radar', (): void => {
    it('draws the six facets in clockwise order starting at the top', (): void => {
        expect(PROFILE_FACETS.map(facet => facet.slug)).toEqual(['backend', 'producto', 'interfaces', 'ia', 'liderazgo', 'calidad']);
    });

    it('keeps every title short enough to fit beside its axis', (): void => {
        for (const facet of PROFILE_FACETS) {
            expect(facet.title.length).toBeLessThanOrEqual(13);
        }
    });

    it('links every axis to its published facet page', (): void => {
        const paths: ReadonlySet<string> = new Set(
            publishedRoutes(createSiteRoutes()).map((route: SiteRoute): string => route.metadata.path)
        );

        for (const facet of PROFILE_FACETS) {
            expect(paths).toContain(profileFacetPath(facet.slug));
        }
    });

    it('scores every skill with a whole number from one to the maximum', (): void => {
        for (const facet of PROFILE_FACETS) {
            expect(Number.isInteger(facet.score)).toBe(true);
            expect(facet.score).toBeGreaterThanOrEqual(1);
            expect(facet.score).toBeLessThanOrEqual(SKILL_SCORE_MAX);
        }
    });
});
