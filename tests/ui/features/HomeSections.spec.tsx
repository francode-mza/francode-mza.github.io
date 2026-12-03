import { ProfileFacetsSection } from '@features/profile/ui/sections/ProfileFacetsSection';
import { ProfileIntroSection } from '@features/profile/ui/sections/ProfileIntroSection';
import { ProjectsSummarySection } from '@features/projects/ui/sections/ProjectsSummarySection';
import { render, screen } from '@testing-library/react';
import { FACET, PROJECT } from '@tests/fixtures/content';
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

    it('summarizes each project with a link to its page', (): void => {
        renderInRouter(<ProjectsSummarySection lead='Producto e I+D.' projects={[PROJECT]} />);

        expect(screen.getByRole('heading', { level: 2, name: 'Proyectos' })).toBeInTheDocument();
        expect(screen.getByText('Producto e I+D.')).toBeInTheDocument();
        expect(screen.getByText('I+D')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Visto Bueno' })).toHaveAttribute('href', '/proyectos/visto-bueno/');
        expect(screen.getByText(PROJECT.summary)).toBeInTheDocument();
    });

    it('renders no empty section while a feature has no content', (): void => {
        const { container } = renderInRouter(
            <>
                <ProfileFacetsSection facets={[]} />
                <ProjectsSummarySection projects={[]} />
            </>
        );

        expect(container).toBeEmptyDOMElement();
    });
});
