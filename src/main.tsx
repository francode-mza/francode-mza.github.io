import { App } from '@app/App';
import { createAppRoutes, resolveLazyRoutes } from '@app/router/createAppRouter';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import type { RouteObject } from 'react-router-dom';
import '@app/styles/index.css';

const container: HTMLElement | null = document.getElementById('root');

if (container === null) {
    throw new Error('Root element "#root" was not found.');
}

async function mount(root: HTMLElement): Promise<void> {
    const routes: RouteObject[] = await resolveLazyRoutes(createAppRoutes(), window.location.pathname);
    const tree = (
        <StrictMode>
            <App routes={routes} />
        </StrictMode>
    );

    if (root.hasChildNodes()) {
        hydrateRoot(root, tree);
    } else {
        createRoot(root).render(tree);
    }
}

void mount(container);
