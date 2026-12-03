import type { ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import type { ReactElement } from 'react';

export const TRIUNFO_SEGUROS: ExperienceEntry = {
    contributions: [{
        Body: (): ReactElement => (
            <>
                <p>
                    La normativa exigía evaluar toda operación de posible lavado de dinero. Junto con la responsable del riesgo de lavado de
                    la institución analicé la normativa de la UIF, y diseñé e implementé en GeneXus una matriz de riesgo que indicaba, ante
                    cada operación, la probabilidad de que implicara un riesgo de lavado y el impacto que tendría.
                </p>
                <p>
                    Los factores y su ponderación venían de la normativa; yo definí cómo se implementaba, el proceso, el modelo de datos y
                    qué se podía paralelizar.
                </p>
                <p>
                    La matriz corría en tiempo real con cada operación nueva, y también la ejecutamos sobre la base DB2 existente para
                    conocer el riesgo de cada perfil de cliente y actuar de forma proactiva. Llegó a producción y se usó como referencia
                    mientras estuve en la empresa.
                </p>
            </>
        ),
        slug: 'matriz-de-riesgo-de-lavado',
        summary:
            'Una matriz de riesgo de lavado de dinero según la normativa de la UIF, en tiempo real con cada operación y sobre toda la cartera.',
        title: 'Matriz de riesgo de lavado de dinero'
    }, {
        slug: 'envio-masivo-de-emails',
        summary: 'Sistema de envío masivo de emails para cientos de miles de pólizas, tras analizar proveedores, y la póliza electrónica.',
        title: 'Envío masivo y póliza electrónica'
    }],
    end: '2019-09',
    organization: 'Triunfo Seguros',
    role: 'Analista Desarrollador Web',
    slug: 'triunfo-seguros',
    start: '2018-08',
    summary: 'TriunfoNet, el back office que la aseguradora proveía a sus productores, desarrollado en GeneXus sobre DB2.'
};
