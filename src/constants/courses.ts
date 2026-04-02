export interface Course {
    slug: string;
    title: string;
    category: string;
    shortDescription: string;
    fullDescription: string;
    learningOutcomes: string[];
    duration: string;
    priceUSD: number | string; // Special case for Bonus
    priceARS: number | string; // Special case for Bonus
    image: string;
    type: 'course';
}

export const COURSES: Course[] = [
    {
        slug: 'fundamentos-testing-manual',
        title: 'Fundamentos del Testing Manual',
        category: 'Testing',
        shortDescription:
            'Aprende desde cero la mentalidad del tester profesional, el ciclo de vida del software y las técnicas esenciales para garantizar la calidad.',
        fullDescription:
            'Aprende desde cero la mentalidad del tester profesional, el ciclo de vida del software y las técnicas esenciales para garantizar la calidad.',
        learningOutcomes: [
            'Comprenderás el rol del QA y dominarás el ciclo de vida del software (SDLC).',
            'Aprenderás las técnicas esenciales para el diseño y ejecución de casos de prueba altamente efectivos.',
            'Gestionarás bugs con Jira y aplicarás la trazabilidad de Historias de Usuario para garantizar la calidad final del producto.',
        ],
        duration: '1 mes',
        priceUSD: 99,
        priceARS: 148500,
        image: '/images/photo-1461749280684-dccba630e2f6.jpg',
        type: 'course',
    },
    {
        slug: 'automatizacion-pruebas',
        title: 'Automatización de Pruebas',
        category: 'Testing',
        shortDescription:
            'Aprenderás Java desde su base, obteniendo el pilar técnico que tu carrera como QA moderno exige.',
        fullDescription:
            'Aprenderás Java desde su base, obteniendo el pilar técnico que tu carrera como QA moderno exige.',
        learningOutcomes: [
            'Aprenderás Java desde su base, obteniendo el pilar técnico que tu carrera como QA moderno exige.',
            'Dominarás la integración de Selenium, Gradle, Cucumber y Serenity BDD.',
            'Construirás frameworks de automatización capaces de escalar y de hablar el lenguaje del negocio.',
            'Generarás reportes de valor y optimizarás los procesos para garantizar el alto rendimiento de las pruebas.',
        ],
        duration: '1 mes',
        priceUSD: 99,
        priceARS: 148500,
        image: '/images/photo-1587620962725-abab7fe55159.jpg',
        type: 'course',
    },
    {
        slug: 'pruebas-performance',
        title: 'Pruebas de Performance',
        category: 'Testing',
        shortDescription:
            'Domina JMeter para simular cargas masivas, evaluar la resistencia, estabilidad y escalabilidad de cualquier aplicación.',
        fullDescription:
            'Domina JMeter para simular cargas masivas, evaluar la resistencia, estabilidad y escalabilidad de cualquier aplicación.',
        learningOutcomes: [
            'Aprenderás a dominar JMeter para simular cargas masivas, evaluar la resistencia, estabilidad y escalabilidad de cualquier aplicación.',
            'Medirás y analizarás métricas clave de rendimiento, utilizando estándares internacionales como la ISO 25010.',
            'Serás capaz de traducir los resultados de las pruebas en decisiones técnicas y estratégicas que evitan el colapso del negocio bajo picos de presión.',
        ],
        duration: '1 mes',
        priceUSD: 99,
        priceARS: 148500,
        image: '/images/photo-1551288049-bebda4e38f71.jpg',
        type: 'course',
    },
    {
        slug: 'preparacion-istqb-ctfl-v4',
        title: 'Preparación para la Certificación ISTQB CTFL v4',
        category: 'Testing',
        shortDescription:
            'Consolida tu experiencia y eleva tu CV a nivel global. El estándar internacional de testing.',
        fullDescription:
            'Consolida tu experiencia y eleva tu CV a nivel global. El estándar internacional de testing.',
        learningOutcomes: [
            'Acceso a la ruta de estudio enfocada y efectiva para maximizar tus posibilidades de aprobar el examen ISTQB CTFL v4.',
            'Comprenderás a fondo los conceptos, los niveles de prueba y la gestión de defectos exigidos por el estándar internacional de testing.',
            'Recibirás prácticas y estrategias de examen específicas para validar y asentar tu conocimiento.',
        ],
        duration: '1 mes',
        priceUSD: 149,
        priceARS: 223550,
        image: '/images/photo-1606326608606-aa0b62935f2b.jpg',
        type: 'course',
    },
    {
        slug: 'gestion-proyectos-it',
        title: 'Gestión de Proyectos IT',
        category: 'Gestion',
        shortDescription:
            'Da el salto de experto técnico a líder estratégico en la industria IT.',
        fullDescription:
            'Da el salto de experto técnico a líder estratégico en la industria IT.',
        learningOutcomes: [
            'Da el salto de experto técnico a líder estratégico, ideal para quienes buscan un rol de gestión en la industria IT.',
            'Aprenderás a dirigir proyectos tecnológicos aplicando marcos de referencia robustos como PMBOK y Scrum.',
            'Dominarás la planificación, la ejecución, la gestión de riesgos y el manejo efectivo de equipos multidisciplinarios.',
        ],
        duration: '1 mes',
        priceUSD: 'Bonus',
        priceARS: 'Incluido en el programa completo',
        image: '/images/photo-1542626991-cbc4e32524cc.jpg',
        type: 'course',
    },
];
