import Link from 'next/link';
import Image from 'next/image';
import {
    SITE_NAME,
    SITE_YEAR,
    FOOTER_TAGLINE,
    CONTACT_EMAIL,
    CONTACT_PHONE,
    FOOTER_EXPLORE_LINKS,
    FOOTER_LEGAL_LINKS,
} from '@/constants';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer} role="contentinfo">
            <div className={styles.footer__container}>
                <div className={styles.footer__grid}>
                    {/* Brand Column */}
                    <div className={styles.footer__brand}>
                        <Link href="/" className={styles.footer__logo}>
                            <Image
                                src="/logos/logo footer.png"
                                alt={`${SITE_NAME} logo`}
                                width={320}
                                height={80}
                                className={styles.footer__logoImage}
                            />
                            <span className="sr-only">{SITE_NAME}</span>
                        </Link>
                        <p className={styles.footer__tagline}>{FOOTER_TAGLINE}</p>
                    </div>

                    {/* Explore Column */}
                    <div className={styles.footer__column}>
                        <h4 className={styles.footer__columnTitle}>Explorar</h4>
                        <ul className={styles.footer__linkList}>
                            {FOOTER_EXPLORE_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className={styles.footer__link}>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Column */}
                    <div className={styles.footer__column}>
                        <h4 className={styles.footer__columnTitle}>Legal</h4>
                        <ul className={styles.footer__linkList}>
                            {FOOTER_LEGAL_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className={styles.footer__link}>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div className={styles.footer__column}>
                        <h4 className={styles.footer__columnTitle}>Contacto</h4>
                        <ul className={styles.footer__linkList}>
                            <li>
                                <a
                                    href={`mailto:${CONTACT_EMAIL}`}
                                    className={styles.footer__contactItem}
                                    aria-label={`Enviar email a ${CONTACT_EMAIL}`}
                                >
                                    <svg
                                        className={styles.footer__contactIcon}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                        />
                                    </svg>
                                    <span>{CONTACT_EMAIL}</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`}
                                    className={styles.footer__contactItem}
                                    aria-label={`Llamar al ${CONTACT_PHONE}`}
                                >
                                    <svg
                                        className={styles.footer__contactIcon}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                        />
                                    </svg>
                                    <span>{CONTACT_PHONE}</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={styles.footer__bottom}>
                    <p className={styles.footer__copyright}>
                        © {SITE_YEAR} {SITE_NAME}. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
}
