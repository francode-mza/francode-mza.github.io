import { SiteLayout } from '@app/layout/SiteLayout';
import { NotFoundPage } from '@app/router/NotFoundPage';
import { RouteErrorBoundary } from '@app/router/RouteErrorBoundary';
import { createSiteRoutes } from '@app/router/siteRoutes';
import type { SiteRoute } from '@shared/routing/siteRoute';
import { createElement } from 'react';
import { createBrowserRouter, matchRoutes, Outlet, type RouteObject } from 'react-router-dom';

function toRouteObject(route: SiteRoute): RouteObject {
    const lazy = async (): Promise<Pick<RouteObject, 'element'>> => ({ element: await route.loadPage() });

    return route.metadata.path === '/' ? { index: true, lazy } : { lazy, path: route.metadata.path.replace(/^\/|\/$/g, '') };
}

export function createAppRoutes(siteRoutes: readonly SiteRoute[] = createSiteRoutes()): RouteObject[] {
    return [{
        element: createElement(SiteLayout),
        path: '/',
        children: [{
            element: createElement(Outlet),
            errorElement: createElement(RouteErrorBoundary),
            children: [...siteRoutes.map(toRouteObject), { path: '*', element: createElement(NotFoundPage) }]
        }]
    }];
}

export async function resolveLazyRoutes(routes: RouteObject[], pathname: string): Promise<RouteObject[]> {
    const matched: RouteObject[] = (matchRoutes(routes, pathname) ?? []).map((match): RouteObject => match.route);

    for (const route of matched) {
        if (typeof route.lazy === 'function') {
            Object.assign(route, await route.lazy(), { lazy: undefined });
        }
    }

    return routes;
}

export function createAppRouter(routes: RouteObject[] = createAppRoutes()): ReturnType<typeof createBrowserRouter> {
    return createBrowserRouter(routes);
}
