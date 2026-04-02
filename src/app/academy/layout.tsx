import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'SQ Academy - Catálogo de Cursos',
    description:
        'Explora la oferta académica de Say Quality: cursos de Testing Manual, Automatización, Performance, ISTQB y Gestión de Proyectos IT.',
};

export default function AcademyLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
