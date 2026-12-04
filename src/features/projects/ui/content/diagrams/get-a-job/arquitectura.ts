import type { DiagramDefinition } from '@shared/diagram/DiagramDefinition';

export const GET_A_JOB_ARCHITECTURE_DIAGRAM: DiagramDefinition = {
    arrows: [
        { points: [[340, 72], [340, 100]] },
        { points: [[250, 126], [200, 126], [200, 214]] },
        { points: [[340, 152], [340, 214]] },
        { points: [[430, 240], [460, 240]] },
        { points: [[340, 266], [340, 310]] },
        { points: [[550, 310], [550, 266]] },
        { points: [[460, 336], [430, 336]] },
        { points: [[235, 362], [235, 440]] },
        { points: [[550, 478], [550, 362]] },
        { points: [[440, 572], [460, 572]] }
    ],
    caption: 'Quién le habla a quién: la persona, Claude Code, las piezas del plugin y la carpeta de datos.',
    description:
        'La persona habla con Claude Code. Claude Code carga las skills del plugin y sus hooks vigilan las escrituras. Las skills delegan en subagentes y llaman al núcleo, que valida contra el contrato y es el único que lee y escribe la carpeta de datos. El taller copia contrato y prompts al plugin. De la carpeta de datos salen las páginas y el CV.',
    groups: [{ height: 210, label: 'Plugin get-a-job', width: 620, x: 30, y: 180 }, {
        height: 196,
        label: 'Carpeta de datos',
        width: 410,
        x: 30,
        y: 440
    }],
    height: 650,
    labels: [{ text: 'lee y escribe', x: 245, y: 412 }, { text: 'se copia', x: 560, y: 424 }],
    legend: [{ label: 'la persona decide', stroke: 'bold' }, { label: 'el modelo propone', stroke: 'dashed' }, {
        label: 'código, corre solo',
        stroke: 'solid'
    }, { label: 'archivos', stroke: 'dotted' }],
    nodes: [
        { height: 52, lines: ['pide, revisa y aprueba'], stroke: 'bold', title: 'Persona', width: 180, x: 250, y: 20 },
        { height: 52, lines: ['chat y modelo'], stroke: 'dashed', title: 'Claude Code', width: 180, x: 250, y: 100 },
        { height: 52, lines: ['cuidan las escrituras'], stroke: 'solid', title: 'Hooks', width: 180, x: 40, y: 214 },
        { height: 52, lines: ['un comando por módulo'], stroke: 'dashed', title: 'Skills', width: 180, x: 250, y: 214 },
        { height: 52, lines: ['leen avisos y redactan'], stroke: 'dashed', title: 'Subagentes', width: 180, x: 460, y: 214 },
        {
            height: 52,
            lines: ['herramientas en Python, valida y guarda'],
            stroke: 'solid',
            title: 'Núcleo (servidor MCP)',
            width: 390,
            x: 40,
            y: 310
        },
        { height: 52, lines: ['copia del taller'], stroke: 'dotted', title: 'Contrato y prompts', width: 180, x: 460, y: 310 },
        { height: 52, lines: ['historial laboral'], stroke: 'dotted', title: 'Memoria', width: 180, x: 40, y: 478 },
        { height: 52, lines: ['avisos leídos'], stroke: 'dotted', title: 'Ofertas', width: 180, x: 240, y: 478 },
        { height: 52, lines: ['informes por oferta'], stroke: 'dotted', title: 'Afinidad', width: 180, x: 40, y: 546 },
        { height: 52, lines: ['plan y CV'], stroke: 'dotted', title: 'Postulaciones', width: 180, x: 240, y: 546 },
        { height: 52, lines: ['diseño y laboratorio'], stroke: 'dotted', title: 'Taller (Get Job)', width: 180, x: 460, y: 478 },
        { height: 52, lines: ['HTML, Word y PDF'], stroke: 'dotted', title: 'Páginas y CV', width: 180, x: 460, y: 546 }
    ],
    title: 'Overview de arquitectura de Get a Job',
    width: 680
};
