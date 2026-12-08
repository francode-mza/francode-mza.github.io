import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import type { ProfileFacetSection } from '@features/profile/ui/content/ProfileFacetEntry';
import { profileFacetPath } from '@features/profile/ui/routes/profileRoutes';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import '@features/profile/ui/styles/facet-links.css';

interface ProfileFacetLinksProps {
    readonly facet: ProfileFacetEntry;
}

export function ProfileFacetLinks({ facet }: ProfileFacetLinksProps): ReactElement {
    const path: string = profileFacetPath(facet.slug);

    return (
        <ul className='fc-facet-links'>
            {facet.sections.map((section: ProfileFacetSection): ReactElement => (
                <li key={section.slug}>
                    <Link className='fc-facet-links__link' to={`${path}#${section.slug}`}>{section.title}</Link>
                </li>
            ))}
        </ul>
    );
}
