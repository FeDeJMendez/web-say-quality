import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Sobre Nosotros',
    description:
        'Conoce la historia de Say Quality, nuestra misión de democratizar la educación IT y el equipo que impulsa la calidad.',
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
