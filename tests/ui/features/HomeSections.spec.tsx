import { ProfileFacetsSection } from '@features/profile/ui/sections/ProfileFacetsSection';
import { ProfileIntroSection } from '@features/profile/ui/sections/ProfileIntroSection';
import { render, screen } from '@testing-library/react';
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

    it('presents each profile facet under «Qué hago», linked to its page', (): void => {
        renderInRouter(<ProfileFacetsSection facets={[FACET]} />);

        expect(screen.getByRole('heading', { level: 2, name: 'Qué hago' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Backend' })).toHaveAttribute('href', '/perfil/backend/');
        expect(screen.getByText(FACET.summary)).toBeInTheDocument();
    });

    it('renders no «Qué hago» section while there are no facets', (): void => {
        const { container } = renderInRouter(<ProfileFacetsSection facets={[]} />);

        expect(container).toBeEmptyDOMElement();
    });
});
