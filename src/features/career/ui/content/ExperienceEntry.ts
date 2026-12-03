import type { Contribution } from '@features/career/domain/entities/Contribution';
import type { Experience } from '@features/career/domain/entities/Experience';
import type { ReactElement } from 'react';

export interface ContributionEntry extends Contribution {
    readonly Body?: () => ReactElement;
}

export interface ExperienceEntry extends Experience {
    readonly contributions: readonly ContributionEntry[];
}
