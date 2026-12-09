import { VISTO_BUENO_CONTRACT_INSTANCE_DIAGRAM } from '@features/projects/ui/content/diagrams/visto-bueno/instancia-del-contrato';
import { VISTO_BUENO_CONTRACT_MODEL_DIAGRAM } from '@features/projects/ui/content/diagrams/visto-bueno/modelo-de-contrato';
import type { ProjectSectionEntry } from '@features/projects/ui/content/ProjectEntry';
import { Diagram } from '@shared/ui/Diagram';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const CONTRATOS: ProjectSectionEntry = {
    Body: (): ReactElement => (
        <>
            <h2>Preparar el modelo de la inmobiliaria</h2>
            <p>
                La lectura del Word conserva el origen de cada fragmento de texto y guarda el documento original con su hash. Un modelo de
                IA separa preámbulo, cláusulas y cierre. El código comprueba cada cita contra el original y reintenta la segmentación con el
                detalle del error cuando corresponde. Una persona revisa y aprueba la división.
            </p>
            <p>
                El sistema detecta las variables por cláusula y comprueba que al sustituirlas se reproduce el texto fuente. Un asistente
                propone vínculos entre las variables y los datos del catálogo que puede ofrecer el expediente. El operador confirma esos
                vínculos y un compilador determinista produce el modelo parametrizado.
            </p>
            <Diagram definition={VISTO_BUENO_CONTRACT_MODEL_DIAGRAM} />
            <h2 id='generar-el-contrato-de-un-alquiler'>Generar el contrato de un alquiler</h2>
            <p>
                Con el expediente fijado, el operador elige un modelo de la inmobiliaria. El código distingue las variables que salen de los
                datos del caso, las de valor fijo y las pendientes. Para estas últimas, la IA puede proponer un valor respaldado por
                evidencia del expediente. El operador lo confirma o lo corrige. Los vínculos confirmados se pueden aplicar en expedientes
                siguientes.
            </p>
            <p>
                El control de viabilidad comprueba que estén los datos requeridos. El render toma los valores resueltos y compone el texto
                con código para dejar el contrato del expediente listo para revisar.
            </p>
            <Diagram definition={VISTO_BUENO_CONTRACT_INSTANCE_DIAGRAM} />
            <h2>Ejemplo ficticio · El domicilio del postulante</h2>
            <p>
                La inmobiliaria usa un modelo que pide el domicilio del postulante. Si el operador ya confirmó que esa variable toma el
                domicilio documentado en el expediente, el caso de Ana puede usar ese vínculo. Si queda un campo pendiente y hay evidencia
                suficiente, la IA puede proponer un valor para que el operador lo revise. El render completa la variable una vez resuelta.
            </p>
            <p>
                <Link to='/proyectos/visto-bueno/ia-en-produccion/#controles-y-revision-humana'>
                    Ver cómo se validan las propuestas de IA
                </Link>
            </p>
        </>
    ),
    slug: 'contratos',
    summary:
        'Cómo se convierte el Word de una inmobiliaria en un modelo reutilizable y se completa con los datos del expediente de cada alquiler.',
    title: 'Contratos'
};
