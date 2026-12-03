import type { ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import type { ReactElement } from 'react';

export const SLINGR: ExperienceEntry = {
    contributions: [{
        Body: (): ReactElement => (
            <>
                <p>
                    Lideré, diseñé de principio a fin, implementé y validé la inclusión de packages en la plataforma, junto con un
                    desarrollador backend semi senior y un desarrollador frontend: librerías que podían añadirse a los diagramas de flujo y
                    le daban al usuario la posibilidad de empaquetar funciones JavaScript, donde antes debía escribir scripts en
                    pseudocódigo.
                </p>
                <p>
                    Actualicé el motor de JavaScript del backend a Rhino para soportar ES6 e hice pruebas de regresión sobre toda la
                    plataforma. Diseñé cómo se generaban y se inyectaban los contextos enriquecidos con los packages, y programé en Java la
                    generación de código JavaScript reutilizable, para que las librerías pudieran invocarse entre ellas y versionarse.
                </p>
                <p>
                    Coordiné con la célula de Integraciones y con DevOps la puesta en producción, y seguí su funcionamiento en operación. Lo
                    hice con ingeniería inversa y depuración, sin documentación del código.
                </p>
                <p>
                    Con los packages, los fragmentos de código dispersos quedaron agrupados en librerías: sumamos a una plataforma low-code
                    uno de los fundamentos del desarrollo de software, la abstracción en librerías.
                </p>
            </>
        ),
        slug: 'packages',
        summary:
            'Librerías JavaScript reutilizables dentro de los flujos de la plataforma, diseñadas de punta a punta, con el motor actualizado a Rhino.',
        title: 'Packages: librerías en una plataforma low-code'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    Retomé la escritura de código a partir de diagramas de flujo, un desarrollo que había quedado abandonado y sin
                    documentar; la dirigí y la comprobé como referente, y desarrollé cerca del 50 % de la iniciativa.
                </p>
                <p>
                    Analicé cómo se comunicaba con el frontend, coordiné mejoras con un desarrollador frontend, cambié algunos fundamentos y
                    terminé de programar en Java con Spring la generación de código JavaScript a partir del gráfico que llegaba en JSON.
                </p>
                <p>
                    Validamos el producto con entrevistas a usuarios de la plataforma, y con esa información prioricé qué features
                    implementar, cuáles no y en qué orden.
                </p>
            </>
        ),
        slug: 'diagramas-de-flujo',
        summary:
            'Una funcionalidad abandonada y sin documentar, retomada y priorizada con entrevistas a usuarios: JavaScript generado desde diagramas.',
        title: 'Código a partir de diagramas de flujo'
    }, {
        Body: (): ReactElement => (
            <>
                <p>
                    Como referente formal de la célula de plataforma respondí por el trabajo de un desarrollador senior y uno semi senior:
                    aprobaba sus trabajos e iniciativas, coordinaba, y proponía y validaba con el manager. Planifiqué y asigné tareas,
                    refiné requerimientos, estructuré el onboarding y entrené a los nuevos.
                </p>
                <p>
                    Era un producto muy técnico pero con usuarios reales, los desarrolladores que construyen sobre la plataforma, así que
                    cuidé su developer experience: con eso pude priorizar, descartar ideas y establecer criterios de aceptación.
                </p>
                <p>
                    Como la documentación era escasa, analicé la viabilidad de las ideas de producto con POCs conceptuales, mapas mentales y
                    diagramas: descarté algunas y logré implementar otras, como los packages.
                </p>
            </>
        ),
        slug: 'referente-de-la-celula',
        summary:
            'Planificación, refinamiento, onboarding y priorización con foco en la developer experience, y POCs para decidir qué ideas eran viables.',
        title: 'Referente de la célula de plataforma'
    }, {
        slug: 'migracion-a-java-17',
        summary: 'Migración del monolito de Java 8 a Java 17 junto con otros dos desarrolladores, con unas 25 dependencias actualizadas.',
        title: 'Migración a Java 17'
    }],
    end: '2023-07',
    organization: 'Slingr',
    role: 'SSr+ Backend Developer y referente de equipo',
    slug: 'slingr',
    start: '2022-06',
    summary: 'Plataforma low-code propia, con diez años de código legacy en Java, en un equipo distribuido internacionalmente.'
};
