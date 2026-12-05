import type { DiagramDefinition } from '@shared/diagram/DiagramDefinition';

export const VISTO_BUENO_CONTRACT_MODEL_DIAGRAM: DiagramDefinition = {
    arrows: [
        { points: [[340, 72], [340, 130]] },
        { points: [[450, 158], [470, 158]] },
        { points: [[340, 186], [340, 216]] },
        { points: [[450, 240], [470, 240]] },
        { dashed: true, points: [[470, 266], [450, 266]] },
        { points: [[340, 290], [340, 320]] },
        { points: [[340, 376], [340, 442]] },
        { points: [[340, 528], [340, 552]] },
        { points: [[210, 589], [230, 589]] },
        { points: [[450, 589], [470, 589]] },
        { points: [[340, 626], [340, 660]] },
        { points: [[560, 626], [560, 688], [450, 688]] },
        { points: [[340, 716], [340, 756]] }
    ],
    caption:
        'La ingesta de un contrato: la IA divide, modela y vincula cada cláusula, el código verifica y compila, y una persona aprueba en cada tramo.',
    description:
        'El contrato fuente de la inmobiliaria llega en Word. La lectura extrae el texto conservando de dónde sale cada parte y custodia el original con su hash. Una IA lo divide en preámbulo, cláusulas y cierre, y el código verifica cada cita contra el texto original; si falla, reintenta con los errores. Una persona corrige la división y la aprueba. Después, cláusula por cláusula, la IA detecta las variables y prueba que sustituirlas reproduce el texto, y un asistente de IA une cada variable con un dato que el expediente puede ofrecer, según el catálogo de datos. El operador confirma cada vínculo y un compilador determinista, sin IA, arma el modelo de contrato: cláusulas con variables, listo para cada expediente.',
    groups: [{ height: 296, label: 'Preingesta', width: 660, x: 10, y: 96 }, { height: 324, label: 'Modelado', width: 660, x: 10, y: 408 }],
    height: 846,
    labels: [{ text: 'si falla, reintenta', x: 470, y: 308 }],
    legend: [
        { label: 'personas', stroke: 'bold' },
        { label: 'la IA propone', stroke: 'dashed' },
        { label: 'código, corre solo', stroke: 'solid' },
        { label: 'archivos y datos', stroke: 'dotted' },
        { label: 'resultado', stroke: 'filled' }
    ],
    nodes: [
        { height: 56, lines: ['Word de la inmobiliaria'], stroke: 'dotted', title: 'Contrato fuente', width: 220, x: 230, y: 16 },
        { height: 56, lines: ['texto con su ubicación'], stroke: 'solid', title: 'Lectura del Word', width: 220, x: 230, y: 130 },
        { height: 56, lines: ['custodiado, con hash'], stroke: 'dotted', title: 'Original', width: 180, x: 470, y: 130 },
        { height: 74, lines: ['preámbulo, cláusulas', 'y cierre'], stroke: 'dashed', title: 'Segmentación', width: 220, x: 230, y: 216 },
        {
            height: 74,
            lines: ['cada cita contra', 'el texto original'],
            stroke: 'solid',
            title: 'Verificación',
            width: 180,
            x: 470,
            y: 216
        },
        { height: 56, lines: ['corrige y aprueba'], stroke: 'bold', title: 'Revisión humana', width: 220, x: 230, y: 320 },
        {
            height: 74,
            lines: ['detecta variables y', 'prueba la sustitución'],
            stack: 2,
            stroke: 'dashed',
            title: 'Cláusula por cláusula',
            width: 220,
            x: 230,
            y: 442
        },
        {
            height: 74,
            lines: ['une cada variable con', 'un dato del expediente'],
            stroke: 'dashed',
            title: 'Asistente de oferta',
            width: 220,
            x: 230,
            y: 552
        },
        {
            height: 74,
            lines: ['lo que el expediente', 'puede ofrecer'],
            stroke: 'dotted',
            title: 'Catálogo de datos',
            width: 170,
            x: 40,
            y: 552
        },
        { height: 74, lines: ['confirma cada vínculo'], stroke: 'bold', title: 'Operador', width: 180, x: 470, y: 552 },
        { height: 56, lines: ['determinista, sin IA'], stroke: 'solid', title: 'Compilación', width: 220, x: 230, y: 660 },
        {
            height: 74,
            lines: ['cláusulas con variables', 'listo para cada expediente'],
            stroke: 'filled',
            title: 'Modelo de contrato',
            width: 220,
            x: 230,
            y: 756
        }
    ],
    title: 'La ingesta de un contrato: del Word al modelo parametrizable',
    width: 680
};
