import { createAppRoutes } from '@app/router/createAppRouter';
import type { SiteRoute } from '@shared/routing/siteRoute';
import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';

export function renderRoute(initialPath: string, siteRoutes?: readonly SiteRoute[]): ReturnType<typeof render> {
    const router = createMemoryRouter(createAppRoutes(siteRoutes), { initialEntries: [initialPath] });

    return render(<RouterProvider router={router} />);
}
