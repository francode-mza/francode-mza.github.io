import type { ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import type { ReactElement } from 'react';

export const ALMUNDO: ExperienceEntry = {
    contributions: [{
        Body: (): ReactElement => (
            <>
                <p>
                    Diseñé e implementé desde el inicio API Contacts, una aplicación que integra, valida y da valor de negocio a los datos
                    de contacto de los clientes, distribuidos en las distintas plataformas de la empresa.
                </p>
                <p>
                    Obtuve información de personas de distintas APIs internas, la normalicé y la vinculé por temperatura, marcando cada
                    vínculo como seguro o probable, para darle herramientas a la gente de ventas.
                </p>
                <p>
                    Diseñé el modelo de datos NoSQL y la API REST, en Java 11 con Spring Boot y Lombok, desarrollé los scripts de migración
                    de datos y escribí las pruebas con 90 % de cobertura. Como junior avanzado, el equipo revisaba mi trabajo. Llegó a
                    producción en plena pandemia.
                </p>
            </>
        ),
        slug: 'api-contacts',
        summary: 'Una API que integra y vincula los datos de contacto de los clientes dispersos en las plataformas de la empresa.',
        title: 'API Contacts'
    }, {
        slug: 'api-assisted-sales',
        summary:
            'El backend de venta asistida, rehecho con el equipo como microservicio con arquitectura hexagonal e integraciones por SQS.',
        title: 'API Assisted Sales'
    }],
    end: '2021-07',
    organization: 'Almundo',
    role: 'Jr+ Backend Software Engineer',
    slug: 'almundo',
    start: '2020-06',
    summary: 'Microservicios en la nube para las plataformas de clientes, venta asistida y posventa de una empresa de turismo.'
};
