import type { ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import type { ReactElement } from 'react';

export const SITRACK: ExperienceEntry = {
    contributions: [{
        Body: (): ReactElement => (
            <>
                <p>
                    La solución era un monolito en 8 instancias físicas on-premise adonde llegaba, en tiempo real, la información de toda la
                    flota. Si en una zona se cortaba internet, una flota completa guardaba sus tramas y, al volver la conexión, cientos o
                    miles de camiones reportaban juntos: la cola de entrada colapsaba y se perdían transacciones.
                </p>
                <p>
                    Mi manager decidió desviar el tráfico HTTP, alrededor del 20 %, hacia un servicio especializado. Diseñé ese servicio en
                    Java 8 como una API REST con patrón outbox sobre una base MySQL propia: recibía los eventos, los guardaba en el outbox y
                    se los informaba de manera asíncrona a los controllers on-premise.
                </p>
                <p>
                    También fueron míos los contratos, la normalización, los reintentos exponenciales, la autenticación y la validación. El
                    servicio funcionaba como buffer: redujimos un 80 % la pérdida de transacciones ante las caídas masivas y un 100 % en el
                    día a día.
                </p>
            </>
        ),
        slug: 'buffer-de-eventos',
        summary:
            'Una API con patrón outbox para el tráfico de la flota: un 80 % menos de tramas perdidas en caídas masivas y ninguna en el día a día.',
        title: 'Un buffer para no perder tramas'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    Cuando un modelo de dispositivo dejaba de reportar, o reportaba y rechazábamos sus tramas, podían pasar horas hasta que
                    nos dábamos cuenta, y cada integración obligaba a monitorear constantemente.
                </p>
                <p>
                    Por iniciativa propia propuse, diseñé e implementé un job en Java con el scheduler de Spring que consultaba
                    periódicamente el historial de dispositivos, por modelo, ordenado por la última vez que uno había reportado con éxito.
                </p>
                <p>Con esa alerta, el equipo pasó a ser proactivo y a hacer cambios sin quedarse pendiente.</p>
            </>
        ),
        slug: 'alerta-de-modelos',
        summary:
            'Un job, por iniciativa propia, que avisa cuando un modelo de dispositivo deja de reportar: el equipo pasó a ser proactivo.',
        title: 'Alerta de modelos que dejan de reportar'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    Integré nuevos dispositivos de rastreo satelital a la plataforma, en Java 6 y sobre un framework de integración
                    existente: relevaba qué información y qué eventos emitía cada dispositivo y la normalizaba a lo que esperaba la
                    plataforma.
                </p>
                <p>
                    La metodología era TDD: traducía la documentación a tests con JUnit y Mockito y después desarrollaba el parseo de las
                    tramas, que llegaban en múltiples formatos. Era un trabajo multidisciplinario, con ingeniería electrónica y con I+D;
                    muchas veces no teníamos manuales e íbamos deduciendo.
                </p>
                <ul>
                    <li>
                        <strong>Transporte seguro de carga</strong>: el protocolo V3 de un dispositivo con sensores en todas las puertas.
                        Definí cómo extender el framework, que solo soportaba eventos de movimiento.
                    </li>
                    <li>
                        <strong>Control de combustible</strong>: la interpretación de las tramas de la computadora de los camiones y de los
                        sensores de salida, para comparar el consumo real con el combustible que llegaba a destino.
                    </li>
                    <li>
                        <strong>Seguridad en la conducción</strong>: junto con un ingeniero senior de hardware, la integración de una cámara
                        que detectaba comportamientos riesgosos del conductor, probada en campo.
                    </li>
                </ul>
                <p>Las integraciones llegaban a producción rápido: un dispositivo podía estar en la calle a la semana siguiente.</p>
            </>
        ),
        slug: 'integracion-de-dispositivos',
        summary:
            'Dispositivos, sensores de puertas, tramas de la computadora del camión y una cámara de conducción, integrados con TDD y en producción.',
        title: 'Integración de dispositivos con TDD'
    }],
    end: '2020-06',
    organization: 'Sitrack',
    role: 'Ssr Java Developer',
    slug: 'sitrack',
    start: '2019-10',
    summary:
        'Rastreo satelital para transporte seguro de carga, control de combustible y seguridad en la conducción, en un equipo distribuido internacionalmente.'
};
