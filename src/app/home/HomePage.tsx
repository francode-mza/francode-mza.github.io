import { SITE_NAVIGATION } from '@app/layout/siteNavigation';
import { ProfileFacetsSection } from '@features/profile';
import { ProfileIntroSection } from '@features/profile';
import { ProfileSkillsSection } from '@features/profile';
import { ROUTE_METADATA } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import type { ReactElement } from 'react';

export function HomePage(): ReactElement {
    useDocumentMetadata(ROUTE_METADATA.home);

    return (
        <>
            <ProfileIntroSection navigation={SITE_NAVIGATION} />
            <ProfileSkillsSection />
            <ProfileFacetsSection />
        </>
    );
}
