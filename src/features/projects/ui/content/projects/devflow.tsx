import type { ProjectEntry } from '@features/projects/ui/content/ProjectEntry';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const DEVFLOW: ProjectEntry = {
    Body: (): ReactElement => (
        <>
            <h2>Mi rol</h2>
            <p>
                DevFlow es el producto de horas de desarrollo e investigación con agentes de IA, buscando cómo escalar la generación de
                código sin caer en el vibe coding. La respuesta fue un método: especificar antes de generar, revisar con un agente distinto
                del que escribió y dejar evidencia de cada paso hasta el commit.
            </p>
            <ul>
                <li>
                    <strong>La idea y el diseño de la solución</strong>: el método, sus etapas y sus reglas.
                </li>
                <li>
                    <strong>La validación de la prueba de concepto</strong>, en un piloto antes de llevarlo a un producto real.
                </li>
                <li>
                    <strong>
                        La implementación definitiva, junto con{' '}
                        <a href='https://pasaperez.github.io/' rel='noopener noreferrer'>Angel Santiago Perez</a>
                    </strong>, y su modelado como plugin de Claude Code.
                </li>
            </ul>
            <h2>Cómo trabaja</h2>
            <p>
                Un plan Markdown se revisa antes de empezar. Cada item recorre spec, revisión independiente de la spec, implementación, una
                suite de verificación declarada y una revisión de código independiente, y termina en exactamente un commit.
            </p>
            <ul>
                <li>
                    <strong>Un revisor independiente por cada autor</strong>: agentes de solo lectura que juzgan trabajo que no produjeron y
                    nunca lo corrigen.
                </li>
                <li>
                    <strong>Rigor proporcional al riesgo</strong>: cada item recibe un track según su alcance real, y un cambio de contrato
                    entre contextos pasa por más etapas que un renombre.
                </li>
                <li>
                    <strong>Decisiones humanas solo donde hay material real</strong>: aprobar el plan, el diseño y la entrega.
                </li>
                <li>
                    <strong>Evidencia, no prosa</strong>: cada etapa deja un registro breve en un journal append-only, así que cualquier
                    sesión nueva puede retomar una corrida leyendo el disco.
                </li>
                <li>
                    <strong>Deuda técnica bloqueante</strong>: un gate aplica la política de deuda del proyecto en cada suite y cada commit.
                </li>
            </ul>
            <h2>En uso</h2>
            <p>
                Con DevFlow se construye <Link to='/proyectos/visto-bueno/'>Visto Bueno</Link>, que ya cerró 87 planes con el método.
            </p>
        </>
    ),
    kind: 'method',
    slug: 'devflow',
    summary:
        'Método de desarrollo guiado por especificación que ideé para escalar la generación de código con agentes de IA sin caer en el vibe coding.',
    title: 'DevFlow',
    vertical: 'DevTools'
};
