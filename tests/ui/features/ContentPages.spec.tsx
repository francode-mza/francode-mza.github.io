import { PROJECTS_LEAD } from '@features/projects/ui/content/projectsLead';
import { screen, waitFor, within } from '@testing-library/react';
import { FIXTURE_SITE_ROUTES, PROJECT } from '@tests/fixtures/content';
import { renderRoute } from '@tests/helpers/renderRoute';
import { describe, expect, it } from 'vitest';

function canonicalHref(): string | undefined {
    return document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
}

describe('content pages', (): void => {
    it('renders a profile facet with its body and its metadata', async (): Promise<void> => {
        renderRoute('/perfil/backend/', FIXTURE_SITE_ROUTES);

        expect(await screen.findByRole('heading', { level: 1, name: 'Backend' })).toBeInTheDocument();
        expect(screen.getByText('Cuerpo de la faceta backend.')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Volver al perfil' })).toHaveAttribute('href', '/#que-hago');
        await waitFor((): void => expect(document.title).toBe('Backend · Franco Ojeda'));
        expect(canonicalHref()).toBe('https://francode-mza.github.io/perfil/backend/');
    });

    it('renders a project with its body and its metadata', async (): Promise<void> => {
        renderRoute('/proyectos/visto-bueno/', FIXTURE_SITE_ROUTES);

        expect(await screen.findByRole('heading', { level: 1, name: 'Visto Bueno' })).toBeInTheDocument();
        expect(screen.getByText('Cuerpo del proyecto.')).toBeInTheDocument();
        expect(screen.getByText('Proyecto · I+D')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Volver a los proyectos' })).toHaveAttribute('href', '/proyectos/');
        await waitFor((): void => expect(document.title).toBe('Visto Bueno · Franco Ojeda'));
    });

    it('lists the projects grouped by kind, each card linked to its page', async (): Promise<void> => {
        renderRoute('/proyectos/', FIXTURE_SITE_ROUTES);

        expect(await screen.findByRole('heading', { level: 1, name: 'Proyectos' })).toBeInTheDocument();
        expect(screen.getByText(PROJECTS_LEAD)).toBeInTheDocument();
        expect(screen.getByRole('heading', { level: 2, name: 'I+D' })).toBeInTheDocument();
        expect(screen.queryByRole('heading', { level: 2, name: 'Producto' })).not.toBeInTheDocument();
        expect(screen.getByRole('heading', { level: 3, name: 'Visto Bueno' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Visto Bueno' })).toHaveAttribute('href', '/proyectos/visto-bueno/');
        expect(screen.getByText(PROJECT.summary)).toBeInTheDocument();
        await waitFor((): void => expect(document.title).toBe('Proyectos · Franco Ojeda'));
    });

    it('lists the experiences, newest first, linking only the contributions with a page', async (): Promise<void> => {
        renderRoute('/trayectoria/', FIXTURE_SITE_ROUTES);

        expect(await screen.findByRole('heading', { level: 1, name: 'Trayectoria' })).toBeInTheDocument();

        const roles: string[] = screen.getAllByRole('heading', { level: 2 }).map((heading: HTMLElement): string => heading.textContent);

        expect(roles).toEqual(['Líder técnico · Empresa Actual', 'Desarrollador backend · Empresa Anterior']);
        expect(screen.getByText('mar 2023 – actualidad')).toBeInTheDocument();
        expect(screen.getByText('ago 2019 – feb 2023')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Motor de contratos' })).toHaveAttribute(
            'href',
            '/trayectoria/empresa-actual/motor-de-contratos/'
        );
        expect(screen.getByRole('heading', { level: 3, name: 'Onboarding' })).toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Onboarding' })).not.toBeInTheDocument();
        await waitFor((): void => expect(document.title).toBe('Trayectoria · Franco Ojeda'));
    });

    it('renders a contribution with its experience as context', async (): Promise<void> => {
        renderRoute('/trayectoria/empresa-actual/motor-de-contratos/', FIXTURE_SITE_ROUTES);

        const article: HTMLElement = (await screen.findByRole('heading', { level: 1, name: 'Motor de contratos' })).closest(
            'article'
        ) as HTMLElement;

        expect(within(article).getByText('Líder técnico · Empresa Actual')).toBeInTheDocument();
        expect(within(article).getByText('Cuerpo del aporte.')).toBeInTheDocument();
        expect(within(article).getByRole('link', { name: 'Volver a la trayectoria' })).toHaveAttribute('href', '/trayectoria/');
    });

    it('answers a contribution without a page with the not-found page', async (): Promise<void> => {
        renderRoute('/trayectoria/empresa-actual/onboarding/', FIXTURE_SITE_ROUTES);

        expect(await screen.findByRole('heading', { level: 1, name: 'Esta página no existe' })).toBeInTheDocument();
    });
});
