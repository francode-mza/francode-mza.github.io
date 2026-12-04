import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const LIDERAZGO: ProfileFacetEntry = {
    Body: (): ReactElement => (
        <>
            <p>
                Fui referente técnico en Santander Tecnología, Slingr e IUGO, y Tech Lead en Wepa, donde{' '}
                <Link to='/trayectoria/itti-wepa/liderazgo-del-equipo/'>
                    lideré primero a tres ingenieros backend y después a 9 personas
                </Link>{' '}
                de backend, frontend, QA y producto.
            </p>
            <ul>
                <li>Entrevisté a más de 15 perfiles técnicos y participé en la contratación de cuatro desarrolladores.</li>
                <li>
                    Con code review y buenas prácticas bajé cerca de un 60 % los errores productivos que obligaban al rollback de un deploy.
                </li>
                <li>
                    Hice el onboarding de líderes y desarrolladores en{' '}
                    <Link to='/trayectoria/santander/relevamiento-del-legacy/'>Santander</Link>{' '}
                    y en Slingr, y mentoría en tecnologías, pruebas y buenas prácticas.
                </li>
                <li>
                    Asumí el equipo de Banco Santander con más incidentes a nivel mundial y, junto con él,{' '}
                    <Link to='/trayectoria/santander/reduccion-de-incidentes/'>los redujimos un 90 %</Link>.
                </li>
                <li>
                    Participé en las <Link to='/trayectoria/itti-wepa/arquitectura-de-la-tribu/'>decisiones técnicas de la tribu</Link>{' '}
                    junto al Expert de arquitectura.
                </li>
            </ul>
        </>
    ),
    highlights: [
        'En Wepa lideré primero a tres ingenieros backend y después a un equipo multidisciplinario de 9 personas distribuidas internacionalmente.',
        'Con code review y buenas prácticas bajé cerca de un 60 % los errores que obligaban al rollback de un deploy.',
        'Asumí el equipo de Banco Santander con más incidentes a nivel mundial y, junto con él, los redujimos un 90 %.',
        'Hice el onboarding y la mentoría de líderes y desarrolladores en tecnologías, pruebas y buenas prácticas.'
    ],
    intro: 'Fui referente técnico en Santander Tecnología, Slingr e IUGO, y Tech Lead en Wepa.',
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
    }],
    slug: 'liderazgo',
    summary:
        'Equipos de hasta 9 personas, mentoría, contratación y estándares de calidad que bajaron cerca de un 60 % los errores productivos.',
    title: 'Liderazgo técnico'
};
