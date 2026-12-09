import { VISTO_BUENO_DEVFLOW_DIAGRAM } from '@features/projects/ui/content/diagrams/visto-bueno/desarrollo-con-ia';
import { VISTO_BUENO_DOCUMENT_REVIEW_DIAGRAM } from '@features/projects/ui/content/diagrams/visto-bueno/revision-documental';
import type { ProjectSectionEntry } from '@features/projects/ui/content/ProjectEntry';
import { Diagram } from '@shared/ui/Diagram';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const IA_EN_PRODUCCION: ProjectSectionEntry = {
    Body: (): ReactElement => (
        <>
            <ul aria-label='Secciones de esta página'>
                <li>
                    <Link to='#ia-en-los-flujos-de-alquiler'>IA en los flujos de alquiler</Link>
                </li>
                <li>
                    <Link to='#como-construi-visto-bueno-con-ia'>Cómo construí Visto Bueno con IA</Link>
                </li>
            </ul>
            <h2 id='ia-en-los-flujos-de-alquiler'>IA en los flujos de alquiler</h2>
            <ul>
                <li>
                    <strong>Human in the loop.</strong>{' '}
                    El operador puede corregir y confirmar una lectura documental o aprobar qué dato del expediente completa una variable
                    del contrato.
                </li>
                <li id='donde-interviene'>
                    <strong>Salidas estructuradas.</strong>{' '}
                    Los modelos devuelven datos con un esquema que el código puede validar. Cada campo distingue lo leído de lo ambiguo,
                    ilegible o ausente.
                </li>
                <li id='controles-y-revision-humana'>
                    <strong>Guardrails.</strong>{' '}
                    Cada flujo limita las herramientas, los turnos, los tokens y el tiempo de ejecución. El código valida las referencias y
                    las acciones que propone el agente.
                </li>
                <li>
                    <strong>Agentes con herramientas de solo lectura.</strong> En la{' '}
                    <Link to='/proyectos/visto-bueno/expediente/'>recepción documental</Link>, el agente puede consultar personas y
                    participantes del expediente para fundamentar una propuesta de asignación.
                </li>
            </ul>
            <Diagram definition={VISTO_BUENO_DOCUMENT_REVIEW_DIAGRAM} />
            <ul>
                <li>
                    <strong>Minimización del contexto.</strong>{' '}
                    En la primera lectura, el modelo recibe el documento sin los datos del titular esperado. Si hace falta comparar nombres,
                    se envía texto sin reenviar la imagen ni los números de documento.
                </li>
                <li>
                    <strong>Generación acotada por reglas de negocio.</strong> Al{' '}
                    <Link to='/proyectos/visto-bueno/contratos/#generar-el-contrato-de-un-alquiler'>preparar un contrato</Link>, cada
                    cláusula recibe los hechos autorizados para redactarla. El código ensambla el borrador y emite la revisión que eligió el
                    operador.
                </li>
                <li>
                    <strong>Trazabilidad de la evidencia.</strong>{' '}
                    Cada lectura queda vinculada al original. En la conciliación experimental, los hallazgos citan la evidencia que respalda
                    cada discrepancia.
                </li>
                <li>
                    <strong>Observabilidad y manejo de fallos.</strong>{' '}
                    El sistema registra tiempos y consumo de tokens. Clasifica los fallos para decidir si corresponde reintentar y permite
                    completar la lectura a mano.
                </li>
            </ul>
            <h2 id='como-construi-visto-bueno-con-ia'>Cómo construí Visto Bueno con IA</h2>
            <ul>
                <li>
                    <strong>Relevamiento y diseño asistidos.</strong>{' '}
                    Uso agentes para reconstruir cómo funciona un flujo a partir del código, detectar huecos y comparar alternativas antes
                    de decidir.
                </li>
                <li>
                    <strong>Ingeniería de contexto.</strong>{' '}
                    Las reglas de cada módulo, las decisiones y los prompts reutilizables viven en el repositorio. Cada sesión puede retomar
                    el trabajo desde esas fuentes.
                </li>
                <li>
                    <strong>Desarrollo guiado por especificaciones.</strong> Con{' '}
                    <Link to='/proyectos/devflow/'>DevFlow</Link>, cada cambio parte de criterios de aceptación y termina con pruebas
                    registradas y un commit por ítem aceptado.
                </li>
                <li>
                    <strong>Revisión independiente por agentes.</strong>{' '}
                    Agentes de solo lectura revisan la especificación y el código que produjeron otros agentes. Comprueban los criterios de
                    aceptación y registran la evidencia.
                </li>
            </ul>
            <Diagram definition={VISTO_BUENO_DEVFLOW_DIAGRAM} />
            <ul>
                <li>
                    <strong>QA exploratorio con agentes.</strong>{' '}
                    Con QAFlow, un agente recorre el backoffice como un operador, registra fallas y fricciones y convierte los recorridos
                    explorados en pruebas de Playwright.
                </li>
                <li id='evaluacion-y-operacion'>
                    <strong>Evaluaciones reproducibles de modelos.</strong>{' '}
                    Uso corpus con resultados esperados para comparar modelos e instrucciones. En lectura documental mido calidad, latencia,
                    tokens y costo. En contratos verifico si la redacción conserva los hechos, las condiciones y las excepciones.
                </li>
            </ul>
        </>
    ),
    slug: 'ia-en-produccion',
    summary: 'Cómo usa Visto Bueno la IA en documentos y contratos, y cómo usé agentes para diseñar, implementar y probar el producto.',
    title: 'IA en el producto'
};
