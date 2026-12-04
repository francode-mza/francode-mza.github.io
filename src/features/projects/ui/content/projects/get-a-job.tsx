import { GET_A_JOB_ARCHITECTURE_DIAGRAM } from '@features/projects/ui/content/diagrams/get-a-job/arquitectura';
import { GET_A_JOB_QUALIFICATION_DIAGRAM } from '@features/projects/ui/content/diagrams/get-a-job/calificacion';
import { GET_A_JOB_INTERACTION_DIAGRAM } from '@features/projects/ui/content/diagrams/get-a-job/interaccion';
import { GET_A_JOB_MEMORY_DIAGRAM } from '@features/projects/ui/content/diagrams/get-a-job/memoria';
import { GET_A_JOB_CALL_PATH_DIAGRAM } from '@features/projects/ui/content/diagrams/get-a-job/recorrido-de-una-llamada';
import type { ProjectEntry } from '@features/projects/ui/content/ProjectEntry';
import { Diagram } from '@shared/ui/Diagram';
import type { ReactElement } from 'react';

export const GET_A_JOB: ProjectEntry = {
    Body: (): ReactElement => (
        <>
            <p>
                Get a Job es un plugin de Claude Code que diseñé y construí para ayudar a quien se postula a comunicar por qué su
                experiencia es relevante para una vacante, incluso cuando el aviso y su trayectoria usan palabras o tecnologías distintas.
            </p>
            <Diagram definition={GET_A_JOB_INTERACTION_DIAGRAM} />
            <p>
                Un aviso se vuelve una oferta con cada requisito citado literalmente del texto. La trayectoria se vuelve una memoria laboral
                que solo cambia cuando la persona acepta una propuesta. Cada oferta se califica contra esa memoria en un informe de
                afinidad, y de ese informe sale un CV para la oferta, en Word, HTML y PDF, que la persona lee y aprueba.
            </p>
            <Diagram definition={GET_A_JOB_MEMORY_DIAGRAM} />
            <Diagram definition={GET_A_JOB_QUALIFICATION_DIAGRAM} />
            <h2>La IA propone, el núcleo dispone, la persona decide</h2>
            <ul>
                <li>
                    <strong>Núcleo</strong>: un servidor MCP local en Python, sin dependencias. Guarda los originales tal como llegaron,
                    verifica cada cita y cada pasaje contra el texto, controla las revisiones y es lo único que escribe. Funciona sin
                    modelo.
                </li>
                <li>
                    <strong>Modelo</strong>: extrae requisitos, ubica relatos, redacta aportes y califica. Toda salida es una propuesta que
                    el núcleo verifica.
                </li>
                <li>
                    <strong>Skills</strong>: el procedimiento de cada caso de uso, con qué leer, qué mostrar y cuándo parar a esperar a la
                    persona.
                </li>
                <li>
                    <strong>Subagentes</strong>{' '}
                    con tres o cuatro herramientas del núcleo: no pueden leer ni escribir archivos, y los que extraen avisos y califican
                    ofertas no ven la memoria laboral.
                </li>
            </ul>
            <Diagram definition={GET_A_JOB_ARCHITECTURE_DIAGRAM} />
            <p>
                Nada se confirma sin la aceptación de la persona: cada herramienta que escribe por su decisión pide aprobación con un
                resumen de lo que se va a escribir. Un control de escrituras falla cerrado: si no puede correr, bloquea la escritura en
                lugar de dejarla pasar.
            </p>
            <Diagram definition={GET_A_JOB_CALL_PATH_DIAGRAM} />
            <h2>Privacidad</h2>
            <p>
                Todo queda en una carpeta de la computadora de la persona, en archivos legibles. El plugin no envía nada a ningún lado, y en
                la afinidad y en el CV el modelo ve solo los aportes que la persona marcó como públicos.
            </p>
            <h2>Cómo se construyó</h2>
            <p>
                Primero como una prueba de concepto manual, con su contrato, sus prompts y su validador; la versión 0.1.0 del plugin
                reproduce lo que esa prueba hizo con los mismos prompts, el mismo contrato y el mismo validador. Tiene su suite de pruebas
                con unittest, y una sesión entera de Claude Code se puede probar con un modelo simulado.
            </p>
        </>
    ),
    kind: 'research',
    slug: 'get-a-job',
    summary:
        'Plugin de Claude Code que convierte avisos de empleo y una memoria laboral en un CV por oferta: la IA propone, el núcleo verifica, la persona decide.',
    title: 'Get a Job',
    vertical: 'HRTech'
};
