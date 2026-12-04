import type { ProfileFacetList } from '@features/profile/domain/entities/ProfileFacetList';

export interface ProfileFacet {
    readonly highlights: readonly string[];
    readonly intro: string;
    readonly lists: readonly ProfileFacetList[];
    readonly slug: string;
    readonly summary: string;
    readonly title: string;
}
