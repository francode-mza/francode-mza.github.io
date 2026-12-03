import type { ExperienceGroup } from '@features/career/domain/entities/ExperienceGroup';

export const PRIMEROS_TRABAJOS: ExperienceGroup = {
    end: '2016',
    positions: [{ organization: 'Departamento General de Irrigación', role: 'Pasante Analista de Sistemas' }, {
        organization: 'CVTeam',
        role: 'Desarrollador fullstack'
    }, { organization: 'Hormicon', role: 'Desarrollador backend' }],
    slug: 'primeros-trabajos',
    start: '2014',
    summary: 'Irrigación, CVTeam, Hormicon',
    title: 'Primeros trabajos'
};
