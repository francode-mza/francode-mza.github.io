import type { DiagramDefinition } from '@shared/diagram/DiagramDefinition';

export const GET_A_JOB_CALL_PATH_DIAGRAM: DiagramDefinition = {
    arrows: [
        { points: [[340, 68], [340, 100]] },
        { points: [[340, 200], [340, 306]] },
        { points: [[550, 200], [550, 306]] },
        { points: [[195, 446], [225, 446]] },
        { points: [[195, 504], [225, 504]] },
        { points: [[380, 528], [380, 620]] },
        { points: [[425, 646], [445, 646]] }
    ],
    caption:
        'El recorrido de una llamada: los hooks controlan cada escritura antes de que llegue al núcleo, y los datos definitivos se escriben solo tras confirmar.',
    description:
        'Cada llamada de Claude Code pasa primero por los hooks, que niegan las escrituras directas a la carpeta de datos, preguntan cuando la herramienta confirma y dejan pasar el resto. El núcleo tiene cuatro capas: entrada, herramientas, servicios comunes y base. Deja propuestas en la carpeta de trabajo y solo tras confirmar escribe los datos definitivos.',
    groups: [{ height: 124, label: 'Hooks, antes de cada llamada', width: 640, x: 20, y: 100 }, {
        height: 274,
        label: 'Núcleo',
        width: 450,
        x: 210,
        y: 270
    }, { height: 106, label: 'Carpeta de datos', width: 450, x: 210, y: 584 }],
    height: 700,
    legend: [{ label: 'el modelo propone', stroke: 'dashed' }, { label: 'código, corre solo', stroke: 'solid' }, {
        label: 'archivos',
        stroke: 'dotted'
    }],
    nodes: [
        { height: 48, stroke: 'dashed', title: 'Claude Code', width: 180, x: 250, y: 20 },
        { height: 60, lines: ['escrituras a la carpeta'], stroke: 'solid', title: 'Niegan', width: 200, x: 30, y: 140 },
        { height: 60, lines: ['si la llamada confirma'], stroke: 'solid', title: 'Preguntan', width: 200, x: 240, y: 140 },
        { height: 60, lines: ['el resto del núcleo'], stroke: 'solid', title: 'Dejan pasar', width: 200, x: 450, y: 140 },
        { height: 48, lines: ['servidor · invocar · registro'], stroke: 'solid', title: 'Entrada', width: 420, x: 225, y: 306 },
        {
            height: 48,
            lines: ['general · diccionario · criterios · m1 a m5'],
            stroke: 'solid',
            title: 'Herramientas',
            width: 420,
            x: 225,
            y: 364
        },
        { height: 48, lines: ['trabajo · prompts · vistas'], stroke: 'solid', title: 'Servicios comunes', width: 420, x: 225, y: 422 },
        { height: 48, lines: ['rutas · archivos · esquemas · validador'], stroke: 'solid', title: 'Base', width: 420, x: 225, y: 480 },
        { height: 100, lines: ['copia del taller'], stroke: 'dotted', title: 'Contrato y prompts', width: 180, x: 15, y: 420 },
        { height: 52, lines: ['propuestas sin confirmar'], stroke: 'dotted', title: '_trabajo', width: 200, x: 225, y: 620 },
        { height: 52, lines: ['solo tras confirmar'], stroke: 'dotted', title: 'Datos definitivos', width: 200, x: 445, y: 620 }
    ],
    title: 'Recorrido de una llamada: hooks, capas del núcleo y carpeta de datos',
    width: 680
};
