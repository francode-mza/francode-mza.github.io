import type { ProfileSkill } from '@features/profile/domain/entities/ProfileSkill';

const CAREER: Pick<ProfileSkill, 'destination' | 'href'> = { destination: 'la trayectoria', href: '/trayectoria/' };

const PROJECTS: Pick<ProfileSkill, 'destination' | 'href'> = { destination: 'los proyectos', href: '/proyectos/' };

export const PROFILE_SKILLS: readonly ProfileSkill[] = [
    { ...CAREER, label: 'Backend', score: 5 },
    { ...CAREER, label: 'Arquitectura', score: 4 },
    { ...CAREER, label: 'Modernización', score: 4 },
    { destination: 'el proyecto Visto Bueno', href: '/proyectos/visto-bueno/', label: 'Producto', score: 3 },
    { ...PROJECTS, label: 'IA aplicada', score: 4 },
    { destination: 'el proyecto DevFlow', href: '/proyectos/devflow/', label: 'IA en el SDLC', score: 5 },
    { ...CAREER, label: 'Liderazgo', score: 4 },
    { ...CAREER, label: 'Calidad', score: 4 }
];
