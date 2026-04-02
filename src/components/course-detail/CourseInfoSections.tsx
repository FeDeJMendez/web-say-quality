"use client";

import { motion } from 'framer-motion';
import { fadeUp, standardTransition, viewportConfig } from '@/constants/animations';
import styles from '@/app/course-info/[slug]/course-info.module.css';

export default function CourseInfoSections() {
    return (
        <div className={styles.infoSections}>
            <motion.section
                className={styles.infoSection}
                variants={fadeUp}
                initial="initial"
                whileInView="whileInView"
                viewport={viewportConfig}
                transition={{ ...standardTransition, delay: 0.4 }}
            >
                <div className={styles.infoSection__header}>
                    <span className={styles.infoSection__icon}>📅</span>
                    <h2 className={styles.infoSection__title}>Secuencia y Programación de Cursos</h2>
                </div>
                <div className={styles.infoSection__content}>
                    <p>El programa completo de la Academia SQ se estructura en <strong>módulos secuenciales</strong> para asegurar una progresión sólida hacia la especialización.</p>
                    <div className={styles.infoSection__highlight}>
                        <p className={styles.infoSection__highlightLabel}>Próximo Comienzo:</p>
                        <p className={styles.infoSection__highlightValue}>¡Fechas de inicio de la próxima edición, Próximamente!</p>
                    </div>
                    <div className={styles.infoSection__note}>
                        <p><strong>Nota sobre la Secuencia:</strong></p>
                        <ul>
                            <li>Si te has inscrito al <strong>programa completo</strong>, iniciarás con el módulo de Fundamentos. La fecha de inicio será notificada con anticipación.</li>
                            <li>Si te has inscrito a <strong>módulos de Especialización</strong> (Automatización, Performance o ISTQB), tu curso iniciará automáticamente después de que el módulo anterior en la secuencia haya finalizado.</li>
                        </ul>
                    </div>
                    <p className={styles.infoSection__footer}>El inicio de tu formación está sujeto al calendario interno de la Academia.</p>
                </div>
            </motion.section>

            <motion.section
                className={styles.infoSection}
                variants={fadeUp}
                initial="initial"
                whileInView="whileInView"
                viewport={viewportConfig}
                transition={{ ...standardTransition, delay: 0.5 }}
            >
                <div className={styles.infoSection__header}>
                    <span className={styles.infoSection__icon}>💳</span>
                    <h2 className={styles.infoSection__title}>Formas de Pago</h2>
                </div>
                <div className={styles.infoSection__content}>
                    <p>El abono es por única vez por el monto total del curso.</p>
                    
                    <div className={styles.paymentMethods}>
                        <p className={styles.paymentMethods__label}>Monedas Aceptadas:</p>
                        <div className={styles.paymentMethods__grid}>
                            <span className={styles.paymentMethod__badge}>
                                <strong>AR</strong> Pesos Argentinos (ARS)
                            </span>
                            <span className={styles.paymentMethod__badge}>
                                <strong>US</strong> Dólares Estadounidenses (USD)
                            </span>
                        </div>
                    </div>

                    <div className={styles.paymentInfo}>
                        <p><strong>Forma de Pago Habilitada:</strong></p>
                        <p className={styles.paymentInfo__accent}>Transferencia Bancaria</p>
                    </div>

                    <div className={styles.warningBox}>
                        <p className={styles.warningBox__title}>Aviso Importante:</p>
                        <p className={styles.warningBox__text}>
                            Ten en cuenta que no se realizan devoluciones bajo ninguna circunstancia (incluyendo la deserción o abandono una vez realizado el pago). Sin embargo, si cancelas antes del inicio del curso, el monto puede ser usado como crédito para futuras ediciones.
                        </p>
                    </div>
                </div>
            </motion.section>
        </div>
    );
}
