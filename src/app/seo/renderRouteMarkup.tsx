import { createAppRoutes } from '@app/router/createAppRouter';
import { SITE_OWNER } from '@shared/identity/siteOwner';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, type RouteObject, StaticRouterProvider } from 'react-router-dom';

export async function renderRouteMarkup(location: string, routes: RouteObject[] = createAppRoutes()): Promise<string> {
    const handler = createStaticHandler(routes);
    const context = await handler.query(new Request(`${SITE_OWNER.siteUrl}${location}`));

    if (context instanceof Response) {
        throw new Error(`Route ${location} answered with a redirect instead of markup.`);
    }

    return renderToString(
        <StaticRouterProvider context={context} hydrate={false} router={createStaticRouter(handler.dataRoutes, context)} />
    );
}
