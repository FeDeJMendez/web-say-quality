import type { Metadata } from 'next';
import { SITE_NAME, CONTACT_EMAIL } from '@/constants';
import styles from '../legal.module.css';

export const metadata: Metadata = {
    title: 'Términos y Condiciones',
    description: `Términos y Condiciones de uso del sitio web de ${SITE_NAME}.`,
};

export default function TermsPage() {
    return (
        <section className={styles.legal}>
            <div className={styles.legal__container}>
                <h1 className={styles.legal__title}>Términos y Condiciones</h1>
                <p className={styles.legal__subtitle}>Regulan el uso de nuestro sitio web y los servicios de la Academia SQ.</p>
                <p className={styles.legal__date}>Última actualización: 8 de Diciembre de 2025</p>

                <div className={styles.legal__section}>
                    <h2 className={styles.legal__sectionTitle}>1. Aceptación de los Términos</h2>
                    <p className={styles.legal__text}>
                        Al acceder y utilizar el sitio web de Say Quality (SQ), usted acepta y se compromete a cumplir los presentes Términos y Condiciones. Si no está de acuerdo con alguna parte de estos términos, debe abstenerse de utilizar nuestros servicios.
                    </p>
                </div>

                <div className={styles.legal__section}>
                    <h2 className={styles.legal__sectionTitle}>2. Propiedad Intelectual y Derechos de Autor</h2>
                    <p className={styles.legal__text}>
                        Todo el contenido de la Academia SQ (cursos, videos, materiales descargables) es propiedad exclusiva de Say Quality y está protegido por derechos de autor. La compra de un curso otorga una licencia de uso personal e intransferible. Queda estrictamente prohibida la reproducción, redistribución, venta o publicación de nuestros materiales.
                    </p>
                </div>

                <div className={styles.legal__section}>
                    <h2 className={styles.legal__sectionTitle}>3. Política de Pago y Crédito por Cancelación</h2>
                    <p className={styles.legal__text}>
                        El pago de los cursos y combos se realiza a través de los métodos indicados en el formulario de inscripción y está sujeto a las tarifas vigentes y a los términos de pago específicos acordados.
                    </p>
                    <p className={styles.legal__text}>
                        <strong>Importante:</strong> Say Quality no realiza reembolsos monetarios por la cancelación de la participación o la inasistencia a las formaciones.
                    </p>
                    <p className={styles.legal__text}>
                        Sin embargo, dado que nuestros cursos se imparten en la modalidad de clases en vivo con cupos limitados, ofrecemos la siguiente política de crédito:
                    </p>
                    <ul className={styles.legal__list}>
                        <li className={styles.legal__listItem}>
                            <strong>Cancelación antes del inicio de las clases:</strong> El monto total pagado será retenido y podrá ser utilizado como crédito para inscribirse en una futura edición del mismo curso o de cualquier otra formación ofrecida por Say Quality.
                        </li>
                        <li className={styles.legal__listItem}>
                            <strong>Cancelación después del inicio de las clases:</strong> Una vez iniciada la primera clase en vivo, no se admiten cancelaciones ni se otorga crédito para futuras formaciones.
                        </li>
                    </ul>
                </div>

                <div className={styles.legal__section}>
                    <h2 className={styles.legal__sectionTitle}>4. Derecho de Modificación del Servicio</h2>
                    <p className={styles.legal__text}>
                        Say Quality se reserva el derecho de actualizar, modificar o descontinuar la oferta de cualquier aspecto del servicio, incluyendo la estructura y contenido de los cursos, así como sus precios, en cualquier momento y sin previo aviso. Estas modificaciones no afectarán las condiciones de los cursos ya adquiridos y en curso.
                    </p>
                </div>
            </div>
        </section>
    );
}
