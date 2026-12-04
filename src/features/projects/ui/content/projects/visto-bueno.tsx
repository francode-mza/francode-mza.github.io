import type { ProjectEntry } from '@features/projects/ui/content/ProjectEntry';
import type { ReactElement } from 'react';

export const VISTO_BUENO: ProjectEntry = {
    Body: (): ReactElement => (
        <>
            <p>
                Visto Bueno es un producto PropTech en beta cerrada para gestionar el proceso de alquiler, desde la publicación y la carpeta
                del postulante hasta el contrato. Lo dirijo desde julio de 2026 como CEO y responsable de producto e IA, con responsabilidad
                de punta a punta en el desarrollo full stack.
            </p>
            <h2>Producto</h2>
            <ul>
                <li>
                    Reorienté la prioridad hacia la preparación del expediente: las conversaciones con inmobiliarias e inquilinos revelaron
                    más valor en reunir y evaluar documentación que en generar el contrato.
                </li>
                <li>
                    Prioricé la carpeta del inquilino con niveles de permisos ante inquietudes sobre privacidad, y orienté la propuesta de
                    valor a conectar inmobiliarias con interesados que ya prepararon su documentación.
                </li>
                <li>
                    Contrasté la propuesta con 10 inmobiliarias y agentes inmobiliarios y con inquilinos, e hice 3 demos guiadas con
                    recepción favorable.
                </li>
                <li>
                    Definí propuestas de valor, contenidos y llamadas a la acción para las landings de inmobiliarias, propietarios, portales
                    e inquilinos.
                </li>
                <li>
                    Diseñé e implementé la UX de todos los flujos de negocio, del backoffice a recorridos simplificados como una calculadora
                    pública de alquiler que no pide crear una cuenta.
                </li>
            </ul>
            <h2>IA en producción</h2>
            <ul>
                <li>
                    Integraciones directas con las APIs de OpenAI, Anthropic y DeepSeek, con adaptadores HTTP y orquestación propia, sin
                    frameworks de agentes.
                </li>
                <li>
                    Agentes con loops de razonamiento y tool calling para analizar documentos y consultar personas, propiedades y
                    expedientes.
                </li>
                <li>
                    Pipelines multimodales de extracción documental: clasificación de DNI, recibos y facturas, con salidas JSON
                    estructuradas que distinguen datos observados, inferidos e insuficientes.
                </li>
                <li>Context engineering y grounding para generar cláusulas contractuales en paralelo a partir de hechos autorizados.</li>
                <li>
                    Conciliación semántica entre fuentes para detectar contradicciones de identidad y domicilio sin sobrescribir los datos
                    originales.
                </li>
                <li>
                    Guardrails deterministas: herramientas permitidas, validación de esquemas y reglas de negocio, presupuestos de turnos y
                    tokens, y derivación a revisión humana.
                </li>
                <li>
                    Evaluación y confiabilidad: corpus de prueba, una campaña OCR de 32 casos, reintentos por tipo de fallo y métricas de
                    tokens, latencia y costo. Modelos locales con Ollama.
                </li>
            </ul>
            <h2>Cómo se construye</h2>
            <p>
                Un monolito modular con puertos y adaptadores en Java, Spring Boot y PostgreSQL, con React, TypeScript y Next.js en el
                frontend, Docker y GitHub Actions, en un monorepo. Lo desarrollo con flujos propios asistidos por agentes: un pipeline
                orquestado con loop engineering que ejecuta un proceso de spec-driven development de punta a punta.
            </p>
        </>
    ),
    kind: 'product',
    slug: 'visto-bueno',
    summary:
        'Producto PropTech en beta cerrada para gestionar el alquiler, de la carpeta del postulante al contrato, con agentes y extracción documental.',
    title: 'Visto Bueno',
    vertical: 'PropTech'
};
