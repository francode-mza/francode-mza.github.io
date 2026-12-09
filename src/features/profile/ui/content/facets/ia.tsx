import type { ProfileFacetEntry } from '@features/profile/ui/content/ProfileFacetEntry';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const IA: ProfileFacetEntry = {
    lead: (
        <>
            <Link to='/proyectos/visto-bueno/ia-en-produccion/'>Integro modelos en productos en producción</Link> y diseño{' '}
            <Link to='/proyectos/devflow/'>formas de usar agentes durante el desarrollo de software</Link>.
        </>
    ),
    overview: {
        highlights: [{
            slug: 'agentes',
            text: (
                <>
                    En Visto Bueno puse en producción{' '}
                    <Link to='/proyectos/visto-bueno/ia-en-produccion/#controles-y-revision-humana'>
                        agentes con tool calling sobre herramientas de dominio
                    </Link>.
                </>
            )
        }, {
            slug: 'extraccion-documental',
            text: (
                <>
                    Extraigo datos de documentos con{' '}
                    <Link to='/proyectos/visto-bueno/ia-en-produccion/#donde-interviene'>
                        pipelines multimodales y salidas estructuradas
                    </Link>.
                </>
            )
        }, {
            slug: 'evaluacion',
            text: (
                <>
                    Mido cada integración con un{' '}
                    <Link to='/proyectos/visto-bueno/ia-en-produccion/#evaluacion-y-operacion'>
                        corpus de prueba y métricas de tokens, latencia y costo
                    </Link>.
                </>
            )
        }, {
            slug: 'revision-agentica',
            text: (
                <>
                    Desarrollo con agentes en todo el ciclo y diseñé{' '}
                    <Link to='/trayectoria/itti-wepa/revision-agentica/'>pipelines propios de revisión agéntica</Link>.
                </>
            )
        }],
        intro: (
            <>
                Trabajo con IA en dos frentes:{' '}
                <Link to='/proyectos/visto-bueno/ia-en-produccion/'>dentro del producto, en producción</Link>, y en{' '}
                <Link to='/proyectos/devflow/'>la forma de desarrollar software</Link>.
            </>
        ),
        lists: [{
            items: [
                'Integración directa con las APIs de LLM',
                'Control del contexto y de las herramientas',
                'Tool calling',
                'Salidas estructuradas',
                'Guardrails deterministas',
                'Evaluación con corpus de prueba',
                'Métricas de tokens, latencia y costo',
                'Revisión agéntica',
                'Validación con pruebas e invariantes',
                'Decisión final humana'
            ],
            title: 'Prácticas'
        }]
    },
    sections: [{
        Body: (): ReactElement => (
            <p>
                En Visto Bueno integré APIs de modelos de lenguaje e implementé{' '}
                <Link to='/proyectos/visto-bueno/ia-en-produccion/#controles-y-revision-humana'>agentes con herramientas del dominio</Link>
                {' '}
                para consultar personas, propiedades y expedientes.
            </p>
        ),
        slug: 'agentes-e-integracion-de-modelos',
        title: 'Agentes e integración de modelos'
    }, {
        Body: (): ReactElement => (
            <p>
                Los <Link to='/proyectos/visto-bueno/ia-en-produccion/#donde-interviene'>pipelines de extracción documental</Link>{' '}
                clasifican DNI, recibos y facturas y devuelven datos estructurados que distinguen lo observado de lo inferido.
            </p>
        ),
        slug: 'extraccion-multimodal',
        title: 'Extracción multimodal'
    }, {
        Body: (): ReactElement => (
            <p>
                En Visto Bueno combiné un{' '}
                <Link to='/proyectos/visto-bueno/ia-en-produccion/#evaluacion-y-operacion'>
                    corpus de evaluación y validaciones deterministas
                </Link>{' '}
                con revisión humana y métricas de tokens, latencia y costo.
            </p>
        ),
        slug: 'evaluacion-y-confiabilidad',
        title: 'Evaluación y confiabilidad'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    En DevFlow definí un{' '}
                    <Link to='/proyectos/devflow/'>proceso guiado por especificaciones, con revisión independiente</Link>{' '}
                    y verificación antes de confirmar los cambios.
                </p>
                <p>
                    En Wepa diseñé <Link to='/trayectoria/itti-wepa/revision-agentica/'>pipelines de revisión agéntica</Link>{' '}
                    que contrastaban el ticket, el pull request y los cambios de código.
                </p>
            </>
        ),
        slug: 'ia-en-el-desarrollo',
        title: 'IA en el desarrollo'
    }],
    slug: 'ia',
    summary: 'Integro modelos en productos en producción y diseño formas de usar agentes durante el desarrollo de software.',
    title: 'IA'
};
