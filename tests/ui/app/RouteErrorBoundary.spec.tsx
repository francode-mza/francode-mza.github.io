import { RouteErrorBoundary } from '@app/router/RouteErrorBoundary';
import { render, screen, waitFor } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

function renderFailingRoute(failure: unknown): void {
    vi.spyOn(console, 'error').mockImplementation((): void => {});

    const router = createMemoryRouter([{
        path: '/',
        errorElement: <RouteErrorBoundary />,
        loader: (): never => {
            throw failure;
        },
        element: <p>Nunca</p>
    }], { initialEntries: ['/'] });

    render(<RouterProvider router={router} />);
}

describe('RouteErrorBoundary', (): void => {
    it('shows the status of an error response', async (): Promise<void> => {
        renderFailingRoute(new Response(null, { status: 503, statusText: 'Servicio no disponible' }));

        expect(await screen.findByRole('heading', { level: 1, name: 'Algo salió mal' })).toBeInTheDocument();
        expect(screen.getByText('503')).toBeInTheDocument();
        expect(screen.getByRole('alert')).toHaveTextContent('Servicio no disponible');
        await waitFor((): void => expect(document.title).toBe('Error · Franco Ojeda'));
    });

    it('shows the message of a thrown error', async (): Promise<void> => {
        renderFailingRoute(new Error('No se pudo leer el proyecto.'));

        expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo leer el proyecto.');
        expect(screen.getByText('Error')).toBeInTheDocument();
    });

    it('falls back to a generic message for anything else', async (): Promise<void> => {
        renderFailingRoute('falla');

        expect(await screen.findByRole('alert')).toHaveTextContent('La página no llegó a cargarse.');
        expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/');
    });
});
