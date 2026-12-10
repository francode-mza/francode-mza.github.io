import { useCallback } from 'react';
import { useSyncExternalStore } from 'react';

export function useMediaQuery(query: string): boolean {
    const subscribe = useCallback((onChange: () => void): () => void => {
        const media: MediaQueryList = window.matchMedia(query);

        media.addEventListener('change', onChange);

        return (): void => media.removeEventListener('change', onChange);
    }, [query]);

    return useSyncExternalStore(subscribe, (): boolean => window.matchMedia(query).matches, (): boolean => false);
}
