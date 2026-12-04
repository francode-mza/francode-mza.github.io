import { PROJECTS } from '@features/projects/ui/content/projects';
import { describe, expect, it } from 'vitest';

describe('the projects list', (): void => {
    it('names the vertical of every project in one short word', (): void => {
        for (const project of PROJECTS) {
            expect(project.vertical).toMatch(/^\S{2,12}$/);
        }
    });
});
