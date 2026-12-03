import type { ProfileFacet } from '@features/profile/domain/entities/ProfileFacet';
import type { ReactElement } from 'react';

export interface ProfileFacetEntry extends ProfileFacet {
    readonly Body: () => ReactElement;
}
