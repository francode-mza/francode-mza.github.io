import { App } from '@app/App';
import { createAppRoutes, resolveLazyRoutes } from '@app/router/createAppRouter';
import { createSiteRoutes } from '@app/router/siteRoutes';
import { renderRouteMarkup } from '@app/seo/renderRouteMarkup';
import type { SiteRoute } from '@shared/routing/siteRoute';
import { act, screen } from '@testing-library/react';
import { FIXTURE_SITE_ROUTES } from '@tests/fixtures/content';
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

        expect(markup).toContain('<h1 class="fc-profile__name" id="perfil-title">Franco Ojeda</h1>');
        expect(markup).not.toContain('href="/perfil/"');
        expect(markup).toContain('id="habilidades-titulo">Perfil técnico · IA</h2>');
        expect(markup).toContain('aria-label="LEAD: AI native"');
        expect(markup).toContain('aria-label="PRODUCTO: POC → MVP → PRODUCCIÓN"');
        expect(markup).toContain('aria-label="BACKEND: SDD · RAG · integración"');
        expect(markup).toContain('aria-label="ARQUITECTURA: Criterio · alternativas"');
        expect(markup).toContain('id="que-hago-titulo">Qué hago</h2>');
        expect(markup).toContain('href="/perfil/backend/"');
        expect(markup).not.toContain('<script');
    });

    it('prerenders the not-found page for an unknown location', async (): Promise<void> => {
        expect(await renderRouteMarkup('/pagina-no-encontrada/')).toContain('Esta página no existe');
    });

    it('answers the retired profile index with the not-found page', async (): Promise<void> => {
        expect(await renderRouteMarkup('/perfil/')).toContain('Esta página no existe');
    });

    it('refuses a location that answers with a redirect', async (): Promise<void> => {
        const routes: RouteObject[] = [{ path: '/', loader: (): Response => redirect('/otra/') }];

        await expect(renderRouteMarkup('/', routes)).rejects.toThrow('Route / answered with a redirect instead of markup.');
    });

    it.each([
        ['/', 'Franco Ojeda', FIXTURE_SITE_ROUTES],
        ['/perfil/backend/', 'Backend', FIXTURE_SITE_ROUTES],
        ['/proyectos/visto-bueno/', 'Visto Bueno', createSiteRoutes()],
        ['/proyectos/visto-bueno/contratos/', 'Contratos', createSiteRoutes()],
        ['/trayectoria/', 'Trayectoria', FIXTURE_SITE_ROUTES]
    ])(
        'hydrates the prerendered page %s without a hydration error',
        async (location: string, heading: string, siteRoutes: readonly SiteRoute[]): Promise<void> => {
            const errors = vi.spyOn(console, 'error').mockImplementation((): void => undefined);
            const container: HTMLDivElement = document.createElement('div');
            const recoverable: unknown[] = [];

            container.innerHTML = await renderRouteMarkup(location, createAppRoutes(siteRoutes));
            document.body.append(container);
            window.history.replaceState(null, '', location);

            const routes: RouteObject[] = await resolveLazyRoutes(createAppRoutes(siteRoutes), location);

            act((): void => {
                root = hydrateRoot(container, createElement(StrictMode, null, createElement(App, { routes })), {
                    onRecoverableError: (error: unknown): void => {
                        recoverable.push(error);
                    }
                });
            });

            expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
            expect(recoverable).toEqual([]);
            expect(errors.mock.calls.filter(([message]: unknown[]): boolean => String(message).includes('hydrat'))).toEqual([]);
        }
    );
});
