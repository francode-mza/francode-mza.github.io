import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const CALIDAD: ProfileFacetEntry = {
    overview: {
        highlights: [{
            slug: 'cobertura-y-plan',
            text: (
                <>
                    En Wepa establecí un{' '}
                    <Link to='/trayectoria/itti-wepa/pruebas-como-regla/'>mínimo del 90 % de cobertura y un plan de pruebas para QA</Link>
                    {' '}
                    en los desarrollos nuevos.
                </>
            )
        }, {
            slug: 'integracion',
            text: (
                <>
                    Diseñé{' '}
                    <Link to='/trayectoria/itti-wepa/pruebas-como-regla/#integracion'>
                        pruebas de integración con Testcontainers y LocalStack
                    </Link>{' '}
                    para los servicios Java de Wepa.
                </>
            )
        }, {
            slug: 'tdd',
            text: (
                <>
                    En Sitrack apliqué{' '}
                    <Link to='/trayectoria/sitrack/integracion-de-dispositivos/'>TDD en las integraciones de dispositivos</Link>.
                </>
            )
        }],
        intro: 'Defino cómo verificar un cambio y acompaño al equipo en el diseño y la ejecución de las pruebas.',
        lists: [{ items: ['JUnit', 'Mockito', 'Jest', 'Testcontainers', 'LocalStack'], title: 'Herramientas' }]
    },
    score: 4,
    sections: [{
        Body: (): ReactElement => (
            <p>
                En Wepa establecí un <Link to='/trayectoria/itti-wepa/pruebas-como-regla/'>plan de pruebas obligatorio para QA</Link>{' '}
                que cada desarrollador redactaba y yo revisaba. En el Banco Central del Uruguay,{' '}
                <Link to='/trayectoria/iugo-bcu/migracion-central-de-riesgo/'>validé la equivalencia funcional</Link>{' '}
                de la migración con pruebas comparativas, contrastes de datos y verificaciones manuales.
            </p>
        ),
        slug: 'estrategia-de-pruebas',
        title: 'Estrategia de pruebas'
    }, {
        Body: (): ReactElement => (
            <p>
                En Wepa establecí un <Link to='/trayectoria/itti-wepa/pruebas-como-regla/'>mínimo del 90 % de cobertura</Link>{' '}
                para las pruebas unitarias de los desarrollos nuevos. En Sitrack apliqué{' '}
                <Link to='/trayectoria/sitrack/integracion-de-dispositivos/'>TDD en las integraciones de dispositivos</Link>.
            </p>
        ),
        slug: 'pruebas-unitarias',
        title: 'Pruebas unitarias'
    }, {
        Body: (): ReactElement => (
            <p>
                Diseñé una{' '}
                <Link to='/trayectoria/itti-wepa/pruebas-como-regla/#integracion'>
                    suite de integración con Testcontainers y LocalStack
                </Link>{' '}
                para los servicios Java que usaban PostgreSQL, SQS, S3 y DynamoDB.
            </p>
        ),
        slug: 'pruebas-de-integracion',
        title: 'Pruebas de integración'
    }],
    slug: 'calidad',
    summary: 'Defino cómo verificar un cambio y acompaño al equipo en el diseño y la ejecución de las pruebas.',
    title: 'Calidad'
};
