import { VISTO_BUENO_ARCHITECTURE_DIAGRAM } from '@features/projects/ui/content/diagrams/visto-bueno/arquitectura';
import { VISTO_BUENO_CASE_FILE_DIAGRAM } from '@features/projects/ui/content/diagrams/visto-bueno/expediente';
import { VISTO_BUENO_CONTRACT_INSTANCE_DIAGRAM } from '@features/projects/ui/content/diagrams/visto-bueno/instancia-del-contrato';
import { VISTO_BUENO_CONTRACT_MODEL_DIAGRAM } from '@features/projects/ui/content/diagrams/visto-bueno/modelo-de-contrato';
import { VISTO_BUENO_CASE_SECTIONS_DIAGRAM } from '@features/projects/ui/content/diagrams/visto-bueno/secciones-del-expediente';
import type { ProjectEntry } from '@features/projects/ui/content/ProjectEntry';
import { Diagram } from '@shared/ui/Diagram';
import type { ReactElement } from 'react';

export const VISTO_BUENO: ProjectEntry = {
    Body: (): ReactElement => (
        <>
            <p>
                Visto Bueno es un producto PropTech en beta cerrada para gestionar el proceso de alquiler, desde la publicación y la carpeta
                del postulante hasta el contrato. Lo dirijo desde julio de 2026 como CEO y responsable de producto e IA, con responsabilidad
                de punta a punta en el desarrollo full stack.
            </p>
            <h2 id='producto'>Producto</h2>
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
            <h2>Del expediente al contrato</h2>
            <p>
                Tres piezas resuelven el recorrido: el expediente reúne y ordena la documentación, la ingesta convierte el contrato de cada
                inmobiliaria en un modelo con variables, y la instancia une los dos en el contrato de cada alquiler.
            </p>
            <Diagram definition={VISTO_BUENO_CASE_FILE_DIAGRAM} />
            <Diagram definition={VISTO_BUENO_CONTRACT_MODEL_DIAGRAM} />
            <Diagram definition={VISTO_BUENO_CONTRACT_INSTANCE_DIAGRAM} />
            <h2 id='ia-en-produccion'>IA en producción</h2>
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
            <h2 id='arquitectura'>Arquitectura</h2>
            <p>
                Visto Bueno es un monolito modular: una sola aplicación Spring Boot con 25 módulos Maven separados físicamente, uno por
                contexto acotado. No hay HTTP interno entre módulos, pero los contratos entre ellos son serializables, así que un módulo
                puede pasar a ser un servicio cuando haga falta; el sitio público de avisos, que sólo depende del núcleo compartido, es el
                primer candidato.
            </p>
            <Diagram definition={VISTO_BUENO_ARCHITECTURE_DIAGRAM} />
            <ul>
                <li>
                    <strong>Tres frontends, tres puertas.</strong>{' '}
                    El backoffice del operador habla sólo con el BFF; la carpeta del inquilino y el sitio público tienen su propia API y su
                    propia cadena de seguridad. Ninguna SPA ve la API interna de los módulos.
                </li>
                <li>
                    <strong>El BFF compone, no decide.</strong>{' '}
                    Define los contratos de cada pantalla y llega a los módulos dueños por puertos gateway, partido en fronteras por área:
                    catálogo y personas, expediente, contrato y plataforma. No tiene persistencia ni repositorios: la lógica vive en el
                    contexto dueño.
                </li>
                <li>
                    <strong>Un esquema por contexto.</strong>{' '}
                    PostgreSQL con un esquema por contexto acotado y sin claves foráneas entre esquemas: las referencias cruzadas son IDs
                    opacos. Es multi-tenant por columna, con el tenant en el predicado base de toda consulta. Los archivos van a un object
                    storage con un bucket por contexto, en custodia sellada con su hash.
                </li>
                <li>
                    <strong>Integraciones detrás de puertos.</strong>{' '}
                    Cada proveedor externo es un adaptador de un puerto propio: los modelos de lenguaje se cambian por configuración, la
                    verificación externa reusa consultas vigentes desde un almacén inmutable, y el email, el acceso social, las direcciones,
                    el anti-bots y el monitoreo siguen el mismo molde. Las llamadas corren fuera de toda transacción, con timeouts y
                    reintentos clasificados, y el trabajo diferido usa colas durables con lease.
                </li>
                <li>
                    <strong>Un ensamblado que traduce.</strong>{' '}
                    Un módulo arma la aplicación, es dueño de las migraciones e implementa las capas anticorrupción entre contextos, para
                    que ningún contexto importe a otro.
                </li>
            </ul>
            <h2>Fotos versionadas entre contextos</h2>
            <p>
                El expediente no orquesta: es un contenedor de proceso con cuatro secciones append-only. Cada contexto escribe su propia
                sección por el caso de uso de escritura del expediente, y el paso siguiente parte de esa foto, no de las tablas del otro
                contexto. El estado del caso no se guarda: se deriva de qué secciones existen.
            </p>
            <Diagram definition={VISTO_BUENO_CASE_SECTIONS_DIAGRAM} />
            <p>
                La foto también da independencia histórica: un contrato emitido conserva los datos exactos con que se redactó aunque después
                cambie la persona o la propiedad, y al congelar a los participantes queda qué documento se leyó, en qué versión y en qué
                estado. El motor de contrato no consume la sección tal cual: la copia a sus propios tipos con un mapper de frontera, así que
                un cambio en el expediente no le llega sin pasar por esa traducción.
            </p>
            <h2>DDD y arquitectura hexagonal</h2>
            <ul>
                <li>
                    <strong>Dominio sin frameworks.</strong>{' '}
                    Records inmutables, value objects e invariantes validadas al construir. El dominio no conoce Spring, JPA, Jackson ni
                    HTTP, y cada caso de uso es una interfaz con un único <code>execute</code>.
                </li>
                <li>
                    <strong>Un flujo, sin saltos.</strong>{' '}
                    Controlador, frontera de entrada, caso de uso, puerto y adaptador. La aplicación orquesta y define los puertos; la
                    infraestructura los implementa con JPA y Querydsl, clientes HTTP y storage. Las entidades JPA son distintas de los
                    records de dominio y se traducen con mappers.
                </li>
                <li>
                    <strong>Lenguaje del contexto.</strong>{' '}
                    Cada vocabulario cerrado es un enum del contexto dueño, guardado como texto con un{' '}
                    <code>CHECK</code>; sólo la moneda y el ciclo de vida de un documento se comparten entre contextos.
                </li>
                <li>
                    <strong>Fronteras que se prueban.</strong>{' '}
                    Cuando un contexto consume a otro, lo hace desde exactamente un archivo adaptador, y hay tests que fallan si aparece un
                    segundo, o si un módulo aislado gana una dependencia nueva.
                </li>
            </ul>
            <h2 id='como-se-construye'>Cómo se construye</h2>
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
