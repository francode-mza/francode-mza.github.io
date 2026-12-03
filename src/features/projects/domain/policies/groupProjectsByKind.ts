import type { Project } from '@features/projects/domain/entities/Project';
import type { ProjectKind } from '@features/projects/domain/entities/ProjectKind';

export interface ProjectGroup<T extends Project> {
    readonly kind: ProjectKind;
    readonly projects: readonly T[];
}

export const PROJECT_KIND_ORDER: readonly ProjectKind[] = ['product', 'method', 'research'];

export function groupProjectsByKind<T extends Project>(projects: readonly T[]): readonly ProjectGroup<T>[] {
    const groups: ProjectGroup<T>[] = PROJECT_KIND_ORDER.map((kind: ProjectKind): ProjectGroup<T> => ({
        kind,
        projects: projects.filter((project: T): boolean => project.kind === kind)
    }));

    return groups.filter((group: ProjectGroup<T>): boolean => group.projects.length > 0);
}
