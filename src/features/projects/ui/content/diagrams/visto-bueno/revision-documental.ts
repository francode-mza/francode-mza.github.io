import type { DiagramDefinition } from '@shared/diagram/DiagramDefinition';

export const VISTO_BUENO_DOCUMENT_REVIEW_DIAGRAM: DiagramDefinition = {
    arrows: [{ points: [[85, 68], [85, 94]] }, { points: [[156, 127], [184, 127]] }, { points: [[326, 127], [354, 127]] }, {
        points: [[496, 127], [524, 127]]
    }],
    caption: 'En la verificación documental, el operador puede consultar el original y corregir la lectura antes de confirmarla.',
    description:
        'El modelo extrae los campos del documento original. El código valida el esquema y contrasta los datos con el expediente. El operador revisa, corrige o confirma la lectura. El sistema registra los datos aceptados con su origen.',
    height: 176,
    legend: [{ label: 'documento', stroke: 'dotted' }, { label: 'modelo', stroke: 'dashed' }, { label: 'código', stroke: 'solid' }, {
        label: 'persona',
        stroke: 'bold'
    }, { label: 'resultado', stroke: 'filled' }],
    nodes: [
        { height: 52, lines: ['archivo recibido'], stroke: 'dotted', title: 'Original', width: 142, x: 14, y: 16 },
        { height: 66, lines: ['extrae campos'], stroke: 'dashed', title: 'Lectura con IA', width: 142, x: 14, y: 94 },
        { height: 66, lines: ['esquema y cotejo', 'con el caso'], stroke: 'solid', title: 'Validación', width: 142, x: 184, y: 94 },
        { height: 66, lines: ['corrige o', 'confirma'], stroke: 'bold', title: 'Operador', width: 142, x: 354, y: 94 },
        { height: 66, lines: ['datos con origen'], stroke: 'filled', title: 'Confirmación', width: 142, x: 524, y: 94 }
    ],
    title: 'De la lectura del documento a la confirmación humana',
    width: 680
};
