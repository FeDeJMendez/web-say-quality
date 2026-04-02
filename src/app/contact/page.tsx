'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button/Button';
import { fadeUp, standardTransition, viewportConfig } from '@/constants/animations';
import styles from './contact.module.css';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/d014d8eeb6c78fdf2c65a5024f4831f1';

function validateForm(data: {
    name: string;
    email: string;
    message: string;
}): FormErrors {
    const errors: FormErrors = {};

    if (!data.name.trim()) {
        errors.name = 'El nombre es obligatorio.';
    }

    if (!data.email.trim()) {
        errors.email = 'El email es obligatorio.';
    } else if (!EMAIL_REGEX.test(data.email)) {
        errors.email = 'Ingresa un email válido.';
    }

    if (!data.message.trim()) {
        errors.message = 'El mensaje es obligatorio.';
    }

    return errors;
}

export default function ContactPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
        honeypot: '',
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [status, setStatus] = useState<FormStatus>('idle');

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if (errors[name as keyof FormErrors]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        /* Anti-spam: if honeypot is filled, silently reject */
        if (formData.honeypot) {
            setStatus('success');
            return;
        }

        const validationErrors = validateForm(formData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setStatus('loading');

        try {
            const response = await fetch(FORMSUBMIT_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    _subject: 'Nuevo mensaje desde Say Quality',
                    _captcha: 'false',
                    _template: 'table',
                }),
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '', honeypot: '' });

                /* Redirect to /gracias after 1.5 seconds to show the success message briefly */
                setTimeout(() => {
                    router.push('/gracias');
                }, 1500);
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    return (
        <>
            {/* Hero */}
            <section className={styles.contact__hero}>
                <div className={styles.contact__heroContainer}>
                    <motion.h1
                        className={`${styles.contact__heroTitle} text-gradient-dark`}
                        variants={fadeUp}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={viewportConfig}
                        transition={standardTransition}
                    >
                        Contáctanos
                    </motion.h1>
                </div>
            </section>

            {/* Form */}
            <section className={styles.contact__formSection}>
                <div className={styles.contact__formContainer}>
                    <motion.form
                        className={styles.contact__form}
                        onSubmit={handleSubmit}
                        noValidate
                        variants={fadeUp}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={viewportConfig}
                        transition={{ ...standardTransition, delay: 0.2 }}
                    >
                        {/* Hidden Fields for FormSubmit (when using standard submit) */}
                        <input type="hidden" name="_subject" value="Nuevo mensaje desde Say Quality" />
                        <input type="hidden" name="_captcha" value="false" />
                        <input type="hidden" name="_next" value="http://localhost:3000/gracias" />

                        {/* Honeypot */}
                        <div className={styles.contact__honeypot} aria-hidden="true">
                            <label htmlFor="contact-website">No completar</label>
                            <input
                                type="text"
                                id="contact-website"
                                name="honeypot"
                                value={formData.honeypot}
                                onChange={handleChange}
                                tabIndex={-1}
                                autoComplete="off"
                            />
                        </div>

                        <div className={styles.contact__formGroup}>
                            <label htmlFor="contact-name" className={styles.contact__label}>
                                Nombre Completo
                            </label>
                            <input
                                type="text"
                                id="contact-name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className={styles.contact__input}
                                placeholder="Tu nombre"
                                required
                                autoComplete="name"
                            />
                            {errors.name && <p className={styles.contact__error}>{errors.name}</p>}
                        </div>

                        <div className={styles.contact__formGroup}>
                            <label htmlFor="contact-email" className={styles.contact__label}>
                                Email
                            </label>
                            <input
                                type="email"
                                id="contact-email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={styles.contact__input}
                                placeholder="tu@email.com"
                                required
                                autoComplete="email"
                            />
                            {errors.email && <p className={styles.contact__error}>{errors.email}</p>}
                        </div>

                        <div className={styles.contact__formGroup}>
                            <label htmlFor="contact-message" className={styles.contact__label}>
                                Mensaje
                            </label>
                            <textarea
                                id="contact-message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                className={styles.contact__textarea}
                                placeholder="¿En qué podemos ayudarte?"
                                required
                            />
                            {errors.message && <p className={styles.contact__error}>{errors.message}</p>}
                        </div>

                        <Button type="submit" variant="primary" fullWidth disabled={status === 'loading'}>
                            {status === 'loading' ? 'Enviando...' : 'Enviar Mensaje'}
                        </Button>

                        {status === 'success' && (
                            <p className={styles.contact__success}>
                                Mensaje enviado correctamente. Redirigiendo...
                            </p>
                        )}

                        {status === 'error' && (
                            <p className={styles.contact__errorMessage}>
                                Hubo un error al enviar el mensaje. Por favor, intenta nuevamente o contactanos
                                directamente a info@sayquality.com.
                            </p>
                        )}
                    </motion.form>
                </div>
            </section>
        </>
    );
}
