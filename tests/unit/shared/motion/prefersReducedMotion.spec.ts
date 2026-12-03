import { prefersReducedMotion } from '@shared/motion/prefersReducedMotion';
import { describe, expect, it, vi } from 'vitest';

describe('prefersReducedMotion', (): void => {
    it('reads the reduced-motion media query', (): void => {
        vi.stubGlobal('matchMedia', (query: string) => ({ matches: query === '(prefers-reduced-motion: reduce)', media: query }));

        expect(prefersReducedMotion()).toBe(true);
    });

    it('answers no when the user did not ask for reduced motion', (): void => {
        expect(prefersReducedMotion()).toBe(false);
    });

    it('answers no when the browser cannot evaluate media queries', (): void => {
        vi.stubGlobal('matchMedia', undefined);

        expect(prefersReducedMotion()).toBe(false);
    });
});
