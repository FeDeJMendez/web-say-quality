import { ENABLE_LABS } from './site-config';

export interface NavItem {
    label: string;
    href: string;
    children?: NavItem[];
}

export const MAIN_NAV: NavItem[] = [
    { label: 'Inicio', href: '/' },
    { label: 'Sobre Nosotros', href: '/about' },
    {
        label: 'Servicios',
        href: '#',
        children: [
            { label: 'SQ Academy', href: '/academy' },
            ...(ENABLE_LABS ? [{ label: 'SQ Labs', href: '/labs' }] : []),
        ],
    },
    { label: 'Contacto', href: '/contact' },
];

export const FOOTER_EXPLORE_LINKS: NavItem[] = [
    { label: 'Inicio', href: '/' },
    { label: 'Sobre Nosotros', href: '/about' },
    { label: 'SQ Academy', href: '/academy' },
    ...(ENABLE_LABS ? [{ label: 'SQ Labs', href: '/labs' }] : []),
].filter(Boolean) as NavItem[];

export const FOOTER_LEGAL_LINKS: NavItem[] = [
    { label: 'Términos y Condiciones', href: '/legal/terms' },
    { label: 'Política de Privacidad', href: '/legal/privacy' },
    { label: 'Cookies', href: '/legal/cookies' },
];
