import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const PRODUCTO: ProfileFacetEntry = {
    Body: (): ReactElement => (
        <>
            <p>
                Varias veces me tocó hacer el trabajo de producto desde ingeniería, porque en el equipo no había nadie de producto o no
                tenía tiempo para eso: relevar con usuarios y negocio, priorizar, poner límites y validar el valor de lo que se construía.
            </p>
            <ul>
                <li>
                    En{' '}
                    <Link to='/proyectos/visto-bueno/'>Visto Bueno</Link>, las conversaciones con inmobiliarias e inquilinos reorientaron el
                    producto hacia la preparación del expediente.
                </li>
                <li>
                    En Monchis relevé el proceso de <Link to='/trayectoria/itti-monchis/facturacion-electronica/'>facturación</Link>{' '}
                    con operaciones y contabilidad, prioricé las funciones y armé el roadmap.
                </li>
                <li>
                    Para el Banco Central del Uruguay diseñé{' '}
                    <Link to='/trayectoria/iugo-bcu/alertas-de-riesgo-crediticio/'>un sistema de alertas</Link>{' '}
                    a partir de requerimientos muy laxos, poniendo límites a lo que no estaba alineado con el producto.
                </li>
                <li>
                    En Slingr prioricé con entrevistas a usuarios y cuidé la developer experience como{' '}
                    <Link to='/trayectoria/slingr/referente-de-la-celula/'>referente de la célula de plataforma</Link>.
                </li>
                <li>
                    En Santander iba directo a los referentes de negocio, y el primer desarrollo que prioricé fue{' '}
                    <Link to='/trayectoria/santander/facturadores-automaticos/'>actualizar los facturadores automáticamente</Link>.
                </li>
            </ul>
        </>
    ),
    highlights: [
        'En Visto Bueno, las conversaciones con inmobiliarias e inquilinos reorientaron el producto hacia la preparación del expediente.',
        'En Monchis relevé la facturación con operaciones y contabilidad, y armé el roadmap.',
        'Para el Banco Central del Uruguay diseñé un sistema de alertas a partir de requerimientos muy laxos.',
        'En Santander, sin product owner, relevé las necesidades directo con los referentes de negocio y prioricé la modernización.'
    ],
    intro:
        'Varias veces hice el trabajo de producto desde ingeniería, cuando en el equipo no había nadie de producto o no tenía tiempo para eso.',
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
    }],
    slug: 'producto',
    summary:
        'Relevamiento con usuarios y negocio, priorización y validación del valor, también donde no había nadie de producto en el equipo.',
    title: 'Producto'
};
