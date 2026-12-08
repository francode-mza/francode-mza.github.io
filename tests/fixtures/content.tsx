import { HOME_ROUTE } from '@app/router/siteRoutes';
import type { ExperienceGroup } from '@features/career/domain/entities/ExperienceGroup';
import type { CareerEntry } from '@features/career/ui/content/CareerEntry';
import type { ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import { createCareerRoutes } from '@features/career/ui/routes/careerRoutes';
import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import { createProfileRoutes } from '@features/profile/ui/routes/profileRoutes';
import type { ProjectEntry } from '@features/projects/ui/content/ProjectEntry';
import { createProjectRoutes } from '@features/projects/ui/routes/projectRoutes';
import type { SiteRoute } from '@shared/routing/siteRoute';
import type { ReactElement } from 'react';

export const FACET: ProfileFacetEntry = {
    overview: {
        highlights: [{ slug: 'arquitectura', text: <>Diseño sistemas backend modulares.</> }],
        intro: 'Construyo backend en Java y Spring Boot.',
        lists: [{ items: ['Microservicios', 'Diseño orientado a eventos'], title: 'Arquitectura' }]
    },
    score: 5,
    sections: [{
        Body: (): ReactElement => <p>Cuerpo de la faceta backend.</p>,
        slug: 'arquitectura-de-sistemas',
        title: 'Arquitectura de sistemas'
    }],
    slug: 'backend',
    summary: 'Diseño y construcción de sistemas backend modulares.',
    title: 'Backend'
};

export const PROJECT: ProjectEntry = {
    Body: (): ReactElement => <p>Cuerpo del proyecto.</p>,
    kind: 'research',
    slug: 'visto-bueno',
    summary: 'Gestión del ciclo de alquiler inmobiliario, de la publicación al contrato.',
    title: 'Visto Bueno',
    vertical: 'PropTech'
};

export const CURRENT_EXPERIENCE: ExperienceEntry = {
    contributions: [{
        Body: (): ReactElement => <p>Cuerpo del aporte.</p>,
        slug: 'motor-de-contratos',
        summary: 'Generación de contratos a partir del expediente.',
        title: 'Motor de contratos'
    }, { slug: 'onboarding', summary: 'Alta guiada de inmobiliarias.', title: 'Onboarding' }],
    end: null,
    organization: 'Empresa Actual',
    role: 'Líder técnico',
    slug: 'empresa-actual',
    start: '2023-03',
    summary: 'Arquitectura y equipo del producto.'
};

export const PAST_EXPERIENCE: ExperienceEntry = {
    contributions: [],
    end: '2023-02',
    organization: 'Empresa Anterior',
    role: 'Desarrollador backend',
    slug: 'empresa-anterior',
    start: '2019-08',
    summary: 'Servicios de pagos.'
};

export const EARLY_GROUP: ExperienceGroup = {
    end: '2018',
    positions: [{ organization: 'Estudio Contable', role: 'Pasante' }, { organization: 'Agencia Web', role: 'Desarrollador' }],
    slug: 'primeros-trabajos',
    start: '2016',
    summary: 'Estudio Contable, Agencia Web',
    title: 'Primeros trabajos'
};

export const EXPERIENCES_FIXTURE: readonly CareerEntry[] = [CURRENT_EXPERIENCE, PAST_EXPERIENCE, EARLY_GROUP];

export const FIXTURE_SITE_ROUTES: readonly SiteRoute[] = [
    HOME_ROUTE,
    ...createProfileRoutes([FACET]),
    ...createProjectRoutes([PROJECT]),
    ...createCareerRoutes(EXPERIENCES_FIXTURE)
];
