import { PROFILE_INTRO } from '@features/profile/ui/content/intro';
import { SITE_OWNER } from '@shared/identity/siteOwner';
import type { SiteNavigationLink } from '@shared/routing/siteRoute';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import '@features/profile/ui/styles/profile.css';

interface ProfileIntroSectionProps {
    readonly navigation?: readonly SiteNavigationLink[];
}

export function ProfileIntroSection({ navigation = [] }: ProfileIntroSectionProps): ReactElement {
    return (
        <section aria-labelledby='perfil-title' className='fc-section fc-profile' id='perfil'>
            <div className='fc-shell fc-profile__inner'>
                <div className='fc-profile__identity'>
                    <h1 className='fc-profile__name' id='perfil-title'>{SITE_OWNER.name}</h1>
                    <p className='fc-profile__headline'>{PROFILE_INTRO.headline}</p>
                    <p className='fc-profile__location'>{PROFILE_INTRO.location}</p>
                </div>
                <div className='fc-profile__summary'>
                    <p className='fc-body'>{PROFILE_INTRO.summary}</p>
                    <nav aria-label='Enlaces del perfil' className='fc-profile__links'>
                        {navigation.map((item: SiteNavigationLink): ReactElement => (
                            <Link className='fc-profile__link fc-button fc-button--primary' key={item.to} to={item.to}>{item.label}</Link>
                        ))}
                        <a className='fc-profile__link fc-button fc-button--secondary' href={SITE_OWNER.githubUrl} rel='me noopener'>
                            GitHub
                        </a>
                        <a className='fc-profile__link fc-button fc-button--secondary' href={SITE_OWNER.linkedinUrl} rel='me noopener'>
                            LinkedIn
                        </a>
                    </nav>
                </div>
            </div>
        </section>
    );
}
