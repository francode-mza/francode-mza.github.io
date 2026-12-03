import type { ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import type { ReactElement } from 'react';

export const IUGO_BCU: ExperienceEntry = {
    contributions: [{
        Body: (): ReactElement => (
            <>
                <p>
                    En la migración de la Central de Riesgo Crediticio del Banco Central del Uruguay, desde un monolito legacy hacia
                    microservicios Java, recibí hechos el relevamiento y el diseño inicial de la arquitectura. Mi diseño empezó desde el
                    modelado de datos y las integraciones.
                </p>
                <p>
                    Construí todos los servicios del backend en Java 17 con Spring Boot, Spring Data y Spring Security, versioné con Flyway
                    el modelo de datos y coordiné con el equipo de frontend. Hice las demos con el cliente y las estimaciones, y refiné lo
                    que faltó en el relevamiento inicial.
                </p>
                <p>
                    Reconstruí flujos críticos y validé la equivalencia funcional con el sistema original mediante pruebas automatizadas
                    comparativas, contrastes de datos y resultados, y validaciones manuales.
                </p>
            </>
        ),
        slug: 'migracion-central-de-riesgo',
        summary:
            'Todos los servicios del backend en Java 17 y Spring Boot, con la equivalencia funcional validada contra el sistema original.',
        title: 'Migración de la Central de Riesgo Crediticio'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    En la segunda etapa, los últimos cuatro o cinco meses, trabajé en relación directa y casi exclusiva con el Banco
                    Central, prácticamente sin un equipo de IUGO que validara mis soluciones. Construí un sistema de alertas de riesgo
                    crediticio al que los clientes podían suscribirse para recibir los cambios de su historial.
                </p>
                <p>
                    A partir de requerimientos muy laxos hice el relevamiento en sesiones con los funcionarios del banco, el diseño, la
                    validación, la estimación y la implementación; armé los flujos de producto, validé los casos borde y decidí hasta dónde
                    implementar.
                </p>
                <p>
                    Como no había nadie de producto en el equipo, evalué la viabilidad, puse límites a los pedidos que no estaban alineados
                    con el producto y propuse ideas que requerían poco esfuerzo técnico pero sumaban al producto.
                </p>
                <h2>Referente técnico</h2>
                <p>
                    Coordiné relevamientos con áreas técnicas y de negocio, la definición de alcance, el refinamiento técnico y las
                    decisiones de implementación, y guié al QA en reuniones uno a uno: le propuse cómo preparar las suites, validé su plan y
                    lo asistí durante la ejecución.
                </p>
            </>
        ),
        slug: 'alertas-de-riesgo-crediticio',
        summary:
            'Un sistema de alertas por suscripción, del relevamiento con los funcionarios del banco a la implementación, casi sin equipo propio.',
        title: 'Alertas de riesgo crediticio'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    Diseñé e implementé una nueva arquitectura de autenticación y autorización, incorporando Spring Cloud Gateway como punto
                    único de entrada e integrándolo con Keycloak mediante mecanismos de interceptación y validación de acceso.
                </p>
                <p>
                    La solución centralizó y robusteció los controles de seguridad con un modelo escalable, sin modificar los flujos
                    funcionales ni las reglas de negocio existentes.
                </p>
            </>
        ),
        slug: 'gateway-y-keycloak',
        summary:
            'Un punto único de entrada integrado con Keycloak que centralizó los controles de seguridad sin tocar los flujos funcionales.',
        title: 'Autenticación con Gateway y Keycloak'
    }, {
        slug: 'despliegue-on-premise',
        summary:
            'Participación en el despliegue on-premise con Docker y en el escalado automático, el balanceo de tráfico y la recuperación ante fallas.',
        title: 'Despliegue on-premise'
    }],
    end: '2024-07',
    organization: 'IUGO Software & Design Studio',
    role: 'Senior Backend Engineer y referente técnico',
    slug: 'iugo-bcu',
    start: '2023-09',
    summary:
        'Para el Banco Central del Uruguay, modernización de la Central de Riesgo Crediticio: de PHP a Java, on-premise, en un equipo distribuido internacionalmente.'
};
