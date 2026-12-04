import type { ProfileFacetList } from '@features/profile/domain/entities/ProfileFacetList';
import { PROFILE_FACETS } from '@features/profile/ui/content/facets';
import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import { profileFacetPath } from '@features/profile/ui/routes/profileRoutes';
import { Fragment } from 'react';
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
                            <div className='fc-facets__lead'>
                                <h3 className='fc-facets__title'>
                                    <Link className='fc-facets__link' to={profileFacetPath(facet.slug)}>{facet.title}</Link>
                                </h3>
                                <p className='fc-facets__intro'>{facet.intro}</p>
                            </div>
                            <div className='fc-facets__detail'>
                                <ul className='fc-facets__highlights'>
                                    {facet.highlights.map((highlight: string): ReactElement => (
                                        <li className='fc-facets__highlight' key={highlight}>{highlight}</li>
                                    ))}
                                </ul>
                                {facet.lists.map((list: ProfileFacetList): ReactElement => (
                                    <Fragment key={list.title}>
                                        <h4 className='fc-facets__list-title'>{list.title}</h4>
                                        <ul className='fc-facets__list'>
                                            {list.items.map((item: string): ReactElement => (
                                                <li className='fc-facets__list-item' key={item}>{item}</li>
                                            ))}
                                        </ul>
                                    </Fragment>
                                ))}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
