import type { DiagramDefinition } from '@shared/diagram/DiagramDefinition';

export const GET_A_JOB_MEMORY_DIAGRAM: DiagramDefinition = {
    arrows: [{ points: [[175, 270], [175, 310]] }, { points: [[505, 270], [505, 310]] }, { points: [[120, 500], [120, 540]] }, {
        points: [[220, 566], [250, 566]]
    }, { points: [[480, 566], [430, 566]] }],
    caption:
        'Aportes y requisitos se describen con las mismas dimensiones, y eso hace posible el reporte de afinidad. La presentación queda fuera de la memoria.',
    description:
        'El historial laboral tiene varias experiencias o proyectos y cada una varios aportes. Las ofertas laborales tienen varios requisitos. Aportes y requisitos se describen con las mismas dimensiones, lo que permite el reporte de afinidad. El CV sale del reporte y de la presentación, que la persona escribe aparte y que la afinidad no lee.',
    groups: [{ height: 250, label: 'Historial laboral', width: 310, x: 20, y: 20 }, {
        height: 250,
        label: 'Ofertas laborales',
        width: 310,
        x: 350,
        y: 20
    }],
    height: 650,
    labels: [
        { text: 'Uno por persona', x: 36, y: 60 },
        { text: 'Los avisos que cargaste', x: 366, y: 60 },
        { text: 'se guarda en', x: 187, y: 295 },
        { text: 'se traducen a', x: 517, y: 295 },
        { anchor: 'middle', text: 'Fuera de la memoria:', x: 570, y: 616 },
        { anchor: 'middle', text: 'no se evalúa', x: 570, y: 632 }
    ],
    nodes: [
        {
            align: 'start',
            height: 170,
            lines: ['Varias: empresa, fechas, rol'],
            place: 'top',
            stack: 2,
            stroke: 'dotted',
            title: 'Experiencia o proyecto',
            width: 250,
            x: 40,
            y: 76
        },
        { height: 60, lines: ['Varios: algo que hiciste'], stack: 2, stroke: 'solid', title: 'Aporte', width: 210, x: 55, y: 136 },
        {
            align: 'start',
            height: 170,
            lines: ['Varias: un aviso cada una'],
            place: 'top',
            stack: 2,
            stroke: 'dotted',
            title: 'Oferta',
            width: 250,
            x: 370,
            y: 76
        },
        { height: 60, lines: ['Varios: algo que piden'], stack: 2, stroke: 'solid', title: 'Requisito', width: 210, x: 385, y: 136 },
        {
            height: 190,
            lines: [
                'Las 12 que usan los dos lados',
                'Tecnología · Práctica · Tarea · Ciclo de vida · Dominio',
                'Responsabilidad · Rol · Contexto técnico · Interacción',
                'Idioma · Formación · Condiciones',
                '',
                'Las 4 que solo tiene el historial',
                'Problema · Decisiones · Entregable · Resultado'
            ],
            stroke: 'solid',
            title: 'Dimensiones: el lenguaje común',
            width: 640,
            x: 20,
            y: 310
        },
        { height: 52, lines: ['Compara por dimensión'], stroke: 'solid', title: 'Reporte de afinidad', width: 200, x: 20, y: 540 },
        { height: 52, lines: ['A medida de esa oferta'], stroke: 'solid', title: 'CV', width: 180, x: 250, y: 540 },
        { height: 52, lines: ['Lo que querés destacar'], stroke: 'bold', title: 'Presentación', width: 180, x: 480, y: 540 }
    ],
    title: 'La memoria, las dimensiones y la presentación',
    width: 680
};
