import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { COURSES, COMBOS } from '@/constants';
import type { Course, Combo } from '@/constants';
import CourseHeader from '@/components/course-detail/CourseHeader';
import CourseBenefits from '@/components/course-detail/CourseBenefits';
import CoursePricingCard from '@/components/course-detail/CoursePricingCard';
import CourseInfoSections from '@/components/course-detail/CourseInfoSections';
import styles from './course-info.module.css';

type CourseOrCombo = Course | Combo;

function findBySlug(slug: string): CourseOrCombo | undefined {
    return (
        COURSES.find((c) => c.slug === slug) ?? COMBOS.find((c) => c.slug === slug)
    );
}

export function generateStaticParams() {
    const courseSlugs = COURSES.map((c) => ({ slug: c.slug }));
    const comboSlugs = COMBOS.map((c) => ({ slug: c.slug }));
    return [...courseSlugs, ...comboSlugs];
}

export async function generateMetadata({
    params,
}: {
    params: { slug: string };
}): Promise<Metadata> {
    const { slug } = params;
    const item = findBySlug(slug);
    if (!item) return { title: 'Curso no encontrado' };

    return {
        title: `${item.title} - Detalles del Curso`,
        description: item.shortDescription,
    };
}

export default function CourseInfoPage({
    params,
}: {
    params: { slug: string };
}) {
    const { slug } = params;
    const item = findBySlug(slug);

    if (!item) {
        notFound();
    }

    const isCourse = item.type === 'course';
    
    const category = isCourse ? (item as Course).category : (item as Combo).category;
    const benefits = item.learningOutcomes;
    const duration = isCourse ? (item as Course).duration : (item as Combo).duration;

    return (
        <div className={styles.courseContainer}>
            <CourseHeader 
                category={category}
                title={item.title}
                description={item.fullDescription}
            />

            <main className={styles.courseMain}>
                <div className={styles.courseMain__content}>
                    <CourseBenefits benefits={benefits} />
                </div>
                
                <div className={styles.courseMain__aside}>
                    <CoursePricingCard 
                        priceUSD={item.priceUSD}
                        priceARS={item.priceARS}
                        duration={duration}
                    />
                </div>
            </main>

            <CourseInfoSections />
        </div>
    );
}
