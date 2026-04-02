'use client';

import { useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { MAIN_NAV, SITE_NAME } from '@/constants';
import styles from './Header.module.css';

const MOBILE_BREAKPOINT = 991;

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const pathname = usePathname();

    const toggleMenu = useCallback(() => {
        setIsMenuOpen((prev) => !prev);
        setActiveDropdown(null);
    }, []);

    const closeMenu = useCallback(() => {
        setIsMenuOpen(false);
        setActiveDropdown(null);
    }, []);

    const toggleDropdown = (label: string) => {
        setActiveDropdown(activeDropdown === label ? null : label);
    };

    const handleMouseEnter = (label: string) => {
        if (window.innerWidth > MOBILE_BREAKPOINT) {
            setActiveDropdown(label);
        }
    };

    const handleMouseLeave = () => {
        if (window.innerWidth > MOBILE_BREAKPOINT) {
            setActiveDropdown(null);
        }
    };

    /* Detect mobile viewport */
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    /* Handle scroll for header background — ONLY on desktop */
    useEffect(() => {
        const handleScroll = () => {
            if (window.innerWidth > MOBILE_BREAKPOINT) {
                setIsScrolled(window.scrollY > 50);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, []);

    /* Prevent body scroll when mobile menu is open */
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [isMenuOpen]);

    /* Close menu on route change */
    useEffect(() => {
        closeMenu();
    }, [pathname, closeMenu]);

    const isActive = (href: string): boolean => {
        if (href === '/' || href === '#') return pathname === '/';
        return pathname.startsWith(href);
    };

    const isChildActive = (children: any[]): boolean => {
        return children.some(child => pathname.startsWith(child.href));
    };

    const isHomePage = pathname === '/';

    /*
     * MOBILE: Never apply header--scrolled or header__logo--light.
     * These classes cause transparency and white logo — both forbidden on mobile.
     * DESKTOP: Apply them conditionally as before.
     */
    const headerClasses = [
        styles.header,
        !isMobile && (isScrolled || !isHomePage) ? styles['header--scrolled'] : '',
    ].filter(Boolean).join(' ');

    const logoClasses = [
        styles.header__logo,
        !isMobile && !isScrolled && isHomePage ? styles['header__logo--light'] : '',
    ].filter(Boolean).join(' ');

    return (
        <header className={headerClasses} role="banner">
            <div className={styles.header__container}>
                <Link href="/" className={logoClasses} aria-label={`${SITE_NAME} - Inicio`}>
                    <Image
                        src="/logos/logo principal.png"
                        alt={`${SITE_NAME} logo`}
                        width={320}
                        height={80}
                        className={styles.header__logoImage}
                        priority
                    />
                    <span className="sr-only">{SITE_NAME}</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className={styles.header__nav} aria-label="Navegación principal">
                    {MAIN_NAV.map((item) => {
                        const isContact = item.label === 'Contacto';
                        const hasChildren = item.children && item.children.length > 0;
                        const isOpen = activeDropdown === item.label;

                        if (hasChildren) {
                            return (
                                <div
                                    key={item.label}
                                    className={styles.header__navItem}
                                    onMouseEnter={() => handleMouseEnter(item.label)}
                                    onMouseLeave={handleMouseLeave}
                                >
                                    <button
                                        className={`${styles.header__navLink} ${isChildActive(item.children!) ? styles['header__navLink--active'] : ''}`}
                                        aria-expanded={isOpen}
                                        aria-haspopup="true"
                                        aria-controls={`dropdown-${item.label}`}
                                        onClick={() => toggleDropdown(item.label)}
                                    >
                                        {item.label}
                                        <svg
                                            className={`${styles.header__navArrow} ${isOpen ? styles['header__navArrow--open'] : ''}`}
                                            width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                        >
                                            <polyline points="6 9 12 15 18 9"></polyline>
                                        </svg>
                                    </button>
                                    <div
                                        id={`dropdown-${item.label}`}
                                        className={`${styles.header__dropdown} ${isOpen ? styles['header__dropdown--open'] : ''}`}
                                    >
                                        {item.children!.map((child) => (
                                            <Link
                                                key={child.href}
                                                href={child.href}
                                                className={`${styles.header__dropdownLink} ${pathname === child.href ? styles['header__dropdownLink--active'] : ''}`}
                                            >
                                                {child.label}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            );
                        }

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`${styles.header__navLink} ${isActive(item.href) ? styles['header__navLink--active'] : ''} ${isContact ? styles['header__navLink--cta'] : ''}`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Hamburger Button */}
                <button
                    className={`${styles.header__hamburger} ${isMenuOpen ? styles['header__hamburger--open'] : ''}`}
                    onClick={toggleMenu}
                    aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-menu"
                >
                    <span className={styles.header__hamburgerLine} />
                    <span className={styles.header__hamburgerLine} />
                    <span className={styles.header__hamburgerLine} />
                </button>

                {/* Mobile Menu */}
                <nav
                    id="mobile-menu"
                    className={`${styles.header__mobileMenu} ${isMenuOpen ? styles['header__mobileMenu--open'] : ''}`}
                    aria-label="Navegación móvil"
                    aria-hidden={!isMenuOpen}
                >
                    {/* Inicio — siempre presente, siempre primero */}
                    <Link
                        href="/"
                        className={`${styles.header__mobileNavLink} ${pathname === '/' ? styles['header__mobileNavLink--active'] : ''}`}
                        onClick={closeMenu}
                    >
                        Inicio
                    </Link>

                    {MAIN_NAV.filter(item => item.label !== 'Inicio').map((item) => {
                        const hasChildren = item.children && item.children.length > 0;
                        const isOpen = activeDropdown === item.label;

                        if (hasChildren) {
                            return (
                                <div key={item.label} className={styles.header__mobileNavItem}>
                                    <button
                                        className={`${styles.header__mobileNavLink} ${isChildActive(item.children!) ? styles['header__mobileNavLink--active'] : ''}`}
                                        onClick={() => toggleDropdown(item.label)}
                                        aria-expanded={isOpen}
                                    >
                                        {item.label}
                                        <svg
                                            className={`${styles.header__navArrow} ${isOpen ? styles['header__navArrow--open'] : ''}`}
                                            width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                        >
                                            <polyline points="6 9 12 15 18 9"></polyline>
                                        </svg>
                                    </button>
                                    <div className={`${styles.header__mobileDropdown} ${isOpen ? styles['header__mobileDropdown--open'] : ''}`}>
                                        {item.children!.map((child) => (
                                            <Link
                                                key={child.href}
                                                href={child.href}
                                                className={`${styles.header__mobileDropdownLink} ${pathname === child.href ? styles['header__mobileDropdownLink--active'] : ''}`}
                                                onClick={closeMenu}
                                            >
                                                {child.label}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            );
                        }

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`${styles.header__mobileNavLink} ${isActive(item.href) ? styles['header__mobileNavLink--active'] : ''}`}
                                onClick={closeMenu}
                                tabIndex={isMenuOpen ? 0 : -1}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
}
