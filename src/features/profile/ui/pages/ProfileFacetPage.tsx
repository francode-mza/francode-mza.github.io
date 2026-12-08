import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import type { ProfileFacetSection } from '@features/profile/ui/content/ProfileFacetEntry';
import { PROFILE_INDEX_ANCHOR } from '@features/profile/ui/routes/profileRoutes';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import { ContentArticle } from '@shared/ui/ContentArticle';
import type { ReactElement } from 'react';
import '@features/profile/ui/styles/profile-facet.css';

interface ProfileFacetPageProps {
    readonly facet: ProfileFacetEntry;
    readonly metadata: RouteMetadata;
}

export function ProfileFacetPage({ facet, metadata }: ProfileFacetPageProps): ReactElement {
    useDocumentMetadata(metadata);

    return (
        <ContentArticle
            back={{ label: 'Índice de habilidades', to: PROFILE_INDEX_ANCHOR }}
            backAtTop
            lead={facet.lead ?? facet.summary}
            title={facet.title}
        >
            {facet.sections.map((section: ProfileFacetSection): ReactElement => (
                <section aria-labelledby={`${section.slug}-titulo`} className='fc-facet-section' id={section.slug} key={section.slug}>
                    <h2 className='fc-facet-section__title' id={`${section.slug}-titulo`}>{section.title}</h2>
                    <section.Body />
                </section>
            ))}
        </ContentArticle>
    );
}
