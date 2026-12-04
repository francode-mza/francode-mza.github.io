import type { DiagramDefinition } from '@shared/diagram/DiagramDefinition';

export const GET_A_JOB_QUALIFICATION_DIAGRAM: DiagramDefinition = {
    arrows: [{ points: [[145, 200], [145, 232]] }, { points: [[535, 200], [535, 232]] }],
    caption: 'Un requisito y un aporte, comparados dimensión por dimensión. Caso ficticio.',
    description:
        'A la izquierda, un requisito de la oferta con sus descriptores: tecnología Oracle, práctica vistas materializadas, tarea reportes, contexto no indicado. A la derecha, un aporte de la memoria: tecnología PostgreSQL, práctica vistas materializadas, tarea reportes de facturación, contexto cobranzas 2021. En el medio, el veredicto por dimensión: distinta, igual, igual, sin dato. Abajo, la relación resultante: transferible, cubre práctica y tarea, límite Oracle sin acreditar.',
    height: 300,
    labels: [
        { kind: 'text', text: 'tecnología · Oracle', x: 26, y: 90 },
        { kind: 'text', text: 'práctica · vistas materializadas', x: 26, y: 120 },
        { kind: 'text', text: 'tarea · reportes', x: 26, y: 150 },
        { kind: 'text', text: 'contexto · no indicado', x: 26, y: 180 },
        { kind: 'text', text: 'tecnología · PostgreSQL', x: 416, y: 90 },
        { kind: 'text', text: 'práctica · vistas materializadas', x: 416, y: 120 },
        { kind: 'text', text: 'tarea · reportes de facturación', x: 416, y: 150 },
        { kind: 'text', text: 'contexto · cobranzas, 2021', x: 416, y: 180 }
    ],
    nodes: [
        { align: 'start', height: 180, place: 'top', stroke: 'dotted', title: 'Requisito de la oferta', width: 270, x: 10, y: 20 },
        { align: 'start', height: 180, place: 'top', stroke: 'dotted', title: 'Aporte de la memoria', width: 270, x: 400, y: 20 },
        { height: 22, stroke: 'solid', title: 'distinta', width: 90, x: 295, y: 75 },
        { height: 22, stroke: 'filled', title: 'igual', width: 90, x: 295, y: 105 },
        { height: 22, stroke: 'filled', title: 'igual', width: 90, x: 295, y: 135 },
        { height: 22, stroke: 'dotted', title: 'sin dato', width: 90, x: 295, y: 165 },
        {
            height: 56,
            lines: ['cubre práctica y tarea; límite: Oracle sin acreditar'],
            stroke: 'dashed',
            title: 'Relación: transferible',
            width: 440,
            x: 120,
            y: 232
        }
    ],
    title: 'Calificar un requisito: comparar dimensión por dimensión',
    width: 680
};
