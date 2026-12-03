import type { ProfileIntro } from '@features/profile/domain/entities/ProfileIntro';
import { PROFILE_FACETS } from '@features/profile/ui/content/facets';
import { PROFILE_INTRO } from '@features/profile/ui/content/intro';
import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import { profileFacetPath } from '@features/profile/ui/routes/profileRoutes';
import { SITE_OWNER } from '@shared/identity/siteOwner';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import '@features/profile/ui/styles/profile.css';

interface ProfileIntroSectionProps {
    readonly facets?: readonly ProfileFacetEntry[];
    readonly intro?: ProfileIntro;
}

export function ProfileIntroSection({ facets = PROFILE_FACETS, intro = PROFILE_INTRO }: ProfileIntroSectionProps): ReactElement {
    return (
        <section aria-labelledby='perfil-title' className='fc-section fc-profile' id='perfil'>
            <div className='fc-shell'>
                <h1 className='fc-profile__name' id='perfil-title'>{SITE_OWNER.name}</h1>
                <p className='fc-profile__headline'>{intro.headline}</p>
                <p className='fc-body'>{intro.summary}</p>
                {facets.length > 0 && (
                    <ul className='fc-profile__facets'>
                        {facets.map((facet: ProfileFacetEntry): ReactElement => (
                            <li className='fc-profile__facet' key={facet.slug}>
                                <Link className='fc-profile__facet-link' to={profileFacetPath(facet.slug)}>{facet.title}</Link>
                                <p className='fc-profile__facet-summary'>{facet.summary}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}
