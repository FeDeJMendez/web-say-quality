import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contacto',
    description:
        '¿Tienes alguna duda o quieres solicitar un presupuesto? Ponte en contacto con el equipo de Say Quality.',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
