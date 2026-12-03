import type { ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import type { ReactElement } from 'react';

export const ITTI_MONCHIS: ExperienceEntry = {
    contributions: [{
        Body: (): ReactElement => (
            <>
                <p>
                    Diseñé e implementé el servicio de facturación electrónica que habilitó la facturación a los consumidores finales del
                    marketplace; hasta entonces, operaciones facturaba a mano y solo a los restaurantes.
                </p>
                <p>
                    El equipo tenía Product Owner, pero facturación requería una dedicación para la que no tenía tiempo, así que hice yo el
                    trabajo de producto: relevé el proceso manual con operaciones, con contabilidad y con el equipo de Factury, la
                    plataforma de facturación electrónica integrada al SIFEN de Paraguay; prioricé las funciones, armé el roadmap y conseguí
                    los datos de prueba, porque la documentación era muy ambigua.
                </p>
                <p>
                    Por decisión mía implementé el patrón outbox: desacoplé la recepción del evento que pedía facturar cada pedido de su
                    procesamiento, que por requerimiento de negocio debía esperar una hora, el plazo para que el usuario pudiera reclamar.
                    Diseñé la comunicación con Factury por lotes con scheduled jobs y asumí solo el ciclo completo, hasta entregar el módulo
                    listo para integrar.
                </p>
                <p>El servicio también quedó disponible para facturar a los restaurantes, y el equipo de vendors lo heredó.</p>
                <h2>Stack</h2>
                <p>
                    Java 21 con Spring Boot, Spring Data y Spring Security, PostgreSQL con Flyway, sobre AWS, donde diseñé la arquitectura y
                    creé los recursos, con nullplatform para el despliegue; pruebas con JUnit y Mockito, con 80 % de cobertura.
                </p>
            </>
        ),
        slug: 'facturacion-electronica',
        summary:
            'Un microservicio que habilitó facturar a los consumidores finales del marketplace, del relevamiento de producto a la integración con Factury.',
        title: 'Facturación electrónica a consumidores'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    Smart Venues fue una POC de Monchis para un estadio donde el acceso a internet no estaba garantizado. Diseñé junto con
                    producto y mobile el flujo óptimo de datos y la experiencia del usuario en un entorno de conectividad limitada.
                </p>
                <p>
                    Desarrollé la solución con ownership end-to-end del backend en Node.js sobre Lambda, coordinando con el Product Owner y
                    el Mobile Developer, y la operé durante el evento siguiendo las métricas en un tablero que habíamos hecho.
                </p>
                <p>El MVP fue exitoso: otro equipo tomó después el desarrollo completo.</p>
            </>
        ),
        slug: 'smart-venues',
        summary:
            'Backend serverless para un estadio sin conectividad garantizada, operado durante el evento: el MVP fue exitoso y otro equipo lo continuó.',
        title: 'Smart Venues: un estadio sin conexión'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    En el servicio de apuestas creé una capa de validación para prevenir fraudes: un interceptor que, antes de cualquier
                    ejecución, consultaba un servicio antisobornos del banco y permitía o no la operación. Lo diseñé con una caché sin
                    refresco que funcionaba como blacklist para las personas en estado irrecuperable.
                </p>
                <p>
                    Además migré el servicio a la nueva versión de la API del proveedor, con responsabilidad íntegra desde la comunicación
                    con el proveedor hasta la puesta en producción y el monitoreo de los resultados. Corría en Node.js sobre Lambda, con
                    PostgreSQL.
                </p>
            </>
        ),
        slug: 'validacion-antifraude',
        summary:
            'Un interceptor que consulta un servicio antisobornos antes de cada operación, y la migración a la nueva API del proveedor.',
        title: 'Validación antifraude en apuestas'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    Integré el servicio Routes de GCP para informar con precisión la distancia entre el usuario y los locales y estimar el
                    recorrido real del rider según su medio de transporte, reemplazando la ruta que antes se generaba geométricamente.
                </p>
                <p>
                    Diseñé mecanismos de persistencia para reducir las llamadas a la API de Google. El rider recibió un camino óptimo sin
                    necesitar otra aplicación de GPS, y el usuario del marketplace pudo seguir mejor dónde estaba su pedido.
                </p>
            </>
        ),
        slug: 'rutas-reales',
        summary: 'Distancias y recorridos reales del rider con Routes de GCP, con persistencia para reducir las llamadas a la API.',
        title: 'Rutas reales con Routes de GCP'
    }],
    end: '2025-05',
    organization: 'ITTI Digital · Monchis',
    role: 'Senior Backend Engineer',
    slug: 'itti-monchis',
    start: '2024-07',
    summary:
        'Backend del marketplace de Monchis, plataforma de delivery serverless con más de 200 funciones Lambda, en un equipo distribuido internacionalmente.'
};
