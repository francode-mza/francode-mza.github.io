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
        'Experiencia adaptada al tipo de usuario',
        'Jerarquía de información para guiar la atención',
        'Patrones y controles consistentes'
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
    title: 'PRODUCTO'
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
    aiTags: ['SDD', 'RAG', 'salidas estructuradas'],
    aiTitle: 'Desarrollo e integración con IA',
    disciplineTags: { label: 'Desarrollo de servicios', tags: ['APIs', 'persistencia', 'integraciones'] },
    headline: ['SDD · RAG · integración'],
    level: 'base técnica',
    practices: [
        'Especificaciones y criterios de aceptación para el desarrollo con agentes',
        'Recuperación y preparación de contexto para los modelos',
        'Integración de modelos y validación de sus respuestas'
    ],
    slug: 'backend',
    subsections: [
        'Contratos de API, validación y manejo de errores',
        'Modelado de datos, consultas y transacciones',
        'Integraciones síncronas y asíncronas'
    ],
    title: 'BACKEND'
}, {
    aiTags: ['contraste', 'evaluación', 'documentación'],
    aiTitle: 'Criterio arquitectónico con IA',
    disciplineNote: { label: 'De 0 a 1 · Monolitos modulares con DDD', to: '/proyectos/visto-bueno/arquitectura/' },
    disciplineTags: { label: 'Diseño y evolución de sistemas', tags: ['dominio', 'microservicios', 'modernización'] },
    headline: ['Criterio · alternativas'],
    level: 'fundamento',
    practices: [
        'Desafío mis ideas con IA y estudio alternativas.',
        'Tomo la decisión y dejo claros los motivos.',
        'Preparo documentación para cada audiencia y construyo una base de conocimiento compartida.'
    ],
    slug: 'arquitectura',
    subsections: [
        'Límites del dominio y propiedad de los datos',
        'Sistemas transaccionales orientados a eventos',
        'Extracción incremental de monolitos'
    ],
    title: 'ARQUITECTURA'
}];
