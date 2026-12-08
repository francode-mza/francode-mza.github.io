import { PROFILE_FACETS } from '@features/profile/ui/content/facets';
import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import type { ProfileFacetHighlight } from '@features/profile/ui/content/ProfileFacetEntry';
import type { ProfileFacetOverviewList } from '@features/profile/ui/content/ProfileFacetEntry';
import { profileFacetPath } from '@features/profile/ui/routes/profileRoutes';
import { Fragment } from 'react';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import '@features/profile/ui/styles/profile-facets.css';

interface ProfileFacetsSectionProps {
    readonly facets?: readonly ProfileFacetEntry[];
}

export function ProfileFacetsSection({ facets = PROFILE_FACETS }: ProfileFacetsSectionProps): ReactElement | null {
    if (facets.length === 0) return null;

    return (
        <section aria-labelledby='que-hago-titulo' className='fc-section fc-facets-section' id='que-hago'>
            <div className='fc-shell'>
                <h2 className='fc-heading' id='que-hago-titulo'>Qué hago</h2>
                <div className='fc-facets'>
                    {facets.map(({ overview, slug, title }: ProfileFacetEntry): ReactElement => (
                        <section aria-labelledby={`que-hago-${slug}`} className='fc-facets__item' key={slug}>
                            <div className='fc-facets__lead'>
                                <h3 className='fc-facets__title' id={`que-hago-${slug}`}>
                                    <Link className='fc-facets__link' to={profileFacetPath(slug)}>{title}</Link>
                                </h3>
                                <p className='fc-facets__intro'>{overview.intro}</p>
                            </div>
                            <div className='fc-facets__detail'>
                                <ul className='fc-facets__highlights'>
                                    {overview.highlights.map((highlight: ProfileFacetHighlight): ReactElement => (
                                        <li key={highlight.slug}>{highlight.text}</li>
                                    ))}
                                </ul>
                                {overview.lists.map((list: ProfileFacetOverviewList): ReactElement => (
                                    <Fragment key={list.title}>
                                        <h4 className='fc-facets__list-title'>{list.title}</h4>
                                        <ul className='fc-facets__list' role='list'>
                                            {list.items.map((item: string): ReactElement => (
                                                <li className='fc-facets__list-item' key={item}>{item}</li>
                                            ))}
                                        </ul>
                                    </Fragment>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            </div>
        </section>
    );
}
