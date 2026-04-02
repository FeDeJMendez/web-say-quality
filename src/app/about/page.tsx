"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionTitle from '@/components/ui/SectionTitle/SectionTitle';
import { fadeUp, fadeLeft, fadeRight, standardTransition, viewportConfig } from '@/constants/animations';
import styles from './about.module.css';

export default function AboutPage() {
    return (
        <>
            {/* Hero */}
            <section className={styles.about__hero}>
                <div className={styles.about__heroContainer}>
                    <motion.h1
                        className={`${styles.about__heroTitle} text-gradient-dark`}
                        variants={fadeUp}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={viewportConfig}
                        transition={standardTransition}
                    >
                        Nuestra Historia
                    </motion.h1>
                    <motion.p
                        className={styles.about__heroSubtitle}
                        variants={fadeUp}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={viewportConfig}
                        transition={{ ...standardTransition, delay: 0.2 }}
                    >
                        Say Quality nació de una visión clara: democratizar la educación IT y hacer que la alta
                        calidad sea accesible para todos. Somos el espacio donde la pasión por la tecnología y la
                        promesa de un futuro profesional se encuentran con el crecimiento personal y la
                        transparencia.
                    </motion.p>
                </div>
            </section>

            {/* Heart of Say Quality */}
            <section className={styles.about__heart}>
                <div className={styles.about__heartContainer}>
                    <motion.div
                        className={styles.about__heartImageWrapper}
                        variants={fadeLeft}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={viewportConfig}
                        transition={{ ...standardTransition, delay: 0.2 }}
                    >
                        <Image
                            src="/images/photo-1552664730-d307ca884978.jpg"
                            alt="Equipo de Say Quality trabajando"
                            width={600}
                            height={400}
                            className={styles.about__heartImage}
                        />
                    </motion.div>
                    <motion.div
                        className={styles.about__heartContent}
                        variants={fadeRight}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={viewportConfig}
                        transition={{ ...standardTransition, delay: 0.4 }}
                    >
                        <h2 className={styles.about__heartTitle}>El Corazón de Say Quality</h2>
                        <p className={styles.about__heartText}>
                            Say Quality es un movimiento fundado en la creencia de que cada profesional merece acceso
                            claro y sin barreras a la excelencia tecnológica. Nos enfocamos en transformar la
                            trayectoria de carrera de nuestros estudiantes a través de metodologías de Quality
                            Assurance y Agile validadas a nivel global.
                        </p>
                        <p className={styles.about__heartText}>
                            Somos el puente que conecta tu ambición por la innovación con las demandas reales del mercado IT, garantizando que tu formación sea
                            práctica, relevante y de la más alta calidad.
                        </p>
                    </motion.div>
                </div>
            </section>

        </>
    );
}
