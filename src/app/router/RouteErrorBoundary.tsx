import { ROUTE_METADATA } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import type { ReactElement } from 'react';
import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom';

interface RouteErrorState {
    code: string;
    message: string;
}

function getRouteErrorState(error: unknown): RouteErrorState {
    if (isRouteErrorResponse(error)) {
        return { code: String(error.status), message: error.statusText };
    }

    if (error instanceof Error) {
        return { code: 'Error', message: error.message };
    }

    return { code: 'Error', message: 'La página no llegó a cargarse.' };
}

export function RouteErrorBoundary(): ReactElement {
    const errorState: RouteErrorState = getRouteErrorState(useRouteError());

    useDocumentMetadata(ROUTE_METADATA.routeError);

    return (
        <section aria-labelledby='route-error-title' className='fc-section fc-status'>
            <div className='fc-shell fc-status__inner'>
                <p className='fc-eyebrow'>{errorState.code}</p>
                <h1 className='fc-title' id='route-error-title'>Algo salió mal</h1>
                <p className='fc-body' role='alert'>{errorState.message}</p>
                <Link className='fc-button fc-button--primary' to='/'>Volver al inicio</Link>
            </div>
        </section>
    );
}
