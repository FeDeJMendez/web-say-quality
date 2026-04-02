import type { Metadata } from 'next';
import { SITE_NAME, CONTACT_EMAIL } from '@/constants';
import styles from '../legal.module.css';

export const metadata: Metadata = {
    title: 'Política de Cookies',
    description: `Política de Cookies del sitio web de ${SITE_NAME}.`,
};

export default function CookiesPage() {
    return (
        <section className={styles.legal}>
            <div className={styles.legal__container}>
                <h1 className={styles.legal__title}>Política de Cookies</h1>
                <p className={styles.legal__subtitle}>Información sobre el uso de cookies en el sitio web de Say Quality.</p>
                <p className={styles.legal__date}>Última actualización: 8 de Diciembre de 2025</p>

                <div className={styles.legal__section}>
                    <h2 className={styles.legal__sectionTitle}>1. ¿Qué son las Cookies?</h2>
                    <p className={styles.legal__text}>
                        Una cookie es un pequeño archivo de texto que un sitio web almacena en el navegador del usuario. Su función es recordar información sobre la visita para futuras interacciones, mejorar la experiencia y personalizar el contenido.
                    </p>
                </div>

                <div className={styles.legal__section}>
                    <h2 className={styles.legal__sectionTitle}>2. Tipos de Cookies Utilizadas en Say Quality</h2>
                    <p className={styles.legal__text}>
                        Utilizamos cookies propias y de terceros. Estas se dividen en las siguientes categorías:
                    </p>
                    <ul className={styles.legal__list}>
                        <li className={styles.legal__listItem}>
                            <strong>Cookies Técnicas (Esenciales):</strong> Necesarias para el correcto funcionamiento del sitio web, permitiendo la navegación y la utilización de las diferentes opciones o servicios (ej. recordar la configuración de idioma).
                        </li>
                        <li className={styles.legal__listItem}>
                            <strong>Cookies de Análisis (Rendimiento):</strong> Nos permiten cuantificar el número de usuarios y realizar la medición estadística de la utilización que hacen los usuarios del servicio. Usamos esta información para mejorar la oferta de productos y servicios. (Ej. Google Analytics).
                        </li>
                    </ul>
                </div>

                <div className={styles.legal__section}>
                    <h2 className={styles.legal__sectionTitle}>3. Consentimiento y Gestión de Cookies</h2>
                    <p className={styles.legal__text}>
                        Al navegar por nuestro sitio web, usted acepta el uso de las cookies esenciales y de análisis. Actualmente, estamos en proceso de implementar un banner de gestión de consentimiento para ofrecerle un control más granular.
                    </p>
                    <p className={styles.legal__text}>
                        Usted puede permitir, bloquear o eliminar las cookies instaladas en su equipo mediante la configuración de las opciones del navegador que utiliza (Chrome, Firefox, Safari, etc.).
                    </p>
                </div>
            </div>
        </section>
    );
}
