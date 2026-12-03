import type { Position } from '@features/career/domain/entities/Position';
import type { Year } from '@features/career/domain/entities/Year';

export interface ExperienceGroup {
    readonly end: Year;
    readonly positions: readonly Position[];
    readonly slug: string;
    readonly start: Year;
    readonly summary: string;
    readonly title: string;
}
