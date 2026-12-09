import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const INTERFACES: ProfileFacetEntry = {
    overview: {
        highlights: [{
            slug: 'calculadora-publica',
            text: (
                <>
                    Simplifiqué recorridos del alquiler con una{' '}
                    <Link to='/proyectos/visto-bueno/producto/#experiencias'>
                        calculadora pública que se puede usar sin crear una cuenta
                    </Link>.
                </>
            )
        }, {
            slug: 'frontends',
            text: (
                <>
                    Construí los <Link to='/proyectos/visto-bueno/arquitectura/#el-monolito-modular'>tres frontends de Visto Bueno</Link>
                    {' '}
                    con fronteras de acceso propias para el backoffice, la carpeta del inquilino y el sitio de avisos.
                </>
            )
        }],
        intro: 'Diseño e implemento interfaces web con foco en la tarea que quiere completar cada persona.',
        lists: [{ items: ['React', 'TypeScript', 'Next.js'], title: 'Tecnologías' }]
    },
    sections: [{
        Body: (): ReactElement => (
            <p>
                En Visto Bueno diseñé los recorridos del alquiler, desde el backoffice hasta una{' '}
                <Link to='/proyectos/visto-bueno/producto/#experiencias'>calculadora pública que se puede usar sin crear una cuenta</Link>.
            </p>
        ),
        slug: 'diseno-de-interaccion',
        title: 'Diseño de interacción'
    }, {
        Body: (): ReactElement => (
            <p>
                Construí el backoffice, la carpeta del inquilino y el sitio de avisos como{' '}
                <Link to='/proyectos/visto-bueno/arquitectura/#el-monolito-modular'>tres frontends con fronteras de acceso propias</Link>.
                Los implementé con <Link to='/proyectos/visto-bueno/arquitectura/#stack'>React, TypeScript y Next.js</Link>.
            </p>
        ),
        slug: 'implementacion-frontend',
        title: 'Implementación frontend'
    }],
    slug: 'interfaces',
    summary: 'Diseño e implemento interfaces web con foco en la tarea que quiere completar cada persona.',
    title: 'Interfaces'
};
