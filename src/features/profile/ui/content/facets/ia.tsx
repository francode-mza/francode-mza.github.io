import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const IA: ProfileFacetEntry = {
    Body: (): ReactElement => (
        <>
            <p>Trabajo con IA en dos frentes: dentro del producto, en producción, y en la forma de desarrollar software.</p>
            <h2>IA en el producto</h2>
            <p>
                En <Link to='/proyectos/visto-bueno/'>Visto Bueno</Link> diseñé, implementé y puse en producción:
            </p>
            <ul>
                <li>
                    Integraciones directas con las APIs de LLM, sin frameworks de agentes, con control del contexto y de las herramientas.
                </li>
                <li>Agentes con loops de razonamiento y tool calling sobre herramientas de dominio.</li>
                <li>Pipelines multimodales de extracción documental con salidas estructuradas.</li>
                <li>Guardrails deterministas, evaluación con corpus de prueba y métricas de tokens, latencia y costo.</li>
            </ul>
            <h2>IA en el desarrollo</h2>
            <p>
                Uso agentes en todo el ciclo de desarrollo y diseñé{' '}
                <Link to='/trayectoria/itti-wepa/revision-agentica/'>pipelines propios de revisión agéntica</Link>. Valido lo que producen
                con pruebas e invariantes, y la decisión final sobre los cambios sigue siendo mía.
            </p>
        </>
    ),
    highlights: [
        'En Visto Bueno puse en producción agentes con tool calling sobre herramientas de dominio.',
        'Extraigo datos de documentos con pipelines multimodales y salidas estructuradas.',
        'Mido cada integración con un corpus de prueba y métricas de tokens, latencia y costo.',
        'Desarrollo con agentes en todo el ciclo y diseñé pipelines propios de revisión agéntica.'
    ],
    intro: 'Trabajo con IA en dos frentes: dentro del producto, en producción, y en la forma de desarrollar software.',
    lists: [{
        items: [
            'Integración directa con las APIs de LLM',
            'Control del contexto y de las herramientas',
            'Tool calling',
            'Salidas estructuradas',
            'Guardrails deterministas',
            'Evaluación con corpus de prueba',
            'Métricas de tokens, latencia y costo',
            'Revisión agéntica',
            'Validación con pruebas e invariantes',
            'Decisión final humana'
        ],
        title: 'Prácticas'
    }],
    slug: 'ia',
    summary:
        'Agentes, extracción documental y guardrails en producción, y desarrollo asistido por agentes con revisión y validación propias.',
    title: 'Inteligencia artificial'
};
