import { SITE_NAVIGATION } from '@app/layout/siteNavigation';
import { SITE_OWNER } from '@shared/identity/siteOwner';
import type { SiteNavigationLink } from '@shared/routing/siteRoute';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { NavLink } from 'react-router-dom';

interface SiteHeaderProps {
    readonly navigation?: readonly SiteNavigationLink[];
}

function headerLinkClass(): string {
    return 'fc-header__link';
}

export function SiteHeader({ navigation = SITE_NAVIGATION }: SiteHeaderProps): ReactElement {
    return (
        <header className='fc-header'>
            <div className='fc-shell fc-header__inner'>
                <Link className='fc-header__home' to='/'>{SITE_OWNER.name}</Link>
                {navigation.length > 0 && (
                    <nav aria-label='Principal' className='fc-header__nav'>
                        {navigation.map((link: SiteNavigationLink): ReactElement => (
                            <NavLink className={headerLinkClass} key={link.to} to={link.to}>{link.label}</NavLink>
                        ))}
                    </nav>
                )}
            </div>
        </header>
    );
}
