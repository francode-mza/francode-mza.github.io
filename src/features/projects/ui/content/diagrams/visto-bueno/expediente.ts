import type { DiagramDefinition } from '@shared/diagram/DiagramDefinition';

export const VISTO_BUENO_CASE_FILE_DIAGRAM: DiagramDefinition = {
    arrows: [
        { points: [[340, 72], [340, 130]] },
        { points: [[450, 158], [470, 158]] },
        { points: [[340, 186], [340, 216]] },
        { points: [[470, 253], [450, 253]] },
        { points: [[230, 253], [210, 253]] },
        { points: [[340, 290], [340, 364]] },
        { points: [[340, 420], [340, 444]] },
        { points: [[340, 518], [340, 542]] },
        { points: [[450, 579], [470, 579]] },
        { dashed: true, points: [[230, 596], [16, 596], [16, 170], [230, 170]] },
        { points: [[340, 616], [340, 640]] }
    ],
    caption:
        'El expediente en el centro: lo que llega por el link lo ordena un agente, una persona lo acepta y cada documento termina como datos con su origen.',
    description:
        'El inquilino y sus garantes mandan fotos por el link del expediente, sin cuenta. La recepción custodia el original y descarta los repetidos. Un agente de IA clasifica cada archivo, extrae su evidencia y la reconcilia con las personas del caso, que consulta en modo de sólo lectura, y propone a quién pertenece. El operador acepta a la persona y su rol, y el documento entra al expediente. Allí la IA lo lee y describe lo que contiene, y un evaluador en código decide si sirve, con una comparación de nombres por IA cuando los identificadores no alcanzan. Si se observa, se vuelve a pedir por el link. Lo que sirve queda como datos estructurados: personas, domicilio y empleo, cada dato con su origen.',
    groups: [{ height: 210, label: 'Link inteligente', width: 630, x: 30, y: 96 }, {
        height: 400,
        label: 'Expediente',
        width: 630,
        x: 30,
        y: 330
    }],
    height: 746,
    labels: [{ text: 'propone, no aprueba', x: 350, y: 320 }, { text: 'si se observa,', x: 40, y: 566 }, {
        text: 'se vuelve a pedir',
        x: 40,
        y: 582
    }],
    legend: [
        { label: 'personas', stroke: 'bold' },
        { label: 'la IA propone', stroke: 'dashed' },
        { label: 'código, corre solo', stroke: 'solid' },
        { label: 'archivos y datos', stroke: 'dotted' },
        { label: 'resultado', stroke: 'filled' }
    ],
    nodes: [
        { height: 56, lines: ['fotos desde el celular'], stroke: 'bold', title: 'Inquilino y garantes', width: 220, x: 230, y: 16 },
        { height: 56, lines: ['sin cuenta · sin repetidos'], stroke: 'solid', title: 'Recepción', width: 220, x: 230, y: 130 },
        { height: 56, lines: ['custodia sellada'], stroke: 'dotted', title: 'Originales', width: 180, x: 470, y: 130 },
        {
            height: 74,
            lines: ['clasifica y extrae', 'reconcilia con el caso'],
            stroke: 'dashed',
            title: 'Agente',
            width: 220,
            x: 230,
            y: 216
        },
        { height: 74, lines: ['del caso y del tenant', 'sólo lectura'], stroke: 'dotted', title: 'Personas', width: 180, x: 470, y: 216 },
        {
            height: 74,
            lines: ['campos con su estado', 'y su procedencia'],
            stroke: 'dotted',
            title: 'Evidencia',
            width: 166,
            x: 44,
            y: 216
        },
        { height: 56, lines: ['acepta persona y rol'], stroke: 'bold', title: 'Operador', width: 220, x: 230, y: 364 },
        {
            height: 74,
            lines: ['describe lo que contiene', 'campo, estado y origen'],
            stroke: 'dashed',
            title: 'Lectura OCR',
            width: 220,
            x: 230,
            y: 444
        },
        { height: 74, lines: ['decide si sirve', 'tipo, titular y DNI'], stroke: 'solid', title: 'Evaluador', width: 220, x: 230, y: 542 },
        {
            height: 74,
            lines: ['por IA, sólo texto', 'si el DNI no alcanza'],
            stroke: 'dashed',
            title: 'Nombres',
            width: 180,
            x: 470,
            y: 542
        },
        {
            height: 74,
            lines: ['personas, domicilio, empleo', 'cada dato con su origen'],
            stroke: 'filled',
            title: 'Datos estructurados',
            width: 220,
            x: 230,
            y: 640
        }
    ],
    title: 'El expediente: del link a los datos estructurados',
    width: 680
};
