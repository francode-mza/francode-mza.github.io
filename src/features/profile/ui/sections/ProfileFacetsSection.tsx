import { PROFILE_FACETS } from '@features/profile/ui/content/facets';
import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import { profileFacetPath } from '@features/profile/ui/routes/profileRoutes';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import '@features/profile/ui/styles/profile.css';

interface ProfileFacetsSectionProps {
    readonly facets?: readonly ProfileFacetEntry[];
}

export function ProfileFacetsSection({ facets = PROFILE_FACETS }: ProfileFacetsSectionProps): ReactElement | null {
    if (facets.length === 0) {
        return null;
    }

    return (
        <section aria-labelledby='que-hago-title' className='fc-section' id='que-hago'>
            <div className='fc-shell'>
                <h2 className='fc-heading' id='que-hago-title'>Qué hago</h2>
                <ul className='fc-facets'>
                    {facets.map((facet: ProfileFacetEntry): ReactElement => (
                        <li className='fc-facets__item' key={facet.slug}>
                            <h3 className='fc-facets__title'>
                                <Link className='fc-facets__link' to={profileFacetPath(facet.slug)}>{facet.title}</Link>
                            </h3>
                            <p className='fc-facets__summary'>{facet.summary}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
