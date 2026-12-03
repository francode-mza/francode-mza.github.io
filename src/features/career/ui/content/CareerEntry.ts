import type { ExperienceGroup } from '@features/career/domain/entities/ExperienceGroup';
import type { ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';

export type CareerEntry = ExperienceEntry | ExperienceGroup;

export function isExperienceGroup(entry: CareerEntry): entry is ExperienceGroup {
    return 'positions' in entry;
}
