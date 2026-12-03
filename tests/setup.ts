import '@testing-library/jest-dom/vitest';
import { cleanup, configure } from '@testing-library/react';
import { afterAll, afterEach, beforeEach, vi } from 'vitest';
import { restorePristineDocument } from './isolation';
import { finderTimeoutMs, testTimeoutMs } from './timeouts';

if (finderTimeoutMs >= testTimeoutMs) {
    throw new Error('finderTimeoutMs must stay below testTimeoutMs so a real hang still fails with a finder message');
}
configure({ asyncUtilTimeout: finderTimeoutMs });

vi.resetModules();

beforeEach((): void => {
    window.history.pushState({}, '', '/');
    document.title = '';
    document.head.querySelectorAll('meta[name], meta[property], link[rel="canonical"]').forEach((tag): void => tag.remove());
    vi.stubGlobal(
        'matchMedia',
        (query: string) => ({
            addEventListener: (): void => {},
            addListener: (): void => {},
            dispatchEvent: (): boolean => false,
            matches: false,
            media: query,
            onchange: null,
            removeEventListener: (): void => {},
            removeListener: (): void => {}
        })
    );
    window.scrollTo = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();
});

afterEach((): void => {
    cleanup();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

afterAll((): void => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
    restorePristineDocument(document);
});
