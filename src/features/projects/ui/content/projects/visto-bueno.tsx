import { ProjectSectionIndex } from '@features/projects/ui/components/ProjectSectionIndex';
import type { ProjectEntry, ProjectSectionEntry } from '@features/projects/ui/content/ProjectEntry';
import { ARQUITECTURA } from '@features/projects/ui/content/projects/visto-bueno/arquitectura';
import { CONTRATOS } from '@features/projects/ui/content/projects/visto-bueno/contratos';
import { EXPEDIENTE } from '@features/projects/ui/content/projects/visto-bueno/expediente';
import { IA_EN_PRODUCCION } from '@features/projects/ui/content/projects/visto-bueno/ia-en-produccion';
import { PRODUCTO } from '@features/projects/ui/content/projects/visto-bueno/producto';
import { projectPath, projectSectionPath } from '@features/projects/ui/routes/projectPaths';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

const SLUG: string = 'visto-bueno';

const SECTIONS: readonly ProjectSectionEntry[] = [PRODUCTO, EXPEDIENTE, CONTRATOS, IA_EN_PRODUCCION, ARQUITECTURA];

export const VISTO_BUENO: ProjectEntry = {
    Body: (): ReactElement => (
        <>
            <p>
                Lo dirijo desde julio de 2026 como CEO y responsable de producto e IA. Diseñé la experiencia y llevo el desarrollo full
                stack, desde el backoffice y la carpeta del inquilino hasta los agentes que procesan documentos y la arquitectura que los
                conecta.
            </p>
            <h2>El recorrido de un alquiler</h2>
            <p>
                Una publicación da inicio al expediente. El postulante y sus garantes envían documentos por un enlace. El operador revisa lo
                recibido y resuelve las observaciones. Con los datos del expediente y un modelo de la inmobiliaria, el sistema arma un
                contrato listo para revisar.
            </p>
            <p>
                <Link to={projectSectionPath(SLUG, EXPEDIENTE.slug)}>Ver cómo se prepara el expediente</Link>
            </p>
            <ProjectSectionIndex projectSlug={SLUG} sections={SECTIONS} />
            <h2 id='como-se-construye'>Cómo se construye</h2>
            <p>
                Desarrollo Visto Bueno con{' '}
                <Link to={projectPath('devflow')}>DevFlow</Link>, un método que parte de una especificación y usa agentes para implementar y
                revisar. Cada ítem recorre una revisión independiente de la especificación, una implementación, pruebas declaradas y una
                revisión de código antes del commit. El método deja registro de las verificaciones y decisiones de cada paso.
            </p>
        </>
    ),
    kind: 'product',
    sections: SECTIONS,
    slug: SLUG,
    summary:
        'Producto PropTech en beta cerrada que reúne la documentación de postulantes y garantes para que la inmobiliaria la evalúe y prepare el contrato.',
    title: 'Visto Bueno',
    vertical: 'PropTech'
};
