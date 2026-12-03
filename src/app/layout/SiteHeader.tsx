import { SITE_NAVIGATION } from '@app/layout/siteNavigation';
import { SITE_OWNER } from '@shared/identity/siteOwner';
import type { SiteNavigationLink } from '@shared/routing/siteRoute';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

interface SiteHeaderProps {
    readonly navigation?: readonly SiteNavigationLink[];
}

export function SiteHeader({ navigation = SITE_NAVIGATION }: SiteHeaderProps): ReactElement {
    return (
        <header className='fc-header'>
            <div className='fc-shell fc-header__inner'>
                <Link className='fc-header__home' to='/'>{SITE_OWNER.name}</Link>
                {navigation.length > 0 && (
                    <nav aria-label='Principal' className='fc-header__nav'>
                        {navigation.map((link: SiteNavigationLink): ReactElement => (
                            <Link className='fc-header__link' key={link.to} to={link.to}>{link.label}</Link>
                        ))}
                    </nav>
                )}
            </div>
        </header>
    );
}
