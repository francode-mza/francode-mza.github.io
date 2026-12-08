import { SKILL_SCORE_MAX } from '@features/profile/domain/policies/skillRadar';
import { ProfileFacetLinks } from '@features/profile/ui/components/ProfileFacetLinks';
import { ProfileRadarChart } from '@features/profile/ui/components/ProfileRadarChart';
import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import { PROFILE_INDEX_ANCHOR } from '@features/profile/ui/routes/profileRoutes';
import { profileFacetPath } from '@features/profile/ui/routes/profileRoutes';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import '@features/profile/ui/styles/profile-index.css';

interface ProfileIndexPageProps {
    readonly facets: readonly ProfileFacetEntry[];
    readonly metadata: RouteMetadata;
}

export function ProfileIndexPage({ facets, metadata }: ProfileIndexPageProps): ReactElement {
    useDocumentMetadata(metadata);

    return (
        <section aria-labelledby='indice-habilidades-titulo' className='fc-section fc-skills-index'>
            <div className='fc-shell'>
                <Link className='fc-skills-index__back' to={PROFILE_INDEX_ANCHOR}>Volver a la pirámide</Link>
                <h1 className='fc-title' id='indice-habilidades-titulo'>Todas las habilidades</h1>

                <div className='fc-skills-index__map'>
                    <div className='fc-skills-index__chart'>
                        <ProfileRadarChart facets={facets} />
                    </div>
                    {facets.map((facet: ProfileFacetEntry, index: number): ReactElement => (
                        <section
                            aria-labelledby={`indice-${facet.slug}`}
                            className='fc-skills-index__area'
                            data-position={index}
                            key={facet.slug}
                        >
                            <h2 className='fc-skills-index__name' id={`indice-${facet.slug}`}>
                                <Link
                                    aria-description={`${facet.score} sobre ${SKILL_SCORE_MAX}`}
                                    className='fc-skills-index__area-link'
                                    to={profileFacetPath(facet.slug)}
                                >
                                    {facet.title}
                                </Link>
                            </h2>
                            <ProfileFacetLinks facet={facet} />
                        </section>
                    ))}
                </div>
            </div>
        </section>
    );
}
