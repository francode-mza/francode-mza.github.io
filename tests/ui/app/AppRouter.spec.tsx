import { screen, waitFor, within } from '@testing-library/react';
import { renderRoute } from '@tests/helpers/renderRoute';
import { describe, expect, it } from 'vitest';

function metaContent(name: string): string | undefined {
    return document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)?.content;
}

describe('app router', (): void => {
    it('renders the home page at the root as an indexable page', async (): Promise<void> => {
        renderRoute('/');

        expect(await screen.findByRole('heading', { level: 1, name: 'Franco Ojeda' })).toBeInTheDocument();
        await waitFor((): void => expect(document.title).toBe('Franco Ojeda · Perfil, proyectos y trayectoria'));
        expect(metaContent('description')).toBe('Portfolio de Franco Ojeda: perfil, proyectos y trayectoria laboral.');
        expect(metaContent('robots')).toBe('index, follow');
        expect(document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href).toBe('https://francode-mza.github.io/');
    });

    it.each(['/no-existe', '/no-existe/', '/proyectos/algo/'])('renders the not-found page at %s', async (path: string): Promise<void> => {
        renderRoute(path);

        expect(await screen.findByRole('heading', { level: 1, name: 'Esta página no existe' })).toBeInTheDocument();
        await waitFor((): void => expect(document.title).toBe('Página no encontrada · Franco Ojeda'));
        expect(metaContent('robots')).toBe('noindex, follow');
        expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
        expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/');
    });

    it('wraps every page in the site chrome', async (): Promise<void> => {
        renderRoute('/');
        await screen.findByRole('heading', { level: 1 });

        expect(screen.getByRole('link', { name: 'Saltar al contenido' })).toHaveAttribute('href', '#contenido');
        expect(screen.getByRole('main')).toHaveAttribute('id', 'contenido');
        expect(within(screen.getByRole('banner')).getByRole('link', { name: 'Franco Ojeda' })).toHaveAttribute('href', '/');

        const footer: HTMLElement = screen.getByRole('contentinfo');

        expect(within(footer).getByText('© Franco Ojeda')).toBeInTheDocument();
        const profiles: HTMLElement = within(footer).getByRole('navigation', { name: 'Perfiles' });

        expect(within(profiles).getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/francode-mza');
        expect(within(profiles).getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
            'href',
            'https://www.linkedin.com/in/franco-ojeda-tech/'
        );
    });
});
