import { VISTO_BUENO_ARCHITECTURE_DIAGRAM } from '@features/projects/ui/content/diagrams/visto-bueno/arquitectura';
import { VISTO_BUENO_CASE_SECTIONS_DIAGRAM } from '@features/projects/ui/content/diagrams/visto-bueno/secciones-del-expediente';
import type { ProjectSectionEntry } from '@features/projects/ui/content/ProjectEntry';
import { Diagram } from '@shared/ui/Diagram';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const ARQUITECTURA: ProjectSectionEntry = {
    Body: (): ReactElement => (
        <>
            <h2 id='el-monolito-modular'>El monolito modular</h2>
            <p>
                Visto Bueno corre como una sola aplicación Spring Boot con 25 módulos Maven separados físicamente. Cada módulo de negocio
                tiene un contexto acotado. La separación se hace explícita en los puertos de acceso, las fronteras de datos y las pruebas de
                dependencias.
            </p>
            <p>
                Los tres frontends tienen entradas propias. El backoffice consume un BFF que define los contratos de pantalla y delega las
                operaciones por puertos. La carpeta del inquilino y el sitio público de avisos tienen su propia API y cadena de seguridad.
                La persistencia y las reglas viven en los módulos dueños.
            </p>
            <Diagram definition={VISTO_BUENO_ARCHITECTURE_DIAGRAM} />
            <ul>
                <li>
                    <strong>Datos por contexto.</strong>{' '}
                    PostgreSQL usa un esquema por contexto. Las claves foráneas se limitan al esquema propio. Las referencias entre
                    contextos son IDs opacos. El tenant forma parte del predicado base de las consultas. Los archivos se guardan en un
                    bucket por contexto con el hash del original.
                </li>
                <li>
                    <strong>Integraciones por puerto.</strong>{' '}
                    Cada proveedor queda detrás de un adaptador. Los modelos se cambian por configuración y la verificación externa puede
                    reutilizar consultas vigentes de un almacén inmutable. El correo, el acceso social, las direcciones, la protección
                    contra bots y el monitoreo siguen el mismo patrón. Las llamadas externas se ejecutan fuera de las transacciones, con
                    timeouts y reintentos clasificados. El trabajo diferido usa colas durables con lease.
                </li>
                <li>
                    <strong>Ensamblado.</strong>{' '}
                    Un módulo arma la aplicación, gestiona migraciones y traduce datos entre contextos mediante capas anticorrupción. Los
                    módulos se comunican dentro de la aplicación con contratos serializables. El sitio público de avisos, que sólo depende
                    del núcleo compartido, sería el primer candidato a separarse si hiciera falta desplegarlo como servicio.
                </li>
            </ul>
            <h2 id='fotos-versionadas-entre-contextos'>Fotos versionadas entre contextos</h2>
            <p>
                El expediente guarda cuatro secciones versionadas a las que se agregan nuevas entradas. Cada contexto escribe lo que le
                corresponde por el caso de uso del expediente. La etapa siguiente lee esa versión de los datos. La existencia de las
                secciones permite derivar el estado del caso.
            </p>
            <table>
                <caption>Versiones de los datos a lo largo del expediente</caption>
                <thead>
                    <tr>
                        <th scope='col'>Sección</th>
                        <th scope='col'>Qué deja registrado</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th scope='row'>Entrada de la propiedad</th>
                        <td>Los datos de la propiedad al iniciar el caso.</td>
                    </tr>
                    <tr>
                        <th scope='row'>Participantes</th>
                        <td>Las personas, sus roles y la versión y el estado de su documentación.</td>
                    </tr>
                    <tr>
                        <th scope='row'>Contexto contractual</th>
                        <td>Los datos que usó el motor para preparar el contrato.</td>
                    </tr>
                    <tr>
                        <th scope='row'>Contrato emitido</th>
                        <td>La revisión exacta que se publicó. Se escribe en la misma transacción que el contexto contractual.</td>
                    </tr>
                </tbody>
            </table>
            <Diagram definition={VISTO_BUENO_CASE_SECTIONS_DIAGRAM} />
            <p>
                El <Link to='/proyectos/visto-bueno/contratos/#generar-el-contrato-de-un-alquiler'>motor de contratos</Link>{' '}
                lee las fotos de la propiedad y de los participantes y las traduce a sus propios tipos con un mapper de frontera. El
                contrato emitido conserva esos datos aunque la persona o la propiedad cambien después.
            </p>
            <h2>DDD y arquitectura hexagonal</h2>
            <p>
                Dentro de un contexto, la solicitud recorre el controlador, la frontera de entrada, el caso de uso, el puerto y el
                adaptador. La aplicación orquesta y define los puertos. La infraestructura los implementa con JPA y Querydsl, clientes HTTP
                o almacenamiento, y traduce las entidades de persistencia a tipos de dominio.
            </p>
            <p>
                El dominio usa records inmutables y objetos de valor que validan sus invariantes al construirse. Se mantiene independiente
                de Spring, JPA, Jackson y HTTP. Cada caso de uso se expone con una interfaz y un único{' '}
                <code>execute</code>. Los vocabularios cerrados pertenecen a su contexto y se guardan como texto con una restricción{' '}
                <code>CHECK</code>. Los únicos vocabularios compartidos son la moneda y el ciclo de vida de un documento.
            </p>
            <p>
                Cuando un contexto consume a otro, la integración pasa por un único archivo adaptador. Hay pruebas que fallan si aparece un
                segundo punto de acceso o si un módulo aislado incorpora una dependencia nueva.
            </p>
            <h2 id='stack'>Stack</h2>
            <p>
                Java, Spring Boot y PostgreSQL en el backend. React, TypeScript y Next.js en los frontends. El monorepo usa Maven, Docker y
                GitHub Actions.
            </p>
        </>
    ),
    slug: 'arquitectura',
    summary: 'Cómo se conectan los tres frontends al monolito modular y cómo se mantienen las fronteras de código y datos entre contextos.',
    title: 'Arquitectura'
};
