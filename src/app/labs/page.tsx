"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button/Button';
import { fadeUp, fadeLeft, fadeRight, standardTransition, viewportConfig } from '@/constants/animations';
import styles from './labs.module.css';

export default function LabsPage() {
    return (
        <>
            {/* Hero */}
            <section className={styles.labs__hero}>
                <div className={styles.labs__heroContainer}>
                    <motion.h1
                        className={`${styles.labs__heroTitle} text-gradient-dark`}
                        variants={fadeUp}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={viewportConfig}
                        transition={standardTransition}
                    >
                        SQ Labs
                    </motion.h1>
                    <motion.p
                        className={styles.labs__heroSubtitle}
                        variants={fadeUp}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={viewportConfig}
                        transition={{ ...standardTransition, delay: 0.2 }}
                    >
                        Desarrollamos software de alto impacto para transformar tu negocio.
                    </motion.p>
                </div>
            </section>

            {/* Services */}
            <section className={styles.labs__services}>
                <div className={styles.labs__servicesContainer}>
                    <motion.div
                        className={styles.labs__servicesContent}
                        variants={fadeLeft}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={viewportConfig}
                        transition={{ ...standardTransition, delay: 0.3 }}
                    >
                        <h2 className={styles.labs__servicesTitle}>Desarrollo a Medida</h2>
                        <p className={styles.labs__servicesDescription}>
                            Creamos soluciones personalizadas que se adaptan perfectamente a tus necesidades
                            operativas y estratégicas. Desde aplicaciones web hasta sistemas complejos de gestión.
                        </p>

                        <ul className={styles.labs__servicesList}>
                            <li className={styles.labs__servicesItem}>
                                <svg
                                    className={styles.labs__servicesIcon}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"
                                    />
                                </svg>
                                <span>Desarrollo Web &amp; Mobile</span>
                            </li>
                            <li className={styles.labs__servicesItem}>
                                <svg
                                    className={styles.labs__servicesIcon}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z"
                                    />
                                </svg>
                                <span>Consultoría de QA</span>
                            </li>
                            <li className={styles.labs__servicesItem}>
                                <svg
                                    className={styles.labs__servicesIcon}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182"
                                    />
                                </svg>
                                <span>Automatización de Procesos</span>
                            </li>
                        </ul>

                        <div className={styles.labs__servicesAction}>
                            <Button as="link" href="/contact" variant="primary" size="lg">
                                Solicitar Presupuesto
                            </Button>
                        </div>
                    </motion.div>

                    <motion.div
                        className={styles.labs__imageWrapper}
                        variants={fadeRight}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={viewportConfig}
                        transition={{ ...standardTransition, delay: 0.5 }}
                    >
                        <Image
                            src="/images/photo-1519389950473-47ba0277781c.jpg"
                            alt="Equipos de SQ Labs trabajando en soluciones de software"
                            width={600}
                            height={450}
                            className={styles.labs__image}
                            priority
                        />
                    </motion.div>
                </div>
            </section>
        </>
    );
}
