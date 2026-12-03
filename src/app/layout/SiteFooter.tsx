import { SITE_OWNER } from '@shared/identity/siteOwner';
import type { ReactElement } from 'react';

export function SiteFooter(): ReactElement {
    return (
        <footer className='fc-footer'>
            <div className='fc-shell fc-footer__inner'>
                <p className='fc-footer__copyright'>© {SITE_OWNER.name}</p>
                <nav aria-label='Perfiles' className='fc-footer__links'>
                    <a className='fc-footer__link' href={SITE_OWNER.githubUrl} rel='me noopener'>GitHub</a>
                    <a className='fc-footer__link' href={SITE_OWNER.linkedinUrl} rel='me noopener'>LinkedIn</a>
                </nav>
            </div>
        </footer>
    );
}
