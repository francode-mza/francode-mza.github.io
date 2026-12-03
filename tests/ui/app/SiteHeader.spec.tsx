import { SiteHeader } from '@app/layout/SiteHeader';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

describe('SiteHeader', (): void => {
    it('offers no navigation while no section has content', (): void => {
        render(
            <MemoryRouter>
                <SiteHeader navigation={[]} />
            </MemoryRouter>
        );

        expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    });

    it('links each section that has content', (): void => {
        render(
            <MemoryRouter>
                <SiteHeader navigation={[{ label: 'Proyectos', to: '/#proyectos' }, { label: 'Trayectoria', to: '/trayectoria/' }]} />
            </MemoryRouter>
        );

        const navigation: HTMLElement = screen.getByRole('navigation', { name: 'Principal' });

        expect(within(navigation).getByRole('link', { name: 'Proyectos' })).toHaveAttribute('href', '/#proyectos');
        expect(within(navigation).getByRole('link', { name: 'Trayectoria' })).toHaveAttribute('href', '/trayectoria/');
    });

    it('marks the link of the section being read as the current page', (): void => {
        render(
            <MemoryRouter initialEntries={['/trayectoria/']}>
                <SiteHeader navigation={[{ label: 'Proyectos', to: '/proyectos/' }, { label: 'Trayectoria', to: '/trayectoria/' }]} />
            </MemoryRouter>
        );

        const navigation: HTMLElement = screen.getByRole('navigation', { name: 'Principal' });

        expect(within(navigation).getByRole('link', { name: 'Trayectoria' })).toHaveAttribute('aria-current', 'page');
        expect(within(navigation).getByRole('link', { name: 'Trayectoria' })).toHaveAttribute('class', 'fc-header__link');
        expect(within(navigation).getByRole('link', { name: 'Proyectos' })).not.toHaveAttribute('aria-current');
    });
});
