import { prefersReducedMotion } from '@shared/motion/prefersReducedMotion';
import type { ReactElement } from 'react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function ScrollToLocation(): ReactElement | null {
    const { hash, pathname } = useLocation();

    useEffect((): void => {
        const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';

        if (hash === '') {
            window.scrollTo({ behavior: 'auto', left: 0, top: 0 });

            return;
        }

        const target: Element | null = document.querySelector(hash);

        if (target !== null) {
            target.scrollIntoView({ behavior, block: 'start' });
        }
    }, [hash, pathname]);

    return null;
}
