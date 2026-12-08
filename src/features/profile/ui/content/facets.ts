import { BACKEND } from '@features/profile/ui/content/facets/backend';
import { CALIDAD } from '@features/profile/ui/content/facets/calidad';
import { IA } from '@features/profile/ui/content/facets/ia';
import { INTERFACES } from '@features/profile/ui/content/facets/interfaces';
import { LIDERAZGO } from '@features/profile/ui/content/facets/liderazgo';
import { PRODUCTO } from '@features/profile/ui/content/facets/producto';
import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';

export const PROFILE_FACETS: readonly ProfileFacetEntry[] = [BACKEND, PRODUCTO, INTERFACES, IA, LIDERAZGO, CALIDAD];
