import { CareerSummarySection } from '@features/career/ui/sections/CareerSummarySection';
import { ProfileIntroSection } from '@features/profile/ui/sections/ProfileIntroSection';
import { ProjectsSummarySection } from '@features/projects/ui/sections/ProjectsSummarySection';
import { render, screen } from '@testing-library/react';
import { EXPERIENCES_FIXTURE, FACET, PROJECT } from '@tests/fixtures/content';
import type { ReactElement } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

function renderInRouter(node: ReactElement): ReturnType<typeof render> {
    return render(<MemoryRouter>{node}</MemoryRouter>);
}

describe('home sections', (): void => {
    it('introduces the owner and links each profile facet', (): void => {
        renderInRouter(<ProfileIntroSection facets={[FACET]} intro={{ headline: 'Backend e IA', summary: 'Resumen del perfil.' }} />);

        expect(screen.getByRole('heading', { level: 1, name: 'Franco Ojeda' })).toBeInTheDocument();
        expect(screen.getByText('Backend e IA')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Backend' })).toHaveAttribute('href', '/perfil/backend/');
    });

    it('introduces the owner without facets while there are none', (): void => {
        renderInRouter(<ProfileIntroSection facets={[]} />);

        expect(screen.getByRole('heading', { level: 1, name: 'Franco Ojeda' })).toBeInTheDocument();
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('summarizes each project with a link to its page', (): void => {
        renderInRouter(<ProjectsSummarySection lead='Producto e I+D.' projects={[PROJECT]} />);

        expect(screen.getByRole('heading', { level: 2, name: 'Proyectos' })).toBeInTheDocument();
        expect(screen.getByText('Producto e I+D.')).toBeInTheDocument();
        expect(screen.getByText('I+D')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Visto Bueno' })).toHaveAttribute('href', '/proyectos/visto-bueno/');
        expect(screen.getByText(PROJECT.summary)).toBeInTheDocument();
    });

    it('summarizes the career with a link to the full page', (): void => {
        renderInRouter(<CareerSummarySection experiences={EXPERIENCES_FIXTURE} />);

        expect(screen.getByRole('heading', { level: 3, name: 'Líder técnico · Empresa Actual' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Ver la trayectoria completa' })).toHaveAttribute('href', '/trayectoria/');
    });

    it('renders no empty section while a feature has no content', (): void => {
        const { container } = renderInRouter(
            <>
                <ProjectsSummarySection projects={[]} />
                <CareerSummarySection experiences={[]} />
            </>
        );

        expect(container).toBeEmptyDOMElement();
    });
});
