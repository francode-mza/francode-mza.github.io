import type { DiagramDefinition } from '@shared/diagram/DiagramDefinition';

export const VISTO_BUENO_CONTRACT_INSTANCE_DIAGRAM: DiagramDefinition = {
    arrows: [
        { points: [[530, 72], [530, 138], [450, 138]] },
        { points: [[340, 166], [340, 200]] },
        { points: [[150, 72], [150, 237], [230, 237]] },
        { points: [[470, 228], [450, 228]] },
        { points: [[340, 274], [340, 298]] },
        { points: [[340, 372], [340, 396]] },
        { dashed: true, points: [[450, 424], [560, 424], [560, 256]] },
        { points: [[340, 452], [340, 518]] },
        { points: [[340, 574], [340, 598]] },
        { points: [[340, 654], [340, 678]] }
    ],
    caption:
        'El expediente y el modelo se unen en el contrato: el código enlaza lo que ya sabe, la IA propone lo que falta y lo que el operador confirma queda como regla del modelo.',
    description:
        'Con el expediente congelado, el operador elige uno de los modelos de contrato de la inmobiliaria. El enlace de datos, en código, clasifica cada variable del modelo: sale del expediente, es fija o falta, y aplica los vínculos que el modelo ya aprendió en casos anteriores. Para lo que falta, la IA propone un valor con evidencia del expediente y el operador lo confirma o lo corrige; lo confirmado queda como regla del modelo, y el expediente siguiente lo resuelve sin IA. La viabilidad revisa que no falte nada y el render documental arma el texto sin IA: el contrato del expediente, listo para revisar.',
    groups: [{ height: 372, label: 'Paso «Modelo»', width: 660, x: 10, y: 96 }, {
        height: 266,
        label: 'Pasos «Viabilidad» y «Contrato»',
        width: 660,
        x: 10,
        y: 484
    }],
    height: 766,
    labels: [{ text: 'queda como', x: 572, y: 322 }, { text: 'regla del', x: 572, y: 338 }, { text: 'modelo', x: 572, y: 354 }],
    legend: [
        { label: 'personas', stroke: 'bold' },
        { label: 'la IA propone', stroke: 'dashed' },
        { label: 'código, corre solo', stroke: 'solid' },
        { label: 'archivos y datos', stroke: 'dotted' },
        { label: 'resultado', stroke: 'filled' }
    ],
    nodes: [
        { height: 56, lines: ['congelados, con su origen'], stroke: 'dotted', title: 'Datos del expediente', width: 240, x: 30, y: 16 },
        { height: 56, lines: ['de la inmobiliaria'], stroke: 'dotted', title: 'Modelos de contrato', width: 240, x: 410, y: 16 },
        { height: 56, lines: ['elige el modelo del caso'], stroke: 'bold', title: 'Operador', width: 220, x: 230, y: 110 },
        {
            height: 74,
            lines: ['clasifica cada variable', 'del caso, fija o falta'],
            stroke: 'solid',
            title: 'Enlace de datos',
            width: 220,
            x: 230,
            y: 200
        },
        { height: 56, lines: ['lo confirmado antes'], stroke: 'dotted', title: 'Vínculos del modelo', width: 180, x: 470, y: 200 },
        {
            height: 74,
            lines: ['completa lo que falta', 'con evidencia del caso'],
            stroke: 'dashed',
            title: 'Propuesta de la IA',
            width: 220,
            x: 230,
            y: 298
        },
        { height: 56, lines: ['confirma o corrige'], stroke: 'bold', title: 'Operador', width: 220, x: 230, y: 396 },
        { height: 56, lines: ['revisa que no falte nada'], stroke: 'solid', title: 'Viabilidad', width: 220, x: 230, y: 518 },
        { height: 56, lines: ['arma el texto, sin IA'], stroke: 'solid', title: 'Render documental', width: 220, x: 230, y: 598 },
        { height: 56, lines: ['listo para revisar'], stroke: 'filled', title: 'Contrato del expediente', width: 220, x: 230, y: 678 }
    ],
    title: 'La instancia del contrato: expediente y modelo se unen',
    width: 680
};
