"use client";

import { motion } from 'framer-motion';
import { fadeUp, standardTransition, viewportConfig } from '@/constants/animations';
import styles from '@/app/course-info/[slug]/course-info.module.css';

interface CourseHeaderProps {
    category: string;
    title: string;
    description: string;
}

export default function CourseHeader({ category, title, description }: CourseHeaderProps) {
    return (
        <header className={styles.courseHeader}>
            <motion.span
                className={styles.courseHeader__category}
                variants={fadeUp}
                initial="initial"
                whileInView="whileInView"
                viewport={viewportConfig}
                transition={standardTransition}
            >
                {category.toUpperCase()}
            </motion.span>
            <motion.h1
                className={styles.courseHeader__title}
                variants={fadeUp}
                initial="initial"
                whileInView="whileInView"
                viewport={viewportConfig}
                transition={{ ...standardTransition, delay: 0.1 }}
            >
                {title}
            </motion.h1>
            <motion.p
                className={styles.courseHeader__description}
                variants={fadeUp}
                initial="initial"
                whileInView="whileInView"
                viewport={viewportConfig}
                transition={{ ...standardTransition, delay: 0.2 }}
            >
                {description}
            </motion.p>
        </header>
    );
}
