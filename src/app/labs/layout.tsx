import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'SQ Labs - Soluciones Tecnológicas',
    description:
        'Desarrollamos software de alto impacto para transformar tu negocio. Desarrollo web, mobile, consultoría de QA y automatización de procesos.',
};

export default function LabsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
