import { createCareerNavigation } from '@features/career';
import { createProfileNavigation } from '@features/profile';
import { createProjectsNavigation } from '@features/projects';
import type { SiteNavigationLink } from '@shared/routing/siteRoute';

export const SITE_NAVIGATION: readonly SiteNavigationLink[] = [
    ...createProfileNavigation(),
    ...createProjectsNavigation(),
    ...createCareerNavigation()
];
