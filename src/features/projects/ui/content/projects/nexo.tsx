import type { ProjectEntry } from '@features/projects/ui/content/ProjectEntry';
import type { ReactElement } from 'react';

export const NEXO: ProjectEntry = {
    Body: (): ReactElement => (
        <>
            <p>
                Nexo fue mi primera prueba de concepto de IA aplicada: una herramienta para que docentes de primaria generen actividades
                ancladas a los Núcleos de Aprendizaje Prioritarios (NAP) y las adapten a su aula.
            </p>
            <h2>Qué hacía</h2>
            <ul>
                <li>
                    <strong>Generar una actividad</strong>{' '}
                    a partir de un NAP y de dimensiones pedagógicas: la profundidad según la taxonomía de Bloom, el canal de inteligencias
                    múltiples, la configuración social del aula y un patrón de transformación opcional.
                </li>
                <li>
                    <strong>Adaptar una actividad</strong>{' '}
                    existente: cada adaptación crea una actividad nueva vinculada a la original, que nunca se modifica.
                </li>
                <li>
                    <strong>Recibir la valoración del docente</strong>, antes y después de usarla en clase, con marcas de alucinación,
                    desvío temático y dimensión mal aplicada.
                </li>
            </ul>
            <h2>Cómo funcionaba</h2>
            <p>
                Un sistema de servicios Spring Boot con arquitectura hexagonal. El motor de generación recuperaba el contenido curricular
                del NAP desde un servicio de conocimiento y lo pasaba por una cadena de prompts con Claude, mediante LangChain4j: un
                planificador elegía la estrategia y el contenido a usar, y un generador escribía la consigna para el alumno y la nota al
                docente.
            </p>
            <p>
                Cada actividad guardaba el pedido y la respuesta del motor, para poder auditar después qué se generó y con qué parámetros.
            </p>
            <h2>Lo que vino después</h2>
            <p>
                La prueba de concepto sirvió de base funcional para reconstruir Nexo desde cero como un MVP: servicios con límites
                estrictos, ingesta de material en PDF con revisión humana y un motor con herramientas, guardrails y evaluación determinista.
            </p>
        </>
    ),
    kind: 'research',
    slug: 'nexo-poc',
    summary:
        'Mi primera prueba de concepto de IA aplicada: actividades para docentes de primaria, ancladas al currículum y generadas con una cadena de prompts.',
    title: 'Nexo',
    vertical: 'EdTech'
};
