import type { ProjectKind } from '@features/projects/domain/entities/ProjectKind';

export interface Project {
    readonly kind: ProjectKind;
    readonly slug: string;
    readonly summary: string;
    readonly title: string;
    readonly vertical: string;
}
