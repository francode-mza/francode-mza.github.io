import { VISTO_BUENO_CASE_FILE_DIAGRAM } from '@features/projects/ui/content/diagrams/visto-bueno/expediente';
import type { ProjectSectionEntry } from '@features/projects/ui/content/ProjectEntry';
import { Diagram } from '@shared/ui/Diagram';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const EXPEDIENTE: ProjectSectionEntry = {
    Body: (): ReactElement => (
        <>
            <h2>De la carga a la evaluación</h2>
            <ol>
                <li>
                    <strong>Recepción.</strong>{' '}
                    El postulante o garante usa el enlace del expediente desde el celular, sin crear una cuenta. El sistema conserva el
                    documento original y descarta los archivos repetidos.
                </li>
                <li>
                    <strong>Asignación.</strong>{' '}
                    Un agente clasifica el archivo, extrae evidencia y consulta las personas del expediente en modo de sólo lectura. Propone
                    a quién corresponde. El operador confirma a la persona y su rol.
                </li>
                <li>
                    <strong>Evaluación.</strong>{' '}
                    La extracción mediante OCR describe el contenido. Un evaluador en código decide si el documento sirve con criterios como
                    su tipo, el titular y el DNI. Cuando los identificadores no alcanzan, puede usar una comparación de nombres asistida por
                    IA.
                </li>
                <li>
                    <strong>Resultado.</strong>{' '}
                    Los documentos aceptados aportan datos de personas, domicilio y empleo, cada uno con su origen. Si hay una observación,
                    se vuelve a pedir el documento por el enlace.
                </li>
            </ol>
            <Diagram definition={VISTO_BUENO_CASE_FILE_DIAGRAM} />
            <h2>Ejemplo ficticio · Una carpeta con dos documentos</h2>
            <p>
                Ana postula a un alquiler y Martín participa como garante. Ana envía un DNI legible. El sistema propone asociarlo con ella y
                el operador confirma esa asignación. Si el documento supera la evaluación, sus datos quedan junto a la referencia al
                original. Martín sube una foto en la que su recibo quedó cortado. Si se observa el documento, le piden otra foto por el
                enlace.
            </p>
            <p>
                Al{' '}
                <Link to='/proyectos/visto-bueno/contratos/'>preparar el contrato</Link>, el sistema parte de los datos que quedaron fijados
                para ese caso. Las{' '}
                <Link to='/proyectos/visto-bueno/arquitectura/#fotos-versionadas-entre-contextos'>fotos versionadas</Link>{' '}
                conservan esos datos cuando cambia la información de una persona o propiedad.
            </p>
        </>
    ),
    slug: 'expediente',
    summary: 'Cómo se reúnen y evalúan los documentos de postulantes y garantes, con evidencia del origen de cada dato.',
    title: 'Expediente'
};
