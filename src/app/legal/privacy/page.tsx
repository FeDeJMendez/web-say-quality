import type { Metadata } from 'next';
import { SITE_NAME, CONTACT_EMAIL } from '@/constants';
import styles from '../legal.module.css';

export const metadata: Metadata = {
    title: 'Política de Privacidad',
    description: `Política de Privacidad del sitio web de ${SITE_NAME}.`,
};

export default function PrivacyPage() {
    return (
        <section className={styles.legal}>
            <div className={styles.legal__container}>
                <h1 className={styles.legal__title}>Política de Privacidad</h1>
                <p className={styles.legal__subtitle}>Detallamos cómo recopilamos, usamos y protegemos sus datos personales.</p>
                <p className={styles.legal__date}>Última actualización: 8 de Diciembre de 2025</p>

                <div className={styles.legal__section}>
                    <h2 className={styles.legal__sectionTitle}>1. Datos que Recopilamos</h2>
                    <p className={styles.legal__text}>
                        Recopilamos la información que usted nos proporciona directamente al llenar formularios, como el de inscripción, para poder procesar su solicitud de servicio. Esta información incluye:
                    </p>
                    <ul className={styles.legal__list}>
                        <li className={styles.legal__listItem}>Nombre completo</li>
                        <li className={styles.legal__listItem}>Dirección de correo electrónico</li>
                        <li className={styles.legal__listItem}>Número de teléfono de contacto</li>
                        <li className={styles.legal__listItem}>Información específica sobre el curso o combo de interés.</li>
                    </ul>
                </div>

                <div className={styles.legal__section}>
                    <h2 className={styles.legal__sectionTitle}>2. Uso y Finalidad de la Información</h2>
                    <p className={styles.legal__text}>
                        Su información personal es utilizada exclusivamente para las siguientes finalidades:
                    </p>
                    <ul className={styles.legal__list}>
                        <li className={styles.legal__listItem}>Procesar su alta e inscripción en los cursos de la Academia SQ.</li>
                        <li className={styles.legal__listItem}>Gestionar la comunicación de seguimiento y soporte técnico o académico.</li>
                        <li className={styles.legal__listItem}>Enviar información relevante sobre el curso, actualizaciones o futuras ediciones.</li>
                    </ul>
                </div>

                <div className={styles.legal__section}>
                    <h2 className={styles.legal__sectionTitle}>3. Protección y Seguridad de los Datos</h2>
                    <p className={styles.legal__text}>
                        Implementamos medidas de seguridad técnicas y organizativas adecuadas para proteger su información personal contra el acceso, alteración, divulgación o destrucción no autorizados.
                    </p>
                    <p className={styles.legal__text}>
                        Los datos recopilados a través de formularios se gestionan mediante servicios de terceros seguros (como FormSubmit) y nunca se comparten con otras entidades con fines comerciales.
                    </p>
                </div>

                <div className={styles.legal__section}>
                    <h2 className={styles.legal__sectionTitle}>4. Sus Derechos y Contacto</h2>
                    <p className={styles.legal__text}>
                        Usted tiene derecho a acceder, rectificar o solicitar la eliminación de sus datos personales en cualquier momento.
                    </p>
                    <p className={styles.legal__text}>
                        Para ejercer sus derechos o para cualquier pregunta sobre nuestra Política de Privacidad, por favor, contáctenos en:{' '}
                        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                    </p>
                </div>
            </div>
        </section>
    );
}
