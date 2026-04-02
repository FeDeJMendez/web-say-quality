/**
 * Email service abstraction.
 *
 * In Phase 1, this uses EmailJS (client-side, no backend required).
 * The implementation can be swapped in future phases without touching components.
 *
 * To configure:
 * 1. Create an EmailJS account at https://www.emailjs.com
 * 2. Set up a service connected to the Say Quality Gmail/corporate email
 * 3. Create templates for contact and enrollment
 * 4. Add the credentials to .env.local (see .env.example)
 */

interface ContactEmailData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

interface EnrollmentEmailData {
    name: string;
    email: string;
    phone: string;
    courseOrCombo: string;
    country: string;
}

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? '';
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? '';
const CONTACT_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID_CONTACT ?? '';
const ENROLLMENT_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID_ENROLLMENT ?? '';

const EMAILJS_API_URL = 'https://api.emailjs.com/api/v1.0/email/send';

async function sendEmail(templateId: string, templateParams: Record<string, string>): Promise<void> {
    const response = await fetch(EMAILJS_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            service_id: SERVICE_ID,
            template_id: templateId,
            user_id: PUBLIC_KEY,
            template_params: templateParams,
        }),
    });

    if (!response.ok) {
        throw new Error('Error al enviar el email. Por favor, intenta nuevamente.');
    }
}

export async function sendContactEmail(data: ContactEmailData): Promise<void> {
    await sendEmail(CONTACT_TEMPLATE_ID, {
        from_name: data.name,
        from_email: data.email,
        subject: data.subject,
        message: data.message,
    });
}

export async function sendEnrollmentEmail(data: EnrollmentEmailData): Promise<void> {
    await sendEmail(ENROLLMENT_TEMPLATE_ID, {
        from_name: data.name,
        from_email: data.email,
        phone: data.phone,
        course: data.courseOrCombo,
        country: data.country,
    });
}
