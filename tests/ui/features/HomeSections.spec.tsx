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

    it('draws the skills radar beside the intro, with every score readable', (): void => {
        renderInRouter(
            <ProfileIntroSection
                intro={{ headline: 'Backend e IA', summary: 'Resumen del perfil.' }}
                skills={[{ label: 'Backend', score: 9 }, { label: 'IA aplicada', score: 7 }, { label: 'Producto', score: 6 }]}
            />
        );

        expect(screen.getByRole('img', { name: 'Habilidades, con un puntaje sobre 10: Backend 9, IA aplicada 7, Producto 6.' }))
            .toBeInTheDocument();
        expect(screen.getByText('Backend')).toBeInTheDocument();
        expect(screen.getByText('9/10')).toBeInTheDocument();
    });

    it('leaves the radar out while there are no skills', (): void => {
        renderInRouter(<ProfileIntroSection intro={{ headline: 'Backend e IA', summary: 'Resumen del perfil.' }} skills={[]} />);

        expect(screen.queryByRole('img')).not.toBeInTheDocument();
    });

    it('presents each profile facet under «Qué hago», linked to its page', (): void => {
        renderInRouter(<ProfileFacetsSection facets={[FACET]} />);

        expect(screen.getByRole('heading', { level: 2, name: 'Qué hago' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Backend' })).toHaveAttribute('href', '/perfil/backend/');
        expect(screen.getByText(FACET.intro)).toBeInTheDocument();

        for (const highlight of FACET.highlights) {
            expect(screen.getByText(highlight)).toBeInTheDocument();
        }

        const listTitle: HTMLElement = screen.getByRole('heading', { level: 4, name: 'Tecnologías' });
        const list: HTMLElement = listTitle.nextElementSibling as HTMLElement;

        expect(within(list).getAllByRole('listitem').map((item: HTMLElement): string => item.textContent)).toEqual(FACET.list.items);
    });

    it('renders no «Qué hago» section while there are no facets', (): void => {
        const { container } = renderInRouter(<ProfileFacetsSection facets={[]} />);

        expect(container).toBeEmptyDOMElement();
    });
});
