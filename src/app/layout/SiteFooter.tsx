import { SITE_OWNER } from '@shared/identity/siteOwner';
import type { ReactElement } from 'react';

export function SiteFooter(): ReactElement {
    return (
        <footer className='fc-footer'>
            <div className='fc-shell fc-footer__inner'>
                <p className='fc-footer__copyright'>© {SITE_OWNER.name}</p>
                <a className='fc-footer__link' href={SITE_OWNER.githubUrl} rel='me noopener'>GitHub</a>
            </div>
        </footer>
    );
}
