import styles from './Card.module.css';

interface CardProps {
    title: string;
    description: string;
    icon?: React.ReactNode;
    children?: React.ReactNode;
    variant?: 'default' | 'course';
    className?: string;
}

export default function Card({
    title,
    description,
    icon,
    children,
    variant = 'default',
    className = '',
}: CardProps) {
    return (
        <div
            className={`${styles.card} ${variant === 'course' ? styles['card--course'] : ''} ${className}`}
        >
            {icon && <div className={styles.card__icon}>{icon}</div>}
            <h3 className={styles.card__title}>{title}</h3>
            <p className={styles.card__description}>{description}</p>
            {children && <div className={styles.card__action}>{children}</div>}
        </div>
    );
}
