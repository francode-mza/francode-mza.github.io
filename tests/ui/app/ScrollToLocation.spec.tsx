import { ScrollToLocation } from '@app/router/ScrollToLocation';
import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

function renderAt(path: string): void {
    const router = createMemoryRouter([{ path: '*', element: <ScrollToLocation /> }], { initialEntries: [path] });

    render(<RouterProvider router={router} />);
}

describe('ScrollToLocation', (): void => {
    it('scrolls to the top when the location carries no hash', (): void => {
        renderAt('/proyectos/');

        expect(window.scrollTo).toHaveBeenCalledWith({ behavior: 'auto', left: 0, top: 0 });
    });

    it('scrolls the addressed section into view', (): void => {
        const target: HTMLElement = document.createElement('section');

        target.id = 'trayectoria';
        document.body.append(target);

        renderAt('/#trayectoria');

        expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
        target.remove();
    });

    it('jumps without animation when the user asked for reduced motion', (): void => {
        vi.stubGlobal('matchMedia', (query: string) => ({ matches: true, media: query }));

        const target: HTMLElement = document.createElement('section');

        target.id = 'perfil';
        document.body.append(target);

        renderAt('/#perfil');

        expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto', block: 'start' });
        target.remove();
    });

    it('does nothing when the addressed section is absent', (): void => {
        renderAt('/#no-existe');

        expect(window.scrollTo).not.toHaveBeenCalled();
    });
});
