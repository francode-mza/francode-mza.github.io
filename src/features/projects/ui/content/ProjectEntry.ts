import type { Project } from '@features/projects/domain/entities/Project';
import type { ReactElement } from 'react';

export interface ProjectEntry extends Project {
    readonly Body: () => ReactElement;
}
