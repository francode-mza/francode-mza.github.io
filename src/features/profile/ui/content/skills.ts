import type { ProfileSkill } from '@features/profile/domain/entities/ProfileSkill';

const CAREER: Pick<ProfileSkill, 'destination' | 'href'> = { destination: 'la trayectoria', href: '/trayectoria/' };

const PROJECTS: Pick<ProfileSkill, 'destination' | 'href'> = { destination: 'los proyectos', href: '/proyectos/' };

export const PROFILE_SKILLS: readonly ProfileSkill[] = [
    { ...CAREER, label: 'Backend', score: 9 },
    { ...CAREER, label: 'Arquitectura', score: 8 },
    { ...CAREER, label: 'Modernización', score: 8 },
    { destination: 'el proyecto Visto Bueno', href: '/proyectos/visto-bueno/', label: 'Producto', score: 6 },
    { ...PROJECTS, label: 'IA aplicada', score: 7 },
    { destination: 'el proyecto DevFlow', href: '/proyectos/devflow/', label: 'IA en el SDLC', score: 9 },
    { ...CAREER, label: 'Liderazgo', score: 7 },
    { ...CAREER, label: 'Calidad', score: 8 }
];
