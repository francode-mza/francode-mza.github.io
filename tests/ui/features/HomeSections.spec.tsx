import { ProfileFacetsSection } from '@features/profile/ui/sections/ProfileFacetsSection';
import { ProfileIntroSection } from '@features/profile/ui/sections/ProfileIntroSection';
import { render, screen, within } from '@testing-library/react';
import { FACET } from '@tests/fixtures/content';
import type { ReactElement } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

function renderInRouter(node: ReactElement): ReturnType<typeof render> {
    return render(<MemoryRouter>{node}</MemoryRouter>);
}

describe('home sections', (): void => {
    it('introduces the owner with a link to each public profile', (): void => {
        renderInRouter(<ProfileIntroSection intro={{ headline: 'Backend e IA', summary: 'Resumen del perfil.' }} />);

        expect(screen.getByRole('heading', { level: 1, name: 'Franco Ojeda' })).toBeInTheDocument();
        expect(screen.getByText('Backend e IA')).toBeInTheDocument();
        expect(screen.getByText('Resumen del perfil.')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/francode-mza');
        expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/franco-ojeda-tech/');
    });

    it('draws the skills radar beside the intro, each skill linked to where it shows', (): void => {
        renderInRouter(
            <ProfileIntroSection
                intro={{ headline: 'Backend e IA', summary: 'Resumen del perfil.' }}
                skills={[{ destination: 'la trayectoria', href: '/trayectoria/', label: 'Backend', score: 5 }, {
                    destination: 'los proyectos',
                    href: '/proyectos/',
                    label: 'IA aplicada',
                    score: 4
                }, { destination: 'el proyecto DevFlow', href: '/proyectos/devflow/', label: 'IA en el SDLC', score: 5 }]}
            />
        );

        const radar: HTMLElement = screen.getByRole('group', { name: 'Habilidades, con un puntaje sobre 5' });

        expect(within(radar).getAllByRole('link').map((link: HTMLElement): string | null => link.getAttribute('href'))).toEqual([
            '/trayectoria/',
            '/proyectos/',
            '/proyectos/devflow/'
        ]);
        expect(within(radar).getByRole('link', { name: 'IA en el SDLC, 5 sobre 5: ver el proyecto DevFlow' })).toBeInTheDocument();
        expect(within(radar).getByText('IA aplicada')).toBeInTheDocument();
        expect(within(radar).queryByText(/\d/)).not.toBeInTheDocument();
    });

    it('leaves the radar out while there are no skills', (): void => {
        renderInRouter(<ProfileIntroSection intro={{ headline: 'Backend e IA', summary: 'Resumen del perfil.' }} skills={[]} />);

        expect(screen.queryByRole('group')).not.toBeInTheDocument();
    });

    it('presents each profile facet under «Qué hago», linked to its page', (): void => {
        renderInRouter(<ProfileFacetsSection facets={[FACET]} />);

        expect(screen.getByRole('heading', { level: 2, name: 'Qué hago' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Backend' })).toHaveAttribute('href', '/perfil/backend/');
        expect(screen.getByText(FACET.intro)).toBeInTheDocument();

        for (const highlight of FACET.highlights) {
            expect(screen.getByText(highlight)).toBeInTheDocument();
        }

        expect(screen.getAllByRole('heading', { level: 4 }).map((heading: HTMLElement): string => heading.textContent)).toEqual([
            'Arquitectura',
            'Tecnologías'
        ]);

        for (const facetList of FACET.lists) {
            const list: HTMLElement = screen.getByRole('heading', { level: 4, name: facetList.title }).nextElementSibling as HTMLElement;

            expect(within(list).getAllByRole('listitem').map((item: HTMLElement): string => item.textContent)).toEqual(facetList.items);
        }
    });

    it('renders no «Qué hago» section while there are no facets', (): void => {
        const { container } = renderInRouter(<ProfileFacetsSection facets={[]} />);

        expect(container).toBeEmptyDOMElement();
    });
});
