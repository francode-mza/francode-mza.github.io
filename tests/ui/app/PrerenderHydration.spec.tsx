import { App } from '@app/App';
import { createAppRoutes, resolveLazyRoutes } from '@app/router/createAppRouter';
import { renderRouteMarkup } from '@app/seo/renderRouteMarkup';
import { act, screen } from '@testing-library/react';
import { createElement, StrictMode } from 'react';
import { hydrateRoot, type Root } from 'react-dom/client';
import { redirect, type RouteObject } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';

describe('prerender and hydration', (): void => {
    let root: Root | undefined;

    afterEach((): void => {
        act((): void => root?.unmount());
        root = undefined;
        document.body.innerHTML = '';
    });

    it('prerenders the home without the router hydration script', async (): Promise<void> => {
        const markup: string = await renderRouteMarkup('/');

        expect(markup).toContain('<h1 class="fc-hero__title" id="home-title">Franco Ojeda</h1>');
        expect(markup).not.toContain('<script');
    });

    it('prerenders the not-found page for an unknown location', async (): Promise<void> => {
        expect(await renderRouteMarkup('/pagina-no-encontrada/')).toContain('Esta página no existe');
    });

    it('refuses a location that answers with a redirect', async (): Promise<void> => {
        const routes: RouteObject[] = [{ path: '/', loader: (): Response => redirect('/otra/') }];

        await expect(renderRouteMarkup('/', routes)).rejects.toThrow('Route / answered with a redirect instead of markup.');
    });

    it('hydrates the prerendered home without a hydration error', async (): Promise<void> => {
        const errors = vi.spyOn(console, 'error').mockImplementation((): void => undefined);
        const container: HTMLDivElement = document.createElement('div');
        const recoverable: unknown[] = [];

        container.innerHTML = await renderRouteMarkup('/');
        document.body.append(container);

        const routes: RouteObject[] = await resolveLazyRoutes(createAppRoutes(), '/');

        act((): void => {
            root = hydrateRoot(container, createElement(StrictMode, null, createElement(App, { routes })), {
                onRecoverableError: (error: unknown): void => {
                    recoverable.push(error);
                }
            });
        });

        expect(await screen.findByRole('heading', { level: 1, name: 'Franco Ojeda' })).toBeInTheDocument();
        expect(recoverable).toEqual([]);
        expect(errors.mock.calls.filter(([message]: unknown[]): boolean => String(message).includes('hydrat'))).toEqual([]);
    });
});
