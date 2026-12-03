import { createAppRouter } from '@app/router/createAppRouter';
import type { ReactElement } from 'react';
import { useState } from 'react';
import { type RouteObject, RouterProvider } from 'react-router-dom';

interface AppProps {
    routes?: RouteObject[];
}

export function App({ routes }: AppProps): ReactElement {
    const [router] = useState((): ReturnType<typeof createAppRouter> => createAppRouter(routes));

    return <RouterProvider router={router} />;
}
