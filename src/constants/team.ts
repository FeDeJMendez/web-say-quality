export interface TeamMember {
    name: string;
    role: string;
    description: string;
    image: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
    {
        name: 'Soledad Garro',
        role: 'Founder',
        description:
            'Combina un sólido expertise en testing y automatización con un liderazgo cercano. Soledad fundó Say Quality para llevar la alta calidad al sector IT, enfocándose en generar confianza e innovación para equipos y estudiantes.',
        image: '/images/Soledad Garro CEO.png',
    },
    {
        name: 'Mateo Guzmán',
        role: 'Co-Founder y CSIO',
        description:
            'Creyente de que la tecnología es, ante todo, una herramienta para conectar personas. Desde la formación, trabaja para asegurar que cada miembro de la comunidad Say Quality encuentre su lugar, con soporte y el camino claro hacia la realización profesional.',
        image: '/images/Mateo Guzmán-CF.jpeg',
    },
];
