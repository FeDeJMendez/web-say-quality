'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button/Button';
import { fadeUp, standardTransition, viewportConfig } from '@/constants/animations';
import styles from './gracias.module.css';

export default function GraciasPage() {
    return (
        <main className={styles.gracias}>
            <div className={styles.gracias__container}>
                <motion.div
                    className={styles.gracias__content}
                    variants={fadeUp}
                    initial="initial"
                    whileInView="whileInView"
                    viewport={viewportConfig}
                    transition={standardTransition}
                >
                    <div className={styles.gracias__icon}>
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className={styles.gracias__svg}
                        >
                            <path
                                d="M22 11.0851V12.0051C21.9988 14.1615 21.3005 16.26 20.0093 17.9892C18.7182 19.7185 16.9033 20.9856 14.8354 21.6046C12.7674 22.2237 10.5573 22.1611 8.53173 21.4259C6.50613 20.6907 4.77583 19.3243 3.60051 17.5306C2.42519 15.7369 1.86798 13.6101 2.01187 11.464C2.15575 9.31795 2.9929 7.27137 4.39806 5.62933C5.80322 3.9873 7.70131 2.83605 9.8078 2.3503C11.9143 1.86454 14.1143 2.07001 16.08 2.93512"
                                stroke="#d85212"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M22 4L12 14.01L9 11.01"
                                stroke="#d85212"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                    <h1 className={`${styles.gracias__title} text-gradient-dark`}>¡Muchas Gracias!</h1>
                    <p className={styles.gracias__text}>
                        Tu mensaje ha sido enviado correctamente. Nos pondremos en contacto contigo a la brevedad para brindarte toda la información que necesites.
                    </p>
                    <div className={styles.gracias__actions}>
                        <Button as="link" href="/" variant="primary" size="lg">
                            Volver al Inicio
                        </Button>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
