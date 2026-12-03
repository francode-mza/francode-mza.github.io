import { ProfileFacetsSection } from '@features/profile';
import { ProfileIntroSection } from '@features/profile';
import { ProjectsSummarySection } from '@features/projects';
import { ROUTE_METADATA } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import type { ReactElement } from 'react';

export function HomePage(): ReactElement {
    useDocumentMetadata(ROUTE_METADATA.home);

    return (
        <>
            <ProfileIntroSection />
            <ProfileFacetsSection />
            <ProjectsSummarySection />
        </>
    );
}
