import { SITE_OWNER } from '@shared/identity/siteOwner';

export interface RouteMetadata {
    readonly description: string;
    readonly isIndexable: boolean;
    readonly path: string;
    readonly title: string;
}

export type RouteKey = 'home' | 'notFound' | 'routeError';

export const ROUTE_METADATA: Readonly<Record<RouteKey, RouteMetadata>> = {
    home: {
        description: `Portfolio de ${SITE_OWNER.name}: perfil, proyectos y trayectoria laboral.`,
        isIndexable: true,
        path: '/',
        title: `${SITE_OWNER.name} · Perfil, proyectos y trayectoria`
    },
    notFound: {
        description: 'La página que buscabas no existe o cambió de dirección.',
        isIndexable: false,
        path: '/404',
        title: `Página no encontrada · ${SITE_OWNER.name}`
    },
    routeError: {
        description: 'La página no llegó a cargarse. Volvé al inicio.',
        isIndexable: false,
        path: '/error',
        title: `Error · ${SITE_OWNER.name}`
    }
};
