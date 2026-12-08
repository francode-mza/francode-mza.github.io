import type { ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import type { ReactElement } from 'react';

export const ITTI_WEPA: ExperienceEntry = {
    contributions: [{
        Body: (): ReactElement => (
            <>
                <p>
                    Lideré primero un equipo de tres ingenieros senior de backend y, después, un equipo multidisciplinario de 9 personas de
                    backend, frontend, QA y producto, coordinando junto con el manager la planificación, la ejecución y la relación con
                    stakeholders.
                </p>
                <p>
                    Entrevisté a más de 15 perfiles técnicos y participé en la contratación de cuatro desarrolladores; revisé y validé
                    soluciones de ingenieros senior, hice mentoría y formación de perfiles semi-senior y acompañé técnicamente a otros Tech
                    Leads.
                </p>
                <p>
                    Con code review y buenas prácticas bajé cerca de un 60 % los errores productivos que obligaban al rollback de un deploy,
                    y formalicé cómo se entrega un trabajo y lo mínimo que debe tener un pull request para ser revisado.
                </p>
                <h2>Stack</h2>
                <p>
                    Java 21, Spring Boot, Spring Data, Spring Security y Spring Cloud Gateway; PostgreSQL en RDS, DynamoDB, SQS, SNS y API
                    Gateway sobre AWS, junto a un monolito Node.js con Redis; nullplatform, GitHub Actions y Docker; GitHub Copilot y Cursor
                    como asistentes de IA.
                </p>
            </>
        ),
        slug: 'liderazgo-del-equipo',
        summary:
            'De 3 ingenieros backend a un equipo de 9 personas; code review y buenas prácticas que bajaron cerca de un 60 % los errores que forzaban un rollback.',
        title: 'Liderazgo del equipo y calidad de entrega'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    En la iniciativa Cash API, de modernización del dominio contable, reconstruí mediante ingeniería inversa el
                    funcionamiento del sistema existente y diseñé una nueva arquitectura documentada en un RFC, separando el procesamiento
                    en hot path y cold path.
                </p>
                <p>
                    Diseñé e implementé event sourcing en su ledger: el estado del sistema deriva de la escritura original y se puede
                    reproducir en cualquier momento determinado.
                </p>
                <ul>
                    <li>
                        <strong>Hot path</strong>, sobre DynamoDB: el event sourcing y las validaciones transaccionales de saldos. Una
                        Lambda disparada por DynamoDB Streams transmitía los eventos a SQS.
                    </li>
                    <li>
                        <strong>Cold path</strong>, sobre PostgreSQL: los procesos post-transaccionales (conciliación, clearing, reportería
                        y corrección de errores), todo lo asíncrono que no debía competir por recursos con el hot path.
                    </li>
                </ul>
                <p>Definí el roadmap y lideré la implementación junto con el equipo, hasta su puesta en producción a comienzos de 2026.</p>
            </>
        ),
        slug: 'cash-api',
        summary:
            'Ingeniería inversa del dominio contable, un RFC con hot path y cold path, y event sourcing en el ledger, en producción desde 2026.',
        title: 'Cash API: un ledger con event sourcing'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    En la iniciativa Pagos de servicios lideré la implementación de un microservicio asíncrono con colas de entrada y salida
                    para desacoplar la recepción de pagos de su procesamiento en el monolito.
                </p>
                <p>
                    Coordiné los contratos de integración y la adopción progresiva con el banco consumidor. La solución redujo del 25 % al 0
                    % los pagos afectados por errores de timeout.
                </p>
            </>
        ),
        slug: 'pagos-de-servicios',
        summary:
            'Un microservicio asíncrono que desacopló la recepción de pagos del monolito: los pagos afectados por timeout bajaron del 25 % al 0 %.',
        title: 'Pagos de servicios async'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    En la iniciativa Depósitos Clearing API diseñé y supervisé la implementación de una API asíncrona para actualizar los
                    depósitos de clearing de aproximadamente 3.000 comercios, integrada progresivamente con el monolito.
                </p>
                <p>
                    Incorporé idempotencia, reintentos, DLQs, circuit breakers y observabilidad con New Relic y CloudWatch. Llegó a
                    producción antes de mi salida, le di seguimiento y completé su canary release.
                </p>
                <p>
                    Como la actualización de saldos era asíncrona, diseñé un patrón outbox en el servicio legado, en Node.js, que implementó
                    un desarrollador del equipo: la API nueva lanzaba un webhook por cada depósito y el servicio legado lo impactaba a
                    demanda, según la disponibilidad de recursos del monolito, que era impredecible en muchos de sus comportamientos.
                </p>
            </>
        ),
        slug: 'depositos-clearing',
        summary:
            'API asíncrona para los depósitos de clearing de unos 3.000 comercios, con idempotencia, reintentos, DLQ y circuit breakers.',
        title: 'Depósitos Clearing API'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    Lideré la evolución de un core transaccional monolítico con una estrategia incremental de extracción de
                    responsabilidades hacia microservicios, desplegados en una nueva infraestructura AWS cuya arquitectura diseñé y cuyos
                    recursos creé: RDS con PostgreSQL, DynamoDB, SQS, SNS, S3 y API Gateway, con nullplatform para el despliegue.
                </p>
                <p>
                    Diseñé las arquitecturas de convivencia entre componentes nuevos y heredados que permitieron reemplazar funcionalidades
                    y retirar código legacy de forma controlada, sin comprometer la continuidad operativa, y versioné con Flyway los cambios
                    de esquema de los servicios nuevos.
                </p>
                <h2>Despliegues graduales</h2>
                <p>
                    El monolito no tenía una plataforma que permitiera un canary release, así que las estrategias de despliegue se
                    implementaban a mano según cada cambio. Lideré la planificación de despliegues canary, releases progresivos y
                    habilitación gradual de consumidores: con cada tarea del equipo se entregaba también su plan de puesta en producción
                    gradual, segura y reversible.
                </p>
            </>
        ),
        slug: 'extraccion-del-monolito',
        summary:
            'Extracción incremental del core transaccional hacia microservicios en una nueva infraestructura AWS, con despliegues canary.',
        title: 'Extracción incremental del monolito'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    En las soluciones asíncronas de Wepa (Pagos de servicios, Depósitos Clearing API y Cash API) aseguré la consistencia con
                    dos principios:
                </p>
                <ol>
                    <li>
                        Desacoplar la recepción del evento de su procesamiento y de la escritura, de modo que, una vez confirmada la
                        recepción, el procesamiento posterior fuera resiliente.
                    </li>
                    <li>
                        La idempotencia: SQS garantiza la entrega al menos una vez, así que cada consumidor debía tolerar mensajes
                        duplicados.
                    </li>
                </ol>
                <p>
                    Lo que no se podía procesar terminaba en una DLQ y, según la madurez de cada sistema, se resolvía con jobs que
                    procesaban la DLQ o con alertas para relevar los casos excepcionales: esas eran las compensaciones.
                </p>
            </>
        ),
        slug: 'consistencia-asincrona',
        summary:
            'Recepción desacoplada del procesamiento, consumidores idempotentes y compensaciones con DLQ en las soluciones asíncronas.',
        title: 'Consistencia en sistemas asíncronos'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    Establecí las pruebas unitarias como regla para todos los desarrollos nuevos, con un mínimo de 90 % de cobertura, y un
                    plan de prueba obligatorio para los QA, que escribía cada desarrollador y yo revisaba.
                </p>
                <p id='formacion'>
                    Fueron dos contextos distintos. El equipo senior que hacía los desarrollos nuevos ya sabía cubrir ese porcentaje, así
                    que bastó con fijarlo. El código legacy lo mantenían desarrolladores que no conocían o no aplicaban buenas prácticas:
                    les enseñé la importancia de las pruebas, de lo conceptual a lo práctico, los acompañé a diseñar sus suites y evalué sus
                    pruebas.
                </p>
                <p id='integracion'>
                    En los desarrollos nuevos en Java diseñé además la suite de pruebas de integración y sus reglas: Testcontainers y
                    LocalStack levantaban PostgreSQL, SQS, S3, DynamoDB y WireMock. Trabajábamos con JUnit y Mockito en Java y con Jest en
                    el monolito Node.js.
                </p>
            </>
        ),
        slug: 'pruebas-como-regla',
        summary:
            'Pruebas unitarias obligatorias con 90 % de cobertura, una suite de integración con Testcontainers y LocalStack, y formación del equipo.',
        title: 'Pruebas como regla'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    Lideré una iniciativa transversal con Core Tools, Platform, Data Governance y BI para definir mecanismos auditables y
                    seguros de ingesta de aproximadamente 80 fuentes de información hacia el data lake.
                </p>
                <p>
                    La encaré yo mismo en lugar de delegarla: automaticé con scripts las conversiones que pedía Data y generé herramientas
                    auditables y trazables. Las 80 tablas quedaron ingestadas y aprobadas por Data en 3 jornadas, un trabajo que a mano
                    habría llevado unas 2 semanas.
                </p>
            </>
        ),
        slug: 'ingesta-al-data-lake',
        summary:
            'Unas 80 fuentes ingestadas y aprobadas por Data en 3 jornadas con conversiones automatizadas, frente a unas 2 semanas a mano.',
        title: 'Ingesta auditable hacia el data lake'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    Participé junto con el Expert de arquitectura en las decisiones técnicas transversales de la tribu: revisé diseños,
                    validé soluciones, asesoré a otros líderes técnicos y contribuí a la definición de estándares, roadmaps e iniciativas de
                    escalabilidad y modernización.
                </p>
                <p>
                    Actué como consejero: escuchaba con mirada crítica y proponía alternativas, sin tomar la decisión final. Eso robusteció
                    algunas propuestas, simplificó otras desde la ingeniería y sumó una visión más amplia del ecosistema.
                </p>
                <p>
                    En el equipo CNB Enablers, con un rol de Tech Lead muy cerca de un Technical Product Owner, relevamos y diseñamos junto
                    con el Expert soluciones reutilizables por toda la tribu para cajeros automáticos, sucursales bancarias, sucursales Wepa
                    y la app mobile, con un enfoque de producto interno.
                </p>
            </>
        ),
        slug: 'arquitectura-de-la-tribu',
        summary:
            'Consejo técnico junto al Expert de arquitectura y soluciones reutilizables para cajeros, sucursales y la app mobile de la tribu.',
        title: 'Arquitectura y soluciones para la tribu'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    Usaba habitualmente Cursor, GitHub Copilot, Claude Code y Codex durante todo el ciclo de desarrollo: planificación,
                    implementación, pruebas, depuración, relevamiento de código legacy, evaluación de alternativas y elaboración de RFC,
                    documentación, roadmaps y descripciones de tareas.
                </p>
                <p>
                    Diseñé e implementé, a medida y mediante skills, pipelines de revisión agéntica con una secuencia determinista de
                    comprobaciones: contrastaban, fuente por fuente, el ticket de Jira, la descripción del PR y sus cambios de código y,
                    cuando correspondía, otros repositorios, las interacciones entre microservicios y la infraestructura.
                </p>
                <p>
                    Validaba mediante pruebas unitarias y definición de invariantes, y conservaba la decisión final sobre los cambios, los
                    RFC y la documentación entregada.
                </p>
            </>
        ),
        slug: 'revision-agentica',
        summary:
            'Agentes en todo el ciclo de desarrollo y pipelines propios de revisión agéntica que contrastan ticket, pull request y código.',
        title: 'Desarrollo asistido y revisión agéntica'
    }],
    end: '2026-11',
    organization: 'ITTI Digital · Wepa',
    role: 'Tech Lead',
    slug: 'itti-wepa',
    start: '2025-06',
    summary:
        'Liderazgo técnico en Wepa, producto fintech: modernización progresiva de plataformas transaccionales legacy, en un equipo remoto distribuido internacionalmente.'
};
