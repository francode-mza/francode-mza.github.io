import type { Project } from '@features/projects/domain/entities/Project';
import type { ProjectKind } from '@features/projects/domain/entities/ProjectKind';
import type { ProjectGroup } from '@features/projects/domain/policies/groupProjectsByKind';
import { groupProjectsByKind } from '@features/projects/domain/policies/groupProjectsByKind';
import { describe, expect, it } from 'vitest';

function project(slug: string, kind: ProjectKind): Project {
    return { kind, slug, summary: `Resumen de ${slug}.`, title: slug, vertical: 'EdTech' };
}

function slugsByKind(groups: readonly ProjectGroup<Project>[]): [ProjectKind, string[]][] {
    return groups.map((
        group: ProjectGroup<Project>
    ): [ProjectKind, string[]] => [group.kind, group.projects.map((item: Project): string => item.slug)]);
}

describe('groupProjectsByKind', (): void => {
    it('groups products, then methods, then research, keeping the list order inside each group', (): void => {
        const projects: Project[] = [
            project('get-a-job', 'research'),
            project('devflow', 'method'),
            project('nexo', 'research'),
            project('visto-bueno', 'product')
        ];

        expect(slugsByKind(groupProjectsByKind(projects))).toEqual([['product', ['visto-bueno']], ['method', ['devflow']], ['research', [
            'get-a-job',
            'nexo'
        ]]]);
    });

    it('leaves out the kinds without projects', (): void => {
        expect(slugsByKind(groupProjectsByKind([project('nexo', 'research')]))).toEqual([['research', ['nexo']]]);
        expect(groupProjectsByKind([])).toEqual([]);
    });
});
