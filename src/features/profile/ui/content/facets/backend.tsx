import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const BACKEND: ProfileFacetEntry = {
    lead: (
        <>
            Construyo <Link to='/trayectoria/itti-wepa/cash-api/'>sistemas transaccionales</Link> y{' '}
            <Link to='/trayectoria/itti-wepa/extraccion-del-monolito/'>modernizo plataformas en producción</Link>, principalmente con{' '}
            <Link to='/proyectos/visto-bueno/arquitectura/#stack'>Java y Spring Boot</Link>.
        </>
    ),
    overview: {
        highlights: [{
            slug: 'ledger',
            text: (
                <>
                    Diseñé un <Link to='/trayectoria/itti-wepa/cash-api/'>ledger con event sourcing</Link>{' '}
                    que separa el hot path del cold path.
                </>
            )
        }, {
            slug: 'patron-outbox',
            text: (
                <>
                    Diseñé una <Link to='/trayectoria/sitrack/buffer-de-eventos/'>API con patrón outbox</Link>{' '}
                    para el tráfico de la flota que redujo un 80 % las tramas perdidas en caídas masivas.
                </>
            )
        }, {
            slug: 'extraccion-del-monolito',
            text: (
                <>
                    <Link to='/trayectoria/itti-wepa/extraccion-del-monolito/'>
                        Extraje responsabilidades de un monolito hacia microservicios
                    </Link>{' '}
                    en AWS, con despliegues canary.
                </>
            )
        }],
        intro: (
            <>
                Desde 2019 construyo backend, sobre todo en <Link to='/proyectos/visto-bueno/arquitectura/#stack'>Java y Spring Boot</Link>:
                {' '}
                <Link to='/trayectoria/itti-wepa/cash-api/'>sistemas transaccionales en fintech y banca</Link>, y{' '}
                <Link to='/trayectoria/itti-wepa/extraccion-del-monolito/'>modernización de plataformas legacy</Link>.
            </>
        ),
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
        }]
    },
    sections: [{
        Body: (): ReactElement => (
            <>
                <p>
                    En Wepa, los pagos afectados por timeout bajaron del 25 % al 0 % tras separar la recepción del procesamiento con un{' '}
                    <Link to='/trayectoria/itti-wepa/pagos-de-servicios/'>microservicio asíncrono con colas de entrada y salida</Link>.
                </p>
                <p>
                    En Sitrack diseñé un <Link to='/trayectoria/sitrack/buffer-de-eventos/'>buffer de eventos con el patrón outbox</Link>
                    {' '}
                    que redujo un 80 % las tramas perdidas en caídas masivas.
                </p>
            </>
        ),
        slug: 'servicios-e-integraciones',
        title: 'Servicios e integraciones'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    En Cash API diseñé un <Link to='/trayectoria/itti-wepa/cash-api/'>ledger con event sourcing</Link>{' '}
                    y separé la validación de saldos de los procesos posteriores a la transacción. En los consumidores aplicamos{' '}
                    <Link to='/trayectoria/itti-wepa/consistencia-asincrona/'>idempotencia y compensaciones con DLQ</Link>.
                </p>
                <p>
                    En Visto Bueno diseñé un{' '}
                    <Link to='/proyectos/visto-bueno/arquitectura/#el-monolito-modular'>monolito modular con puertos y adaptadores</Link>
                    {' '}
                    para mantener independientes los contextos del negocio.
                </p>
            </>
        ),
        slug: 'arquitectura-de-sistemas',
        title: 'Arquitectura de sistemas'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    En Wepa lideré la{' '}
                    <Link to='/trayectoria/itti-wepa/extraccion-del-monolito/'>
                        extracción incremental de un monolito hacia microservicios
                    </Link>{' '}
                    con despliegues canary y habilitación gradual de consumidores.
                </p>
                <p>
                    Trabajé en la{' '}
                    <Link to='/trayectoria/iugo-bcu/migracion-central-de-riesgo/'>migración de la Central de Riesgo Crediticio a Java</Link>
                    {' '}
                    y reconstruí por{' '}
                    <Link to='/trayectoria/santander/relevamiento-del-legacy/'>ingeniería inversa los flujos de pagos de Santander</Link>.
                </p>
            </>
        ),
        slug: 'modernizacion-de-plataformas',
        title: 'Modernización de plataformas'
    }],
    slug: 'backend',
    summary: 'Construyo sistemas transaccionales y modernizo plataformas en producción, principalmente con Java y Spring Boot.',
    title: 'Backend'
};
