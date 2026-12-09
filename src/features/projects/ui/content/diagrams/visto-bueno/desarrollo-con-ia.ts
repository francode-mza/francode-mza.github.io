import type { DiagramDefinition } from '@shared/diagram/DiagramDefinition';

export const VISTO_BUENO_DEVFLOW_DIAGRAM: DiagramDefinition = {
    arrows: [
        { points: [[204, 43], [246, 43]] },
        { points: [[434, 43], [476, 43]] },
        { points: [[570, 70], [570, 92], [183, 92], [183, 116]] },
        { points: [[497, 92], [497, 116]] },
        { points: [[183, 170], [183, 192], [340, 192], [340, 216]] },
        { points: [[497, 170], [497, 192], [340, 192], [340, 216]] }
    ],
    caption: 'DevFlow registra los resultados de las pruebas y de la revisión de código antes de cerrar el ítem con un commit.',
    description:
        'A partir de un plan aprobado, un agente escribe la especificación y otro la revisa. Tras la implementación, la suite de pruebas y la revisión independiente de código se ejecutan en paralelo. Con ambas verificaciones aprobadas, se registra un commit por ítem.',
    height: 286,
    legend: [{ label: 'agente', stroke: 'dashed' }, { label: 'verificación automática', stroke: 'solid' }, {
        label: 'resultado',
        stroke: 'filled'
    }],
    nodes: [
        { height: 54, lines: ['del plan al diseño'], stroke: 'dashed', title: 'Especificación', width: 188, x: 16, y: 16 },
        { height: 54, lines: ['agente independiente'], stroke: 'dashed', title: 'Revisión de diseño', width: 188, x: 246, y: 16 },
        { height: 54, lines: ['código y pruebas'], stroke: 'dashed', title: 'Implementación', width: 188, x: 476, y: 16 },
        { height: 54, lines: ['suite declarada'], stroke: 'solid', title: 'Pruebas', width: 188, x: 89, y: 116 },
        { height: 54, lines: ['agente independiente'], stroke: 'dashed', title: 'Revisión de código', width: 188, x: 403, y: 116 },
        { height: 54, lines: ['uno por ítem'], stroke: 'filled', title: 'Commit', width: 188, x: 246, y: 216 }
    ],
    title: 'DevFlow de la especificación al commit',
    width: 680
};
