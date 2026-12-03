import { createAppRoutes } from '@app/router/createAppRouter';
import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';

export function renderRoute(initialPath: string): ReturnType<typeof render> {
    const router = createMemoryRouter(createAppRoutes(), { initialEntries: [initialPath] });

    return render(<RouterProvider router={router} />);
}
