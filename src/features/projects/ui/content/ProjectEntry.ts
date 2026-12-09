import type { Project } from '@features/projects/domain/entities/Project';
import type { ReactElement } from 'react';

export interface ProjectSectionEntry {
    readonly Body: () => ReactElement;
    readonly slug: string;
    readonly summary: string;
    readonly title: string;
}

export interface ProjectEntry extends Project {
    readonly Body: () => ReactElement;
    readonly sections?: readonly ProjectSectionEntry[];
}
