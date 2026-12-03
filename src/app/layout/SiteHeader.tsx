import { SITE_OWNER } from '@shared/identity/siteOwner';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export function SiteHeader(): ReactElement {
    return (
        <header className='fc-header'>
            <div className='fc-shell fc-header__inner'>
                <Link className='fc-header__home' to='/'>{SITE_OWNER.name}</Link>
            </div>
        </header>
    );
}
