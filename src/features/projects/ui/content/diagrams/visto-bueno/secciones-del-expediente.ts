import type { DiagramDefinition } from '@shared/diagram/DiagramDefinition';

export const VISTO_BUENO_CASE_SECTIONS_DIAGRAM: DiagramDefinition = {
    arrows: [
        { points: [[204, 98], [230, 98]] },
        { points: [[204, 178], [230, 178]] },
        { points: [[450, 98], [470, 98]] },
        { points: [[450, 178], [470, 178]] },
        { points: [[560, 206], [560, 230]] },
        { points: [[470, 258], [450, 258]] },
        { points: [[470, 338], [450, 338]] }
    ],
    caption:
        'Los contextos no se leen las tablas: cada uno deja una foto versionada en el expediente y el siguiente paso parte de esa foto.',
    description:
        'El expediente guarda cuatro secciones append-only y versionadas. Publicación escribe la entrada de la propiedad al iniciar el caso y Participantes congela al grupo con su documentación. El motor de contrato lee sólo esas dos fotos, nunca los módulos que las escribieron. Al emitir, el contexto contractual y el contrato emitido se escriben juntos, en una transacción. El estado del caso no se edita: se deriva de qué secciones existen.',
    groups: [{ height: 342, label: 'Expediente', width: 240, x: 220, y: 40 }],
    height: 398,
    labels: [{ anchor: 'middle', text: 'escribe', x: 114, y: 28 }, { anchor: 'middle', text: 'lee y emite', x: 560, y: 28 }],
    legend: [{ label: 'código, corre solo', stroke: 'solid' }, { label: 'fotos versionadas', stroke: 'dotted' }],
    nodes: [
        { height: 56, lines: ['inicia el caso'], stroke: 'solid', title: 'Publicación', width: 180, x: 24, y: 70 },
        { height: 56, lines: ['congela el grupo'], stroke: 'solid', title: 'Participantes', width: 180, x: 24, y: 150 },
        {
            height: 136,
            lines: ['se calcula según', 'qué secciones hay', 'no se edita a mano'],
            stroke: 'solid',
            title: 'Estado derivado',
            width: 180,
            x: 24,
            y: 230
        },
        { height: 56, lines: ['foto al iniciar el caso'], stroke: 'dotted', title: 'Entrada de la propiedad', width: 220, x: 230, y: 70 },
        { height: 56, lines: ['personas y su documentación'], stroke: 'dotted', title: 'Participantes', width: 220, x: 230, y: 150 },
        { height: 56, lines: ['datos que usó el contrato'], stroke: 'dotted', title: 'Contexto contractual', width: 220, x: 230, y: 230 },
        { height: 56, lines: ['revisión exacta publicada'], stroke: 'dotted', title: 'Contrato emitido', width: 220, x: 230, y: 310 },
        {
            height: 136,
            lines: ['lee las dos fotos', 'nunca los módulos'],
            stroke: 'solid',
            title: 'Motor de contrato',
            width: 180,
            x: 470,
            y: 70
        },
        { height: 136, lines: ['escribe las dos', 'en una transacción'], stroke: 'solid', title: 'Emisión', width: 180, x: 470, y: 230 }
    ],
    title: 'Las secciones del expediente: fotos versionadas entre contextos',
    width: 680
};
