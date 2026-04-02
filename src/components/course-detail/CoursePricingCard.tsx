"use client";

import { motion } from 'framer-motion';
import { fadeRight, standardTransition, viewportConfig } from '@/constants/animations';
import Button from '@/components/ui/Button/Button';
import styles from '@/app/course-info/[slug]/course-info.module.css';

interface CoursePricingCardProps {
    priceUSD: number | string;
    priceARS: number | string;
    duration: string;
}

export default function CoursePricingCard({ priceUSD, priceARS, duration }: CoursePricingCardProps) {
    const isBonus = typeof priceUSD === 'string';

    const formattedARS = !isBonus 
        ? new Intl.NumberFormat('es-AR', {
            style: 'currency',
            currency: 'ARS',
            minimumFractionDigits: 0,
        }).format(priceARS as number)
        : priceARS;

    return (
        <motion.aside
            className={styles.pricingCard}
            variants={fadeRight}
            initial="initial"
            whileInView="whileInView"
            viewport={viewportConfig}
            transition={{ ...standardTransition, delay: 0.3 }}
        >
            <div className={styles.pricingCard__priceContainer}>
                <span className={isBonus ? styles.pricingCard__bonus : styles.pricingCard__usd}>
                    {isBonus ? priceUSD : `$${priceUSD}`}
                </span>
                <span className={styles.pricingCard__ars}>
                    {isBonus ? priceARS : `o ${formattedARS}`}
                </span>
            </div>
            
            <div className={styles.pricingCard__duration}>
                <span>Duración: {duration}</span>
            </div>

            <Button as="link" href="/enrollment" variant="primary" size="lg" className={styles.pricingCard__button}>
                Inscríbete Ahora
            </Button>

            <p className={styles.pricingCard__note}>
                Cupos limitados. Garantía de satisfacción.
            </p>
        </motion.aside>
    );
}
