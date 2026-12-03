import { createAppRoutes, resolveLazyRoutes } from '@app/router/createAppRouter';
import type { RouteObject } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

function findHomeRoute(routes: RouteObject[]): RouteObject | undefined {
    return routes[0]?.children?.[0]?.children?.find((route: RouteObject): boolean => route.index === true);
}

describe('resolveLazyRoutes', (): void => {
    it('replaces the lazy page of the requested location with its element', async (): Promise<void> => {
        const routes: RouteObject[] = await resolveLazyRoutes(createAppRoutes(), '/');
        const home: RouteObject | undefined = findHomeRoute(routes);

        expect(home?.lazy).toBeUndefined();
        expect(home?.element).toBeDefined();
    });

    it('leaves the lazy pages of other locations untouched', async (): Promise<void> => {
        const routes: RouteObject[] = await resolveLazyRoutes(createAppRoutes(), '/no-existe/');

        expect(findHomeRoute(routes)?.lazy).toBeTypeOf('function');
    });

    it('returns the routes as they are when nothing matches', async (): Promise<void> => {
        const routes: RouteObject[] = [{ path: '/solo' }];

        expect(await resolveLazyRoutes(routes, '/otra')).toBe(routes);
    });
});
