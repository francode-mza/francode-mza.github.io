import { SITE_OWNER } from '@shared/identity/siteOwner';
import { ROUTE_METADATA } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import type { ReactElement } from 'react';
import '@app/home/home.css';

export function HomePage(): ReactElement {
    useDocumentMetadata(ROUTE_METADATA.home);

    return (
        <section aria-labelledby='home-title' className='fc-section fc-hero'>
            <div className='fc-shell'>
                <p className='fc-eyebrow'>Portfolio</p>
                <h1 className='fc-hero__title' id='home-title'>{SITE_OWNER.name}</h1>
                <p className='fc-body'>Sitio en construcción: pronto, el perfil, los proyectos y la trayectoria.</p>
            </div>
        </section>
    );
}
