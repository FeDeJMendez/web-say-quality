'use client';

import { useState, type FormEvent } from 'react';
import Button from '@/components/ui/Button/Button';
import { COURSES, COMBOS } from '@/constants';
import { sendEnrollmentEmail } from '@/services/email';
import styles from './enrollment.module.css';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface FormErrors {
    name?: string;
    email?: string;
    phone?: string;
    courseOrCombo?: string;
    country?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALL_OPTIONS = [
    ...COURSES.map((c) => ({ value: c.slug, label: c.title, group: 'Cursos' })),
    ...COMBOS.map((c) => ({ value: c.slug, label: c.title, group: 'Combos' })),
];

function validateForm(data: {
    name: string;
    email: string;
    phone: string;
    courseOrCombo: string;
    country: string;
}): FormErrors {
    const errors: FormErrors = {};

    if (!data.name.trim()) errors.name = 'El nombre es obligatorio.';
    if (!data.email.trim()) {
        errors.email = 'El email es obligatorio.';
    } else if (!EMAIL_REGEX.test(data.email)) {
        errors.email = 'Ingresa un email válido.';
    }
    if (!data.phone.trim()) errors.phone = 'El teléfono es obligatorio.';
    if (!data.courseOrCombo) errors.courseOrCombo = 'Seleccioná un curso o combo.';
    if (!data.country.trim()) errors.country = 'El país es obligatorio.';

    return errors;
}

export default function EnrollmentPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        courseOrCombo: '',
        country: '',
        honeypot: '',
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [status, setStatus] = useState<FormStatus>('idle');

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name as keyof FormErrors]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (formData.honeypot) { setStatus('success'); return; }

        const validationErrors = validateForm(formData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setStatus('loading');

        try {
            const selectedOption = ALL_OPTIONS.find((o) => o.value === formData.courseOrCombo);
            await sendEnrollmentEmail({
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                courseOrCombo: selectedOption?.label ?? formData.courseOrCombo,
                country: formData.country,
            });
            setStatus('success');
            setFormData({ name: '', email: '', phone: '', courseOrCombo: '', country: '', honeypot: '' });
        } catch {
            setStatus('error');
        }
    };

    return (
        <>
            {/* Steps */}
            <section className={styles.enrollment__steps}>
                <div className={styles.enrollment__stepsContainer}>
                    <h2 className={styles.enrollment__stepsTitle}>Pasos a Seguir para Inscribirte</h2>
                    <div className={styles.enrollment__stepsGrid}>
                        <div className={styles.enrollment__step}>
                            <div className={styles.enrollment__stepNumber}>1</div>
                            <h3 className={styles.enrollment__stepTitle}>Completa el Formulario</h3>
                            <p className={styles.enrollment__stepText}>
                                Rellena el formulario que aparece debajo con todos tus datos. Esto inicia el proceso
                                para que te enviemos la información de pago.
                            </p>
                        </div>
                        <div className={styles.enrollment__step}>
                            <div className={styles.enrollment__stepNumber}>2</div>
                            <h3 className={styles.enrollment__stepTitle}>Recibe y Abona el Link</h3>
                            <p className={styles.enrollment__stepText}>
                                En las próximas horas, recibirás un correo electrónico con el link de pago, adaptado
                                a tu moneda local o país de residencia.
                            </p>
                        </div>
                        <div className={styles.enrollment__step}>
                            <div className={styles.enrollment__stepNumber}>3</div>
                            <h3 className={styles.enrollment__stepTitle}>¡Inscripción Completa!</h3>
                            <p className={styles.enrollment__stepText}>
                                Una vez que el pago sea acreditado, tu inscripción estará completa. Cuando se acerque
                                la fecha de comienzo del curso, se te enviará el link para unirte al grupo exclusivo
                                de alumnos.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Enrollment Form */}
            <section className={styles.enrollment__formSection}>
                <div className={styles.enrollment__formContainer}>
                    <h1 className={`${styles.enrollment__formTitle} text-gradient`}>Inscríbete al Curso</h1>
                    <p className={styles.enrollment__formNote}>
                        ⚠️ Solo puedes seleccionar módulos para esta opción.
                    </p>

                    <form className={styles.enrollment__form} onSubmit={handleSubmit} noValidate>
                        {/* Honeypot */}
                        <div className={styles.enrollment__honeypot} aria-hidden="true">
                            <input type="text" name="honeypot" value={formData.honeypot} onChange={handleChange} tabIndex={-1} autoComplete="off" />
                        </div>

                        <div className={styles.enrollment__formGroup}>
                            <label htmlFor="enrollment-name" className={styles.enrollment__label}>Nombre completo *</label>
                            <input type="text" id="enrollment-name" name="name" value={formData.name} onChange={handleChange} className={styles.enrollment__input} required autoComplete="name" />
                            {errors.name && <p className={styles.enrollment__error}>{errors.name}</p>}
                        </div>

                        <div className={styles.enrollment__formGroup}>
                            <label htmlFor="enrollment-email" className={styles.enrollment__label}>Email *</label>
                            <input type="email" id="enrollment-email" name="email" value={formData.email} onChange={handleChange} className={styles.enrollment__input} required autoComplete="email" />
                            {errors.email && <p className={styles.enrollment__error}>{errors.email}</p>}
                        </div>

                        <div className={styles.enrollment__formGroup}>
                            <label htmlFor="enrollment-phone" className={styles.enrollment__label}>Teléfono *</label>
                            <input type="tel" id="enrollment-phone" name="phone" value={formData.phone} onChange={handleChange} className={styles.enrollment__input} required autoComplete="tel" />
                            {errors.phone && <p className={styles.enrollment__error}>{errors.phone}</p>}
                        </div>

                        <div className={styles.enrollment__formGroup}>
                            <label htmlFor="enrollment-country" className={styles.enrollment__label}>País *</label>
                            <input type="text" id="enrollment-country" name="country" value={formData.country} onChange={handleChange} className={styles.enrollment__input} required autoComplete="country-name" />
                            {errors.country && <p className={styles.enrollment__error}>{errors.country}</p>}
                        </div>

                        <div className={styles.enrollment__formGroup}>
                            <label htmlFor="enrollment-course" className={styles.enrollment__label}>Curso o Combo *</label>
                            <select id="enrollment-course" name="courseOrCombo" value={formData.courseOrCombo} onChange={handleChange} className={styles.enrollment__input} required>
                                <option value="">Seleccionar...</option>
                                <optgroup label="Cursos">
                                    {COURSES.map((c) => (
                                        <option key={c.slug} value={c.slug}>{c.title}</option>
                                    ))}
                                </optgroup>
                                <optgroup label="Combos">
                                    {COMBOS.map((c) => (
                                        <option key={c.slug} value={c.slug}>{c.title}</option>
                                    ))}
                                </optgroup>
                            </select>
                            {errors.courseOrCombo && <p className={styles.enrollment__error}>{errors.courseOrCombo}</p>}
                        </div>

                        <Button type="submit" variant="primary" fullWidth disabled={status === 'loading'}>
                            {status === 'loading' ? 'Enviando...' : 'Inscribirme'}
                        </Button>

                        {status === 'success' && (
                            <p className={styles.enrollment__success}>
                                ¡Solicitud enviada! Recibirás un email con los pasos para completar tu inscripción.
                            </p>
                        )}
                        {status === 'error' && (
                            <p className={styles.enrollment__errorMessage}>
                                Hubo un error. Por favor, intenta nuevamente o escribinos a info@sayquality.com.
                            </p>
                        )}
                    </form>
                </div>
            </section>
        </>
    );
}
