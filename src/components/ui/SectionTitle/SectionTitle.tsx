import styles from './SectionTitle.module.css';

interface SectionTitleProps {
    title: string;
    subtitle?: string;
    as?: 'h1' | 'h2' | 'h3';
    gradient?: boolean | 'light' | 'dark';
    className?: string; // For wrapper
}

export default function SectionTitle({
    title,
    subtitle,
    as: Tag = 'h2',
    gradient = false,
    className = '',
}: SectionTitleProps) {
    const getGradientClass = () => {
        if (!gradient) return '';
        if (gradient === 'dark') return 'text-gradient-dark';
        return 'text-gradient';
    };

    return (
        <div className={`${styles.sectionTitle} ${className}`}>
            <Tag className={`${styles.sectionTitle__heading} ${getGradientClass()}`}>
                {title}
            </Tag>
            {subtitle && <p className={styles.sectionTitle__subtitle}>{subtitle}</p>}
        </div>
    );
}
