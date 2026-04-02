"use client";

import { motion } from 'framer-motion';
import { fadeUp, standardTransition, viewportConfig } from '@/constants/animations';
import styles from '@/app/course-info/[slug]/course-info.module.css';

interface CourseBenefitsProps {
    benefits: string[];
}

export default function CourseBenefits({ benefits }: CourseBenefitsProps) {
    if (!benefits || benefits.length === 0) return null;

    return (
        <motion.section
            className={styles.courseBenefits}
            variants={fadeUp}
            initial="initial"
            whileInView="whileInView"
            viewport={viewportConfig}
            transition={{ ...standardTransition, delay: 0.2 }}
        >
            <h2 className={styles.courseBenefits__title}>Lo que aprenderás</h2>
            <ul className={styles.courseBenefits__list}>
                {benefits.map((benefit, index) => (
                    <li key={index} className={styles.courseBenefits__item}>
                        <svg
                            className={styles.courseBenefits__icon}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                        <span>{benefit}</span>
                    </li>
                ))}
            </ul>
        </motion.section>
    );
}
