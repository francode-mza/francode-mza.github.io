import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const BACKEND: ProfileFacetEntry = {
    Body: (): ReactElement => (
        <>
            <p>
                Desde 2019 trabajo en backend, sobre todo en Java y Spring Boot: sistemas transaccionales y orientados a eventos en fintech
                y banca, integraciones con dispositivos en tiempo real y la modernización progresiva de monolitos legacy sin comprometer su
                continuidad operativa.
            </p>
            <h2>Sistemas transaccionales y orientados a eventos</h2>
            <ul>
                <li>
                    <Link to='/trayectoria/itti-wepa/cash-api/'>Event sourcing en un ledger</Link>, con hot path y cold path.
                </li>
                <li>
                    <Link to='/trayectoria/itti-wepa/pagos-de-servicios/'>Un microservicio asíncrono</Link>{' '}
                    que bajó del 25 % al 0 % los pagos afectados por timeout.
                </li>
                <li>
                    <Link to='/trayectoria/itti-wepa/consistencia-asincrona/'>Consistencia en sistemas asíncronos</Link>: idempotencia, DLQ
                    y compensaciones.
                </li>
                <li>
                    <Link to='/trayectoria/sitrack/buffer-de-eventos/'>Un buffer con patrón outbox</Link>{' '}
                    que redujo un 80 % la pérdida de transacciones ante caídas masivas.
                </li>
            </ul>
            <h2>Modernización de sistemas legacy</h2>
            <ul>
                <li>
                    <Link to='/trayectoria/itti-wepa/extraccion-del-monolito/'>Extracción incremental de un monolito</Link>{' '}
                    hacia microservicios en AWS, con despliegues canary.
                </li>
                <li>
                    <Link to='/trayectoria/iugo-bcu/migracion-central-de-riesgo/'>La migración de la Central de Riesgo Crediticio</Link>
                    {' '}
                    del Banco Central del Uruguay a Java.
                </li>
                <li>
                    <Link to='/trayectoria/santander/relevamiento-del-legacy/'>Ingeniería inversa de un monolito Java 6</Link>{' '}
                    que no se podía ejecutar.
                </li>
                <li>
                    <Link to='/trayectoria/slingr/packages/'>Librerías reutilizables</Link>{' '}
                    dentro de una plataforma low-code con diez años de código.
                </li>
            </ul>
            <h2>Calidad</h2>
            <p>
                Las pruebas como regla: <Link to='/trayectoria/itti-wepa/pruebas-como-regla/'>90 % de cobertura</Link>{' '}
                en los desarrollos nuevos, pruebas de integración con Testcontainers y LocalStack, y TDD en las integraciones de
                dispositivos.
            </p>
        </>
    ),
    highlights: [
        'Diseñé un ledger con event sourcing que separa el hot path del cold path.',
        'Diseñé una API con patrón outbox para el tráfico de la flota que redujo un 80 % las tramas perdidas en caídas masivas.',
        'Extraje responsabilidades de un monolito hacia microservicios en AWS, con despliegues canary.',
        'Sostengo un 90 % de cobertura en los desarrollos nuevos, con pruebas de integración sobre Testcontainers y LocalStack.'
    ],
    intro:
        'Desde 2019 construyo backend, sobre todo en Java y Spring Boot: sistemas transaccionales en fintech y banca, y modernización de plataformas legacy.',
    lists: [{
        items: [
            'Microservicios',
            'Transacciones distribuidas',
            'Sagas y compensaciones',
            'Diseño orientado a eventos',
            'Event sourcing',
            'Patrón outbox',
            'Estrategias de caché',
            'Hot path y cold path'
        ],
        title: 'Arquitectura'
    }, {
        items: [
            'Java 21',
            'Spring Boot',
            'Spring Cloud Gateway',
            'Node.js',
            'PostgreSQL',
            'DynamoDB',
            'Redis',
            'AWS',
            'SQS y SNS',
            'Lambda',
            'Flyway',
            'Docker',
            'GitHub Actions',
            'JUnit y Mockito',
            'Testcontainers',
            'LocalStack',
            'New Relic'
        ],
        title: 'Tecnologías'
    }],
    slug: 'backend',
    summary: 'Sistemas transaccionales y orientados a eventos, y modernización de monolitos legacy, en Java y Spring Boot sobre AWS.',
    title: 'Backend'
};
