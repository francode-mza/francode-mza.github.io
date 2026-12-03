import type { RouteMetadata } from '@shared/seo/routeMetadata';
import type { ReactElement } from 'react';

export interface SiteRoute {
    readonly loadPage: () => Promise<ReactElement>;
    readonly metadata: RouteMetadata;
    readonly pageModule: string;
}

export interface SiteNavigationLink {
    readonly label: string;
    readonly to: string;
}
