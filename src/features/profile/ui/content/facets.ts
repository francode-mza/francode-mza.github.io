import { BACKEND } from '@features/profile/ui/content/facets/backend';
import { IA } from '@features/profile/ui/content/facets/ia';
import { LIDERAZGO } from '@features/profile/ui/content/facets/liderazgo';
import { PRODUCTO } from '@features/profile/ui/content/facets/producto';
import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';

export const PROFILE_FACETS: readonly ProfileFacetEntry[] = [BACKEND, IA, PRODUCTO, LIDERAZGO];
