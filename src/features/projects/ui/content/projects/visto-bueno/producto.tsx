import type { ProjectSectionEntry } from '@features/projects/ui/content/ProjectEntry';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

export const PRODUCTO: ProjectSectionEntry = {
    Body: (): ReactElement => (
        <>
            <h2 id='ecosistema'>Un núcleo, cuatro actores</h2>
            <p>
                El núcleo organiza la documentación del postulante y sus garantes, lee los comprobantes y contrasta la identidad y los
                antecedentes con sus fuentes. Conserva el origen y la fecha de cada dato y acota quién puede ver la carpeta. Esa evidencia
                alimenta el Visto, un informe por persona que sirve para que quien evalúa la operación pueda decidir.
            </p>
            <p>
                Cuando una inmobiliaria incorpora la carpeta, Visto Bueno la vincula con la propiedad y con las condiciones de la
                publicación en un{' '}
                <Link to='/proyectos/visto-bueno/expediente/'>expediente de alquiler</Link>. El mismo expediente aporta los datos para
                preparar el contrato con el modelo de la inmobiliaria.
            </p>
            <p>
                El <a href='https://vistobueno.tech/'>ecosistema de Visto Bueno</a> conecta cuatro experiencias alrededor de ese núcleo.
            </p>
            <h3 id='inmobiliarias'>
                <a href='https://inmobiliarias.vistobueno.tech/'>Inmobiliarias</a>
            </h3>
            <p>
                La inmobiliaria incorpora una carpeta compartida o abre un expediente y pide la documentación por enlace. En el backoffice
                revisa los documentos, consulta el Visto de cada participante y prepara el contrato con los datos del mismo caso.
            </p>
            <h3 id='inquilinos'>
                <a href='https://alquilar.vistobueno.tech/'>Inquilinos</a>
            </h3>
            <p>
                Quien busca alquilar prepara desde el celular la carpeta de su grupo, con sus documentos y los de sus garantes. Visto Bueno
                le muestra qué completó y qué le falta. Cuando encuentra un aviso, puede presentar la carpeta a la inmobiliaria con un
                enlace y una clave.
            </p>
            <h3 id='propietarios'>
                <a href='https://propietarios.vistobueno.tech/'>Propietarios</a>
            </h3>
            <p>
                Para quien alquila en forma directa, Visto Bueno prepara un cartel con un QR para la propiedad. El interesado lo escanea y
                arma su carpeta en Inquilinos. El propietario recibe por WhatsApp un Visto por cada postulante y garante, y decide a quién
                alquilarle.
            </p>
            <h3 id='portales'>
                <a href='https://portales.vistobueno.tech/'>Portales</a>
            </h3>
            <p>
                La integración propuesta agrega al aviso un enlace para postularse con Visto Bueno. La persona prepara su carpeta con el
                aviso como referencia y se la presenta a la inmobiliaria. El portal conserva el canal de contacto del aviso y la
                documentación se comparte con la inmobiliaria a la que el postulante presenta su carpeta.
            </p>
            <h2 id='descubrimiento-y-validacion'>Qué aprendí en la beta</h2>
            <p>
                En Visto Bueno pasé de priorizar la generación del contrato a priorizar la preparación del expediente. En las conversaciones
                con inmobiliarias e inquilinos apareció antes otro problema. Los postulantes tenían que reunir documentación y las
                inmobiliarias necesitaban un modo de ordenar y evaluar lo recibido para avanzar con el alquiler.
            </p>
            <p>
                Contrasté la propuesta con un grupo de 10 inmobiliarias y agentes inmobiliarios, y también conversé con inquilinos. Hice
                tres demos guiadas que tuvieron recepción favorable. Las conversaciones me sirvieron para reorientar la propuesta hacia
                conectar inmobiliarias con interesados que ya habían preparado su carpeta.
            </p>
            <p>
                La privacidad de la documentación fue parte de esa decisión. Priorizé una carpeta del inquilino con niveles de permisos para
                que compartir documentación formara parte del flujo del producto.
            </p>
            <h2 id='experiencias'>Cómo se tradujo en la experiencia</h2>
            <p>
                Diseñé e implementé la experiencia de los flujos de negocio, desde la revisión en el backoffice hasta la carga de fotos por
                enlace y una calculadora pública de alquiler que se podía usar sin crear una cuenta. También definí la propuesta de valor,
                los contenidos y las llamadas a la acción de las páginas de los cuatro actores.
            </p>
            <p>
                <Link to='/proyectos/visto-bueno/arquitectura/'>Ver cómo se organiza el núcleo en la arquitectura</Link>
            </p>
        </>
    ),
    slug: 'producto',
    summary: 'Un núcleo para preparar alquileres y cuatro experiencias para inmobiliarias, inquilinos, propietarios y portales.',
    title: 'Producto'
};
