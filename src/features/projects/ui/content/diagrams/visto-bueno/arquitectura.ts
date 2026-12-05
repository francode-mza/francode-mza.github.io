import type { DiagramDefinition } from '@shared/diagram/DiagramDefinition';

export const VISTO_BUENO_ARCHITECTURE_DIAGRAM: DiagramDefinition = {
    arrows: [
        { points: [[124, 96], [124, 160]] },
        { points: [[340, 96], [340, 160]] },
        { points: [[556, 96], [556, 160]] },
        { points: [[96, 254], [96, 274]] },
        { points: [[258, 254], [258, 274]] },
        { points: [[420, 254], [420, 274]] },
        { points: [[582, 254], [582, 274]] },
        { points: [[94, 450], [94, 516]] },
        { points: [[254, 450], [254, 516]] },
        { points: [[348, 540], [378, 540]] },
        { points: [[348, 598], [378, 598]] },
        { points: [[348, 656], [378, 656]] },
        { points: [[348, 714], [378, 714]] },
        { points: [[348, 772], [378, 772]] }
    ],
    caption:
        'Un monolito modular: cada frontend entra por su propia puerta, el BFF compone las pantallas del backoffice y cada contexto guarda sus datos en su esquema y su bucket.',
    description:
        'Tres frontends: el backoffice del operador, la carpeta del inquilino y el sitio público de avisos. El backoffice habla sólo con el BFF; la carpeta y el sitio público tienen su propia API dentro del monolito. El BFF llega a los contextos de negocio por puertos gateway: oferta (personas, propiedades, avisos y visitas), expediente (proceso, participantes y documentos), contrato (ingesta, motor agéntico y emisión) y verificación (identidad, crédito e informe del caso). Un módulo de ensamblado arma la aplicación, traduce entre contextos y migra la base. Los datos viven en PostgreSQL, con un esquema por contexto y sin claves foráneas entre ellos, y en un object storage con un bucket por contexto. Las integraciones externas pasan por puertos con adaptadores: modelos de lenguaje de visión y texto, verificación externa de identidad y crédito, email transaccional, acceso y direcciones, y anti-bots y monitoreo.',
    groups: [{ height: 98, label: 'Frontends', width: 660, x: 10, y: 10 }, { height: 338, label: 'Monolito', width: 660, x: 10, y: 128 }, {
        height: 154,
        label: 'Datos',
        width: 326,
        x: 10,
        y: 482
    }, { height: 330, label: 'Integraciones', width: 308, x: 362, y: 482 }],
    height: 828,
    labels: [{ text: '/api/backoffice', x: 130, y: 120 }, { text: '/api/postulant', x: 346, y: 120 }, {
        text: '/api/public',
        x: 562,
        y: 120
    }],
    legend: [{ label: 'código, corre solo', stroke: 'solid' }, { label: 'modelos de IA', stroke: 'dashed' }, {
        label: 'datos',
        stroke: 'dotted'
    }],
    lines: [{ points: [[124, 234], [124, 254]] }, { points: [[96, 254], [582, 254]] }, { points: [[348, 450], [348, 772]] }],
    nodes: [
        { height: 56, lines: ['React · operador'], stroke: 'solid', title: 'Backoffice', width: 200, x: 24, y: 40 },
        { height: 56, lines: ['carpeta del postulante'], stroke: 'solid', title: 'Inquilinos', width: 200, x: 240, y: 40 },
        { height: 56, lines: ['avisos por inmobiliaria'], stroke: 'solid', title: 'Sitio público', width: 200, x: 456, y: 40 },
        { height: 74, lines: ['contratos de pantalla', 'sin persistencia'], stroke: 'solid', title: 'BFF', width: 200, x: 24, y: 160 },
        { height: 74, lines: ['cuenta propia', 'sin tenant'], stroke: 'solid', title: 'Carpeta del inquilino', width: 200, x: 240, y: 160 },
        {
            height: 74,
            lines: ['copia al publicar', 'lectura anónima'],
            stroke: 'solid',
            title: 'Avisos públicos',
            width: 200,
            x: 456,
            y: 160
        },
        {
            height: 92,
            lines: ['personas', 'propiedades', 'avisos y visitas'],
            stack: 2,
            stroke: 'solid',
            title: 'Oferta',
            width: 144,
            x: 24,
            y: 274
        },
        {
            height: 92,
            lines: ['proceso', 'participantes', 'documentos'],
            stack: 2,
            stroke: 'solid',
            title: 'Expediente',
            width: 144,
            x: 186,
            y: 274
        },
        {
            height: 92,
            lines: ['ingesta', 'motor agéntico', 'emisión'],
            stack: 2,
            stroke: 'solid',
            title: 'Contrato',
            width: 144,
            x: 348,
            y: 274
        },
        {
            height: 92,
            lines: ['identidad', 'crédito', 'informe del caso'],
            stack: 2,
            stroke: 'solid',
            title: 'Verificación',
            width: 144,
            x: 510,
            y: 274
        },
        {
            height: 56,
            lines: ['arma los módulos, traduce entre contextos y migra la base'],
            stroke: 'solid',
            title: 'Ensamblado y ACL',
            width: 636,
            x: 24,
            y: 394
        },
        {
            height: 92,
            lines: ['un esquema por', 'contexto', 'sin FK cruzadas'],
            stack: 2,
            stroke: 'dotted',
            title: 'PostgreSQL',
            width: 140,
            x: 24,
            y: 516
        },
        {
            height: 92,
            lines: ['un bucket por', 'contexto', 'originales, PDFs'],
            stack: 2,
            stroke: 'dotted',
            title: 'Object storage',
            width: 140,
            x: 184,
            y: 516
        },
        {
            height: 48,
            lines: ['visión y texto, varios proveedores'],
            stroke: 'dashed',
            title: 'Modelos de lenguaje',
            width: 278,
            x: 378,
            y: 516
        },
        {
            height: 48,
            lines: ['identidad y crédito, con reuso'],
            stroke: 'solid',
            title: 'Verificación externa',
            width: 278,
            x: 378,
            y: 574
        },
        { height: 48, lines: ['confirmaciones y enlaces'], stroke: 'solid', title: 'Email transaccional', width: 278, x: 378, y: 632 },
        { height: 48, lines: ['login social, autocompletado'], stroke: 'solid', title: 'Acceso y direcciones', width: 278, x: 378, y: 690 },
        { height: 48, lines: ['captcha y monitoreo'], stroke: 'solid', title: 'Anti-bots y errores', width: 278, x: 378, y: 748 }
    ],
    title: 'Arquitectura de Visto Bueno: frontends, monolito modular, datos e integraciones',
    width: 680
};
