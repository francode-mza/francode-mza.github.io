import { createSiteRoutes, publishedRoutes } from '@app/router/siteRoutes';
import type { ProfileSkill } from '@features/profile/domain/entities/ProfileSkill';
import { SKILL_SCORE_MAX } from '@features/profile/domain/policies/skillRadar';
import { PROFILE_SKILLS } from '@features/profile/ui/content/skills';
import type { SiteRoute } from '@shared/routing/siteRoute';
import { describe, expect, it } from 'vitest';

describe('the skills of the home radar', (): void => {
    it('draws a polygon of three to eight distinct axes', (): void => {
        expect(PROFILE_SKILLS.length).toBeGreaterThanOrEqual(3);
        expect(PROFILE_SKILLS.length).toBeLessThanOrEqual(8);
        expect(new Set(PROFILE_SKILLS.map((skill: ProfileSkill): string => skill.label)).size).toBe(PROFILE_SKILLS.length);
    });

    it('keeps every label short enough to fit beside its axis', (): void => {
        for (const skill of PROFILE_SKILLS) {
            expect(skill.label.length).toBeLessThanOrEqual(13);
        }
    });

    it('links every skill to a published page of the site', (): void => {
        const paths: ReadonlySet<string> = new Set(
            publishedRoutes(createSiteRoutes()).map((route: SiteRoute): string => route.metadata.path)
        );

        for (const skill of PROFILE_SKILLS) {
            expect(paths).toContain(skill.href);
            expect(skill.destination.trim()).not.toBe('');
        }
    });

    it('scores every skill with a whole number from one to the maximum', (): void => {
        for (const skill of PROFILE_SKILLS) {
            expect(Number.isInteger(skill.score)).toBe(true);
            expect(skill.score).toBeGreaterThanOrEqual(1);
            expect(skill.score).toBeLessThanOrEqual(SKILL_SCORE_MAX);
        }
    });
});
