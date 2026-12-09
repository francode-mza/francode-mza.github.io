import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const PRODUCTO: ProfileFacetEntry = {
    overview: {
        highlights: [{
            slug: 'expediente',
            text: (
                <>
                    En Visto Bueno, las{' '}
                    <Link to='/proyectos/visto-bueno/producto/#descubrimiento-y-validacion'>
                        conversaciones con inmobiliarias e inquilinos
                    </Link>{' '}
                    reorientaron el producto hacia la preparación del expediente.
                </>
            )
        }, {
            slug: 'facturacion',
            text: (
                <>
                    En Monchis <Link to='/trayectoria/itti-monchis/facturacion-electronica/'>relevé la facturación</Link>{' '}
                    con operaciones y contabilidad, y armé el roadmap.
                </>
            )
        }, {
            slug: 'alertas-de-riesgo',
            text: (
                <>
                    Para el Banco Central del Uruguay diseñé un{' '}
                    <Link to='/trayectoria/iugo-bcu/alertas-de-riesgo-crediticio/'>sistema de alertas</Link>{' '}
                    a partir de requerimientos muy laxos.
                </>
            )
        }, {
            slug: 'priorizacion',
            text: (
                <>
                    En Santander, sin product owner, relevé las necesidades directo con los referentes de negocio y{' '}
                    <Link to='/trayectoria/santander/facturadores-automaticos/'>prioricé la modernización</Link>.
                </>
            )
        }],
        intro: (
            <>
                Varias veces hice el{' '}
                <Link to='/trayectoria/itti-monchis/facturacion-electronica/'>trabajo de producto desde ingeniería</Link>, cuando en el
                equipo no había nadie de producto o no tenía tiempo para eso.
            </>
        ),
        lists: [{
            items: [
                'Discovery',
                'Priorización',
                'Límites del alcance',
                'Roadmap',
                'Criterios de aceptación',
                'Prueba de concepto y MVP',
                'Lanzamiento gradual',
                'Validación del valor'
            ],
            title: 'Fases'
        }]
    },
    sections: [{
        Body: (): ReactElement => (
            <p>
                En Visto Bueno, las{' '}
                <Link to='/proyectos/visto-bueno/producto/#descubrimiento-y-validacion'>conversaciones con inmobiliarias e inquilinos</Link>
                {' '}
                me llevaron a priorizar la preparación del expediente de alquiler. En Slingr recurrí a{' '}
                <Link to='/trayectoria/slingr/diagramas-de-flujo/'>entrevistas con usuarios de la plataforma</Link> y{' '}
                <Link to='/trayectoria/slingr/referente-de-la-celula/'>pruebas de concepto</Link>{' '}
                para decidir qué ideas valía la pena construir.
            </p>
        ),
        slug: 'descubrimiento-y-validacion',
        title: 'Descubrimiento y validación'
    }, {
        Body: (): ReactElement => (
            <p>
                En Monchis relevé el proceso manual con operaciones y contabilidad y armé el{' '}
                <Link to='/trayectoria/itti-monchis/facturacion-electronica/'>roadmap de facturación electrónica</Link>. En Santander hablé
                con los referentes del negocio y prioricé{' '}
                <Link to='/trayectoria/santander/facturadores-automaticos/'>la actualización automática de los facturadores</Link>.
            </p>
        ),
        slug: 'priorizacion-y-alcance',
        title: 'Priorización y alcance'
    }, {
        Body: (): ReactElement => (
            <p>
                Para el Banco Central del Uruguay definí los{' '}
                <Link to='/trayectoria/iugo-bcu/alertas-de-riesgo-crediticio/'>flujos de suscripción a alertas de riesgo crediticio</Link>
                {' '}
                y validé los casos límite con el banco.
            </p>
        ),
        slug: 'modelado-de-procesos-de-negocio',
        title: 'Modelado de procesos de negocio'
    }],
    slug: 'producto',
    summary: 'Trabajo con usuarios y negocio para entender el problema, definir el alcance y decidir qué construir primero.',
    title: 'Producto'
};
