import { ROUTE_METADATA } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export function NotFoundPage(): ReactElement {
    useDocumentMetadata(ROUTE_METADATA.notFound);

    return (
        <section aria-labelledby='not-found-title' className='fc-section fc-status'>
            <div className='fc-shell fc-status__inner'>
                <p className='fc-eyebrow'>404</p>
                <h1 className='fc-title' id='not-found-title'>Esta página no existe</h1>
                <p className='fc-body'>La dirección que abriste no corresponde a ninguna página de este sitio.</p>
                <Link className='fc-button fc-button--primary' to='/'>Volver al inicio</Link>
            </div>
        </section>
    );
}
