import { SiteFooter } from '@app/layout/SiteFooter';
import { SiteHeader } from '@app/layout/SiteHeader';
import { ScrollToLocation } from '@app/router/ScrollToLocation';
import type { ReactElement } from 'react';
import { Outlet } from 'react-router-dom';

export function SiteLayout(): ReactElement {
    return (
        <div className='fc-page'>
            <ScrollToLocation />
            <a className='fc-skip-link' href='#contenido'>Saltar al contenido</a>
            <SiteHeader />
            <main className='fc-page__main' id='contenido' tabIndex={-1}>
                <Outlet />
            </main>
            <SiteFooter />
        </div>
    );
}
