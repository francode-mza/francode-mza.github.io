import { App } from '@app/App';
import { createAppRouter, createAppRoutes } from '@app/router/createAppRouter';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('App', (): void => {
    it('mounts the browser router over the default routes', async (): Promise<void> => {
        render(<App />);

        expect(await screen.findByRole('heading', { level: 1, name: 'Franco Ojeda' })).toBeInTheDocument();
    });

    it('mounts the routes it receives', async (): Promise<void> => {
        render(<App routes={createAppRoutes()} />);

        expect(await screen.findByRole('heading', { level: 1, name: 'Franco Ojeda' })).toBeInTheDocument();
    });
});

describe('createAppRouter', (): void => {
    it('builds a browser router over the one site layout', (): void => {
        expect(createAppRouter().routes).toHaveLength(1);
    });
});
