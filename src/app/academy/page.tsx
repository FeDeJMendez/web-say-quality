"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionTitle from '@/components/ui/SectionTitle/SectionTitle';
import Button from '@/components/ui/Button/Button';
import { fadeUp, standardTransition, viewportConfig } from '@/constants/animations';
import { COURSES, COMBOS } from '@/constants';
import styles from './academy.module.css';

export default function AcademyPage() {
    return (
        <>
            {/* Hero */}
            <section className={styles.academy__hero}>
                <div className={styles.academy__heroContainer}>
                    <motion.h1
                        className={`${styles.academy__heroTitle} text-gradient-dark`}
                        variants={fadeUp}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={viewportConfig}
                        transition={standardTransition}
                    >
                        Catálogo de Cursos
                    </motion.h1>
                    <motion.p
                        className={styles.academy__heroSubtitle}
                        variants={fadeUp}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={viewportConfig}
                        transition={{ ...standardTransition, delay: 0.2 }}
                    >
                        Explora nuestra oferta educativa diseñada para potenciar tu carrera.
                    </motion.p>
                </div>
            </section>

            {/* Courses Catalog */}
            <section className={styles.academy__catalog}>
                <div className={styles.academy__catalogContainer}>
                    <div className={styles.academy__catalogGrid}>
                        {COURSES.map((course, index) => (
                            <motion.article
                                key={course.slug}
                                className={styles.academy__courseCard}
                                variants={fadeUp}
                                initial="initial"
                                whileInView="whileInView"
                                viewport={viewportConfig}
                                transition={{ ...standardTransition, delay: (index % 3) * 0.1 }}
                            >
                                <div className={styles.academy__courseImageWrapper}>
                                    <Image
                                        src={course.image}
                                        alt={course.title}
                                        width={400}
                                        height={250}
                                        className={styles.academy__courseImage}
                                    />
                                </div>
                                <div className={styles.academy__courseContent}>
                                    <span className={styles.academy__courseSubtitle}>{course.category}</span>
                                    <h3 className={styles.academy__courseTitle}>{course.title}</h3>
                                    <p className={styles.academy__courseDescription}>{course.shortDescription}</p>
                                    <div className={styles.academy__courseAction}>
                                        <Button as="link" href={`/course-info/${course.slug}`} variant="outline" size="sm">
                                            Ver Detalles
                                        </Button>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Combos Catalog */}
            <section className={styles.academy__catalog}>
                <div className={styles.academy__catalogContainer}>
                    <motion.div
                        variants={fadeUp}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={viewportConfig}
                        transition={standardTransition}
                    >
                        <SectionTitle
                            title="Catálogo de Combos"
                            subtitle="Maximiza tu aprendizaje con nuestros paquetes especializados."
                            gradient="dark"
                        />
                    </motion.div>
                    <div className={styles.academy__catalogGrid}>
                        {COMBOS.map((combo, index) => (
                            <motion.article
                                key={combo.slug}
                                className={styles.academy__courseCard}
                                variants={fadeUp}
                                initial="initial"
                                whileInView="whileInView"
                                viewport={viewportConfig}
                                transition={{ ...standardTransition, delay: (index % 3) * 0.1 }}
                            >
                                <div className={styles.academy__badge}>Pack</div>
                                <div className={styles.academy__courseImageWrapper}>
                                    <Image
                                        src={combo.image}
                                        alt={combo.title}
                                        width={400}
                                        height={250}
                                        className={styles.academy__courseImage}
                                    />
                                </div>
                                <div className={styles.academy__courseContent}>
                                    <span className={styles.academy__courseSubtitle}>Combo Especial</span>
                                    <h3 className={styles.academy__courseTitle}>{combo.title}</h3>
                                    <p className={styles.academy__courseDescription}>{combo.shortDescription}</p>
                                    <div className={styles.academy__courseAction}>
                                        <Button as="link" href={`/course-info/${combo.slug}`} variant="outline" size="sm">
                                            Ver Detalles
                                        </Button>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
