import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import { PROFILE_FACETS_ANCHOR } from '@features/profile/ui/routes/profileRoutes';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import { ContentArticle } from '@shared/ui/ContentArticle';
import type { ReactElement } from 'react';

interface ProfileFacetPageProps {
    readonly facet: ProfileFacetEntry;
    readonly metadata: RouteMetadata;
}

export function ProfileFacetPage({ facet, metadata }: ProfileFacetPageProps): ReactElement {
    useDocumentMetadata(metadata);

    return (
        <ContentArticle
            back={{ label: 'Volver al perfil', to: PROFILE_FACETS_ANCHOR }}
            eyebrow='Perfil'
            lead={facet.summary}
            title={facet.title}
        >
            <facet.Body />
        </ContentArticle>
    );
}
