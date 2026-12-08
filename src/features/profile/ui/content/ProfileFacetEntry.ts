import type { ProfileFacet } from '@features/profile/domain/entities/ProfileFacet';
import type { ReactElement } from 'react';
import type { ReactNode } from 'react';

export interface ProfileFacetSection {
    readonly Body: () => ReactElement;
    readonly slug: string;
    readonly title: string;
}

export interface ProfileFacetOverviewList {
    readonly items: readonly string[];
    readonly title: string;
}

export interface ProfileFacetHighlight {
    readonly slug: string;
    readonly text: ReactElement;
}

interface ProfileFacetOverview {
    readonly highlights: readonly ProfileFacetHighlight[];
    readonly intro: ReactNode;
    readonly lists: readonly ProfileFacetOverviewList[];
}

export interface ProfileFacetEntry extends ProfileFacet {
    readonly lead?: ReactElement;
    readonly overview: ProfileFacetOverview;
    readonly sections: readonly ProfileFacetSection[];
}
