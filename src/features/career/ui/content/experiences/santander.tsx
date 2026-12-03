import type { ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import type { ReactElement } from 'react';

export const SANTANDER: ExperienceEntry = {
    contributions: [{
        Body: (): ReactElement => (
            <>
                <p>
                    Cuando asumí el equipo, éramos a nivel mundial el equipo de Banco Santander con más incidentes y con las peores métricas
                    de tiempos de respuesta: la célula se había disuelto y se habían acumulado seis meses de incidentes, sin documentación
                    ni personas que supieran cómo se resolvían.
                </p>
                <p>
                    Recibí una lista de unos 250 incidentes, los clasifiqué, los agrupé por causa, los prioricé y definí cómo solucionarlos
                    sin tocar el código: en algunos casos cambiamos flujos del frontend; en otros modificamos a mano operaciones y valores a
                    partir de los logs de los servidores.
                </p>
                <p>
                    Entrené al equipo, hice manuales y un documento para la primera línea de soporte con el que evitamos que el 60 % de los
                    problemas llegara a ingeniería. Con las mejoras en el frontend redujimos los incidentes un 90 % en seis o siete meses,
                    en simultáneo con la modernización.
                </p>
            </>
        ),
        slug: 'reduccion-de-incidentes',
        summary: 'Unos 250 incidentes resueltos sin tocar el código: el 60 % dejó de llegar a ingeniería y los incidentes bajaron un 90 %.',
        title: 'Del equipo con más incidentes a un 90 % menos'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    Solo, como primer integrante del equipo, durante unos 3 meses analicé el backend de Río Pagos Interactivos: un monolito
                    Java 6 on-premise, sin mantenedores activos, cuyo código no podía ejecutar, solo leer.
                </p>
                <p>
                    Mediante depuración manual e ingeniería inversa reconstruí los flujos transaccionales, identifiqué dependencias, detecté
                    los puntos críticos de la operatoria y documenté los flujos importantes. Ese análisis nos permitió empezar con un
                    roadmap.
                </p>
                <p>
                    Después formé al equipo que se sumó: durante 2 o 3 meses hice el onboarding de los líderes y de los tres desarrolladores
                    que entraron, y seguí siendo el referente técnico del equipo.
                </p>
            </>
        ),
        slug: 'relevamiento-del-legacy',
        summary:
            'Tres meses de ingeniería inversa sobre un monolito que no se podía ejecutar, y el onboarding del equipo que se sumó después.',
        title: 'Relevamiento de un sistema legacy crítico'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    Definí una estrategia de modernización progresiva hacia Kotlin, Spring Boot y MongoDB, priorizando componentes según
                    criticidad, riesgos operativos y necesidades del negocio. Como no había product owner, iba directo a los referentes de
                    negocio del canal de empresas para relevar sus necesidades.
                </p>
                <p>
                    El primer problema era mantener actualizados a mano los facturadores disponibles. Como no podíamos tocar el código del
                    monolito pero sí escribir en su base Oracle, diseñé un mecanismo que tomaba los facturadores que proveía el equipo de
                    pago de servicios de personas y los llevaba a nuestro sistema por fuera de su flujo.
                </p>
                <p>
                    Elegí las tecnologías, lo validé con el Expert, diseñé las suites de pruebas con 90 % de cobertura y coordiné la
                    implementación con el resto del equipo, con bastante mentoría en Kotlin, NoSQL y pruebas. Los facturadores pasaron a
                    actualizarse automáticamente y con mayor periodicidad.
                </p>
            </>
        ),
        slug: 'facturadores-automaticos',
        summary:
            'Modernización hacia Kotlin, Spring Boot y MongoDB, empezando por actualizar los facturadores automáticamente sin tocar el monolito.',
        title: 'Facturadores actualizados automáticamente'
    }],
    end: '2022-06',
    organization: 'Santander Tecnología',
    role: 'SSr+ Software Engineer y referente técnico',
    slug: 'santander',
    start: '2021-07',
    summary:
        'Modernización de Río Pagos Interactivos, el backend de pagos del canal de empresas: un monolito Java 6 on-premise, en trabajo remoto.'
};
