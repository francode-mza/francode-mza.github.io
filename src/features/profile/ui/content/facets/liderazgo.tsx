import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const LIDERAZGO: ProfileFacetEntry = {
    overview: {
        highlights: [{
            slug: 'equipo-multidisciplinario',
            text: (
                <>
                    En Wepa lideré primero a tres ingenieros backend y después a un{' '}
                    <Link to='/trayectoria/itti-wepa/liderazgo-del-equipo/'>equipo multidisciplinario de 9 personas</Link>{' '}
                    distribuidas internacionalmente.
                </>
            )
        }, {
            slug: 'calidad-de-entrega',
            text: (
                <>
                    Con <Link to='/trayectoria/itti-wepa/liderazgo-del-equipo/'>code review y buenas prácticas</Link>{' '}
                    bajé cerca de un 60 % los errores que obligaban al rollback de un deploy.
                </>
            )
        }, {
            slug: 'incidentes',
            text: (
                <>
                    Asumí el equipo de Banco Santander con más incidentes a nivel mundial y, junto con él,{' '}
                    <Link to='/trayectoria/santander/reduccion-de-incidentes/'>los redujimos un 90 %</Link>.
                </>
            )
        }, {
            slug: 'mentoria',
            text: (
                <>
                    Hice el <Link to='/trayectoria/slingr/referente-de-la-celula/'>onboarding</Link> y la{' '}
                    <Link to='/trayectoria/itti-wepa/pruebas-como-regla/#formacion'>mentoría</Link>{' '}
                    de líderes y desarrolladores en tecnologías, pruebas y buenas prácticas.
                </>
            )
        }],
        intro: (
            <>
                Fui referente técnico en <Link to='/trayectoria/santander/relevamiento-del-legacy/'>Santander Tecnología</Link>,{' '}
                <Link to='/trayectoria/slingr/referente-de-la-celula/'>Slingr</Link> e{' '}
                <Link to='/trayectoria/iugo-bcu/alertas-de-riesgo-crediticio/'>IUGO</Link>, y{' '}
                <Link to='/trayectoria/itti-wepa/liderazgo-del-equipo/'>Tech Lead en Wepa</Link>.
            </>
        ),
        lists: [{
            items: [
                'Entrevistas técnicas',
                'Onboarding',
                'Mentoría',
                'Code review',
                'Estándares de pull request',
                'Planificación de despliegues graduales',
                'Relación con stakeholders',
                'Estimaciones y demos con el cliente',
                'Acompañamiento a otros Tech Leads',
                'Decisiones de arquitectura'
            ],
            title: 'Responsabilidades'
        }]
    },
    score: 4,
    sections: [{
        Body: (): ReactElement => (
            <p>
                En Wepa pasé de liderar a tres ingenieros backend a coordinar un{' '}
                <Link to='/trayectoria/itti-wepa/liderazgo-del-equipo/'>equipo de nueve personas de backend, frontend, QA y producto</Link>.
                En Santander, con el equipo,{' '}
                <Link to='/trayectoria/santander/reduccion-de-incidentes/'>redujimos los incidentes un 90 %</Link>.
            </p>
        ),
        slug: 'coordinacion-de-equipos',
        title: 'Coordinación de equipos'
    }, {
        Body: (): ReactElement => (
            <p>
                Participé en la <Link to='/trayectoria/itti-wepa/liderazgo-del-equipo/'>selección y mentoría de desarrolladores</Link>{' '}
                y acompañé a quienes mantenían código heredado en el{' '}
                <Link to='/trayectoria/itti-wepa/pruebas-como-regla/#formacion'>diseño y revisión de sus suites de pruebas</Link>.
            </p>
        ),
        slug: 'mentoria-y-formacion',
        title: 'Mentoría y formación'
    }, {
        Body: (): ReactElement => (
            <p>
                Participé en la{' '}
                <Link to='/trayectoria/itti-wepa/arquitectura-de-la-tribu/'>
                    revisión de diseños y definición de estándares de arquitectura
                </Link>{' '}
                con otros referentes de la tribu. Con{' '}
                <Link to='/trayectoria/itti-wepa/liderazgo-del-equipo/'>revisión de código y estándares de entrega</Link>{' '}
                reduje cerca del 60 % los errores productivos que obligaban a revertir un despliegue.
            </p>
        ),
        slug: 'direccion-tecnica',
        title: 'Dirección técnica'
    }],
    slug: 'liderazgo',
    summary: 'Coordino equipos de ingeniería, acompaño el crecimiento de sus integrantes y participo en decisiones técnicas.',
    title: 'Liderazgo'
};
