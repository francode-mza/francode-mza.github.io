import type { PyramidFacet } from '@features/profile/domain/entities/PyramidFacet';

export const PROFILE_PYRAMID: readonly PyramidFacet[] = [{
    aiTags: ['contexto', 'delegación', 'verificación'],
    aiTitle: 'Liderazgo con IA',
    disciplineTags: { label: 'Responsabilidades', tags: ['dirección', 'equipo', 'criterio'] },
    headline: ['AI', 'native'],
    level: 'alcance',
    practices: [
        'Construir una cultura de IA en el equipo, compartiendo prácticas y aprendizajes',
        'Dar a los agentes contexto sobre las decisiones del equipo',
        'Delegar tareas con alcance y criterios de aceptación',
        'Revisar la evidencia antes de integrar los resultados'
    ],
    slug: 'lead',
    subsections: [
        'Priorizar el trabajo según impacto y riesgo',
        'Alinear al equipo en decisiones técnicas',
        'Tomar decisiones con información incompleta',
        'Entrevistas y selección de colaboradores'
    ],
    title: 'LEAD'
}, {
    aiTags: ['metadatos', 'IA asistida', 'revisión humana'],
    aiTitle: 'UX dinámica con IA',
    disciplineTags: { label: 'Diseño de interacción', tags: ['roles', 'accesos', 'recorridos'] },
    headline: ['UX dinámica'],
    level: 'aplicación',
    practices: [
        'Campos y controles que se adaptan al contexto',
        'Requisitos y bloqueos con un motivo y una forma de resolverlos',
        'Sugerencias con evidencia para que la persona pueda decidir'
    ],
    slug: 'ux',
    subsections: [
        'Puntos de entrada según el rol y la tarea',
        'Acceso directo para acciones puntuales',
        'Continuidad entre canales y próximos pasos claros'
    ],
    title: 'UX'
}, {
    aiTags: ['POC', 'MVP', 'Producción'],
    disciplineTags: { label: 'De 0 a 1', tags: ['discovery', 'alcance', 'activación'] },
    headline: ['POC → MVP → PRODUCCIÓN'],
    level: 'aplicación',
    practices: [
        'POC · Prototipar para probar una hipótesis',
        'MVP · Acotar el flujo y probarlo con usuarios',
        'Producción · Analizar uso y priorizar mejoras'
    ],
    slug: 'product',
    subsections: [
        'Hipótesis a partir de entrevistas y del uso observado',
        'Recorte de la primera oferta comercial',
        'Diseño del primer uso con menos pasos'
    ],
    title: 'PRODUCT'
}, {
    aiTags: ['TDD', 'revisión asistida', 'diagnóstico'],
    aiTitle: 'IA para la calidad del software',
    disciplineTags: { label: 'Pruebas', tags: ['unit', 'integration', 'regression'] },
    headline: ['TDD · revisión · diagnóstico'],
    level: 'base técnica',
    practices: [
        'Diseño de casos de prueba y casos límite',
        'Revisión de cambios contra especificaciones',
        'Diagnóstico y reproducción de fallas'
    ],
    slug: 'calidad',
    subsections: ['Invariantes de negocio', 'Pruebas de contratos e integración', 'Observabilidad en producción'],
    title: 'CALIDAD'
}, {
    aiTags: ['SDD', 'RAG', 'MCP', 'agentes'],
    disciplineTags: { label: 'Arquitecturas', tags: ['distribuidas', 'transaccionales', 'eventos'] },
    headline: ['SDD · RAG · MCP · agentes'],
    level: 'base técnica',
    practices: ['Reingeniería de sistemas legacy', 'Definición de especificaciones para los agentes'],
    slug: 'backend',
    subsections: ['Servicios e integraciones', 'Modernización de plataformas'],
    title: 'BACKEND'
}];
