import type { DiagramDefinition } from '@shared/diagram/DiagramDefinition';
import type { DiagramLabel } from '@shared/diagram/DiagramDefinition';
import type { DiagramPath } from '@shared/diagram/DiagramDefinition';

interface Message {
    readonly from: 'claude' | 'persona';
    readonly optional?: boolean;
    readonly text: string;
}

interface UseCase {
    readonly messages: readonly Message[];
    readonly title: string;
}

const PERSONA_X: number = 65;

const CLAUDE_X: number = 585;

const FIRST_HEADING_Y: number = 96;

const HEADING_TO_MESSAGE: number = 30;

const MESSAGE_STEP: number = 34;

const LABEL_TO_ARROW: number = 8;

const ARROW_TO_RULE: number = 18;

const RULE_TO_HEADING: number = 26;

const HEIGHT: number = 894;

const USE_CASES: readonly UseCase[] = [{
    messages: [
        { from: 'persona', text: 'Un relato o un CV, en texto' },
        { from: 'claude', text: 'Preguntas sobre lo que falta saber' },
        { from: 'persona', text: 'Sus respuestas' },
        { from: 'claude', text: 'Propuesta de cambios, para revisar' },
        { from: 'persona', text: 'Correcciones y aprobación' },
        { from: 'claude', optional: true, text: 'Vista del historial completo, si la pide' }
    ],
    title: 'Cargar mi historial'
}, {
    messages: [{ from: 'persona', text: 'Qué quiere que se note de ella' }, {
        from: 'claude',
        text: 'Frases con su origen, y preguntas por lo que no halla'
    }, { from: 'persona', text: 'Correcciones y confirmación' }],
    title: 'Escribir mi presentación'
}, {
    messages: [{ from: 'persona', text: 'El texto del aviso' }, { from: 'claude', text: 'Requisitos que encontró, cada uno con su cita' }, {
        from: 'persona',
        text: 'Correcciones y confirmación'
    }],
    title: 'Cargar una oferta'
}, {
    messages: [{ from: 'persona', text: 'Qué oferta evaluar' }, { from: 'claude', text: 'Reporte: qué coincide, qué falta y por qué' }],
    title: 'Evaluar la afinidad'
}, {
    messages: [{ from: 'persona', text: 'Para qué oferta' }, { from: 'claude', text: 'CV en PDF, con lo que conviene revisar' }, {
        from: 'persona',
        text: 'Cambios o aprobación'
    }],
    title: 'Generar el CV'
}];

interface Sequence {
    readonly arrows: readonly DiagramPath[];
    readonly labels: readonly DiagramLabel[];
    readonly rules: readonly DiagramPath[];
}

function layOutUseCases(): Sequence {
    const arrows: DiagramPath[] = [];
    const labels: DiagramLabel[] = [];
    const rules: DiagramPath[] = [];
    let heading: number = FIRST_HEADING_Y;

    for (const useCase of USE_CASES) {
        labels.push({ anchor: 'middle', kind: 'heading', text: useCase.title, x: (PERSONA_X + CLAUDE_X) / 2, y: heading });

        let label: number = heading + HEADING_TO_MESSAGE;

        for (const message of useCase.messages) {
            const fromPersona: boolean = message.from === 'persona';
            const arrow: number = label + LABEL_TO_ARROW;

            labels.push({
                anchor: fromPersona ? 'start' : 'end',
                kind: 'text',
                text: message.text,
                x: fromPersona ? PERSONA_X + 15 : CLAUDE_X - 15,
                y: label
            });
            arrows.push({
                dashed: message.optional === true,
                points: fromPersona ? [[PERSONA_X, arrow], [CLAUDE_X, arrow]] : [[CLAUDE_X, arrow], [PERSONA_X, arrow]]
            });
            label += MESSAGE_STEP;
        }

        const rule: number = label - MESSAGE_STEP + LABEL_TO_ARROW + ARROW_TO_RULE;

        rules.push({ points: [[PERSONA_X + 15, rule], [CLAUDE_X - 15, rule]] });
        heading = rule + RULE_TO_HEADING;
    }

    return { arrows, labels, rules: rules.slice(0, -1) };
}

const SEQUENCE: Sequence = layOutUseCases();

export const GET_A_JOB_INTERACTION_DIAGRAM: DiagramDefinition = {
    arrows: SEQUENCE.arrows,
    caption:
        'Cinco casos de uso vistos desde la persona: hacia la derecha, lo que entrega; hacia la izquierda, lo que recibe. La flecha punteada es opcional.',
    description:
        'Cinco casos de uso: cargar el historial, escribir la presentación, cargar una oferta, evaluar la afinidad y generar el CV. En cada uno, las flechas hacia la derecha son lo que la persona entrega y las flechas hacia la izquierda lo que recibe de Claude Code.',
    height: HEIGHT,
    labels: SEQUENCE.labels,
    lines: [{ dashed: true, points: [[PERSONA_X, 54], [PERSONA_X, HEIGHT - 10]] }, {
        dashed: true,
        points: [[CLAUDE_X, 62], [CLAUDE_X, HEIGHT - 10]]
    }, ...SEQUENCE.rules],
    nodes: [{ height: 44, stroke: 'bold', title: 'Persona', width: 110, x: PERSONA_X - 55, y: 10 }, {
        height: 52,
        lines: ['con Get a Job'],
        stroke: 'dashed',
        title: 'Claude Code',
        width: 170,
        x: CLAUDE_X - 85,
        y: 10
    }],
    title: 'Interacción entre la persona y Claude Code',
    width: 680
};
