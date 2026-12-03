import { SITE_OWNER } from '@shared/identity/siteOwner';

export interface RouteMetadata {
    readonly description: string;
    readonly isIndexable: boolean;
    readonly isPublished: boolean;
    readonly path: string;
    readonly title: string;
}

export const SITE_NAME: string = SITE_OWNER.name;

export type RouteKey = 'home' | 'notFound' | 'routeError';

export const ROUTE_METADATA: Readonly<Record<RouteKey, RouteMetadata>> = {
    home: {
        description: `Portfolio de ${SITE_NAME}: perfil, proyectos y trayectoria laboral.`,
        isIndexable: true,
        isPublished: true,
        path: '/',
        title: `${SITE_NAME} · Perfil, proyectos y trayectoria`
    },
    notFound: {
        description: 'La página que buscabas no existe o cambió de dirección.',
        isIndexable: false,
        isPublished: false,
        path: '/404',
        title: `Página no encontrada · ${SITE_NAME}`
    },
    routeError: {
        description: 'La página no llegó a cargarse. Volvé al inicio.',
        isIndexable: false,
        isPublished: false,
        path: '/error',
        title: `Error · ${SITE_NAME}`
    }
};

export const INDEXABLE_ROUTES: readonly RouteMetadata[] = Object.values(ROUTE_METADATA).filter((metadata: RouteMetadata): boolean =>
    metadata.isIndexable
);

export const PUBLISHED_ROUTES: readonly RouteMetadata[] = Object.values(ROUTE_METADATA).filter((metadata: RouteMetadata): boolean =>
    metadata.isPublished
);
