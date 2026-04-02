export interface Combo {
    slug: string;
    title: string;
    category: string;
    shortDescription: string;
    fullDescription: string;
    learningOutcomes: string[];
    duration: string;
    priceUSD: number;
    priceARS: number;
    image: string;
    type: 'combo';
}

export const COMBOS: Combo[] = [
    {
        slug: 'programa-completo',
        title: 'Todo el programa',
        category: 'PACK AHORRO',
        shortDescription:
            'El camino definitivo para convertirte en un QA Full Stack y líder estratégico.',
        fullDescription:
            'El camino definitivo para convertirte en un QA Full Stack y líder estratégico. Domina el ciclo de vida del testing, la automatización avanzada, el rendimiento y la gestión de equipos con la única ruta que incluye todos nuestros módulos y certificaciones clave.',
        learningOutcomes: [
            'Fundamentos del Testing Manual: Módulo base para entender el ciclo de vida y la mentalidad QA.',
            'Automatización de Pruebas: Dominio del stack Java, Selenium, Gradle y Serenity BDD.',
            'Pruebas de Performance: Control de JMeter y análisis de escalabilidad según la ISO 25010.',
            'Preparación para ISTQB CTFL v4: Ruta de estudio enfocada para la credencial más reconocida.',
            '¡Módulo de Regalo! Gestión de Proyectos IT: De experto técnico a líder estratégico con marcos PMBOK y Scrum.',
            'Masterclass Exclusiva: “De Tester a Lead” Contenido estratégico para tu ascenso.',
            'Guía de Empleabilidad QA: Herramientas y consejos para optimizar tu CV e inserción laboral.',
            '¡Bonus Sorpresa! Contenido adicional de alto valor.',
        ],
        duration: '6 meses',
        priceUSD: 399,
        priceARS: 598500,
        image: '/images/combos/programa-completo.png',
        type: 'combo',
    },
    {
        slug: '3-modulos-tecnicos',
        title: '3 Módulos Técnicos',
        category: 'PACK TESTING',
        shortDescription:
            'La ruta técnica más completa. Domina los tres pilares del QA moderno.',
        fullDescription:
            'La ruta técnica más completa. Domina los tres pilares del QA moderno: el testing manual, la automatización con herramientas de alto impacto y las pruebas de rendimiento.',
        learningOutcomes: [
            'Fundamentos del Testing Manual: Módulo base para entender el ciclo de vida y la mentalidad QA.',
            'Automatización de Pruebas: Dominio del stack Java, Selenium, Gradle y Serenity BDD.',
            'Pruebas de Performance: Control de JMeter y análisis de escalabilidad según la ISO 25010.',
            '¡Módulo de Regalo! Gestión de Proyectos IT: De experto técnico a líder estratégico con marcos PMBOK y Scrum.',
        ],
        duration: '4 meses',
        priceUSD: 249,
        priceARS: 373445,
        image: '/images/combos/modulos-tecnicos.png',
        type: 'combo',
    },
    {
        slug: '2-modulos-tecnicos-prep-istqb',
        title: '2 Módulos Técnicos + Prep. ISTQB',
        category: 'PACK CERTIFICACIÓN',
        shortDescription:
            'Especialización técnica y validación global. Certifica tu conocimiento.',
        fullDescription:
            'El camino más rápido para obtener especialización técnica y validación global. Combina dos áreas técnicas clave (a tu elección) con la preparación intensiva para la certificación ISTQB CTFL v4.',
        learningOutcomes: [
            'Podrás seleccionar dos módulos de especialización: Fundamentos del Testing Manual, Automatización de Pruebas, Pruebas de Performance.',
            'Preparación para ISTQB CTFL v4: Ruta de estudio enfocada para maximizar tus posibilidades de aprobar el examen.',
            '¡Módulo de Regalo! Gestión de Proyectos IT: De experto técnico a líder estratégico con marcos PMBOK y Scrum.',
        ],
        duration: '4 meses',
        priceUSD: 329,
        priceARS: 493000,
        image: '/images/combos/modulos-istqb.png',
        type: 'combo',
    },
    {
        slug: '1-modulo-tecnico-prep-istqb',
        title: '1 Módulo Técnico + Prep. ISTQB',
        category: 'PACK INICIAL',
        shortDescription:
            'Inicia tu carrera QA con especialización y certificación.',
        fullDescription:
            'El inicio perfecto para tu carrera. Este combo te ofrece la oportunidad de dominar un área técnica clave (a tu elección) mientras te preparas intensivamente para la certificación ISTQB CTFL v4.',
        learningOutcomes: [
            'Podrás seleccionar uno de los siguientes módulos: Fundamentos del Testing Manual, Automatización de Pruebas, Pruebas de Performance',
            'Preparación para ISTQB CTFL v4: Ruta de estudio enfocada para maximizar tus posibilidades de aprobar el examen.',
            '¡Módulo de Regalo! Gestión de Proyectos IT: De experto técnico a líder estratégico con marcos PMBOK y Scrum.',
        ],
        duration: '3 meses',
        priceUSD: 239,
        priceARS: 358400,
        image: '/images/combos/modulos-istqb.png',
        type: 'combo',
    },
    {
        slug: '2-modulos-tecnicos',
        title: '2 Módulos Técnicos',
        category: 'PACK TÉCNICO',
        shortDescription:
            'Especialización enfocada en dos áreas técnicas clave.',
        fullDescription:
            'Especialización enfocada. Elige la combinación de dos áreas técnicas clave que te permitirán impulsar tu perfil al siguiente nivel, dominando tanto las bases como una herramienta de alto impacto.',
        learningOutcomes: [
            'Podrás seleccionar dos módulos de especialización: Fundamentos del Testing Manual, Automatización de Pruebas, Pruebas de Performance',
        ],
        duration: '2 meses',
        priceUSD: 159,
        priceARS: 238550,
        image: '/images/combos/modulos-tecnicos.png',
        type: 'combo',
    },
];
