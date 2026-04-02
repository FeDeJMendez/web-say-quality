import Image from 'next/image';
import HeroParticles from '@/components/sections/Hero/HeroParticles';
import Button from '@/components/ui/Button/Button';
import Card from '@/components/ui/Card/Card';
import SectionTitle from '@/components/ui/SectionTitle/SectionTitle';
import { STRATEGIC_ALLIANCES, TRUSTED_BY, ENABLE_LABS } from '@/constants';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <HeroParticles />
        <div className={styles.hero__container}>
          <div className={styles.hero__content}>
            <h1 className={`${styles.hero__title} text-gradient-dark`}>Destapa tu Potencial</h1>
            <p className={styles.hero__subtitle}>
              Educación de alta calidad y accesible para todos. Impulsamos tu crecimiento personal y
              te certificamos para tu éxito profesional.
            </p>
            <div className={styles.hero__actions}>
              <Button as="link" href="/academy" variant="primary" size="lg">
                Explorar Cursos
              </Button>
              {ENABLE_LABS && (
                <Button as="link" href="/labs" variant="secondary" size="lg">
                  Soluciones Labs
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className={styles.welcome}>
        <div className={styles.welcome__container}>
          <div className={styles.welcome__imageWrapper}>
            <Image
              src="/images/photo-1522202176988-66273c2fd55f.jpg"
              alt="Estudiantes trabajando juntos"
              width={600}
              height={400}
              className={styles.welcome__image}
            />
          </div>
          <div className={styles.welcome__content}>
            <h2 className={styles.welcome__title}>Bienvenidos a Say Quality</h2>
            <p className={styles.welcome__text}>
              Más que una academia, somos una comunidad de crecimiento integral basada en la
              innovación y la transparencia.
            </p>
            <p className={styles.welcome__text}>
              Te equipamos con las certificaciones globales más demandadas para que alcances tus
              objetivos profesionales y personales.
            </p>
            <div className={styles.welcome__actions}>
              <Button as="link" href="/about" variant="outline">
                Conoce nuestra historia
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Experts / Services Section */}
      <section className={styles.services}>
        <div className={styles.services__container}>
          <SectionTitle
            title="Expertos Detrás de Cada Decisión"
            subtitle="Nuestro equipo está formado por líderes de la industria apasionados por compartir su conocimiento."
          />
          <div className={styles.services__grid}>
            <Card
              title="SQ Academy"
              description="El camino más completo para iniciar o escalar tu carrera en Quality Assurance (QA). Formación práctica que te prepara para el empleo."
              icon={
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
                  />
                </svg>
              }
            />
            <Card
              title="Crecimiento Integral y Comunidad"
              description="Más que clases, somos el espacio que impulsa tu crecimiento personal. Una comunidad de apoyo, transparencia y networking esencial para tu éxito duradero."
              icon={
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
                  />
                </svg>
              }
            />
            <Card
              title="Certificación Validada"
              description="Te brindamos la formación precisa para que puedas obtener las certificaciones más reconocidas a nivel internacional. Tu conocimiento, validado por los líderes de la industria."
              icon={
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z"
                  />
                </svg>
              }
            />
          </div>
        </div>
      </section>

      {/* Partners Section (Alianzas Estratégicas) */}
      <section className={styles.partners}>
        <div className={styles.partners__container}>
          <h2 className={styles.partners__title}>Alianzas estratégicas</h2>
          <div className={styles.partners__gridAlliances}>
            {STRATEGIC_ALLIANCES.map((logo) => {
              const content = (
                <Image
                  src={logo.src}
                  alt={`Logo de ${logo.name}`}
                  width={240}
                  height={240}
                  className={styles.partners__logoItem}
                  style={{ objectFit: 'contain' }}
                />
              );

              if (logo.url) {
                return (
                  <a
                    key={logo.name}
                    href={logo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.partners__logoLink}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div key={logo.name} className={styles.partners__logoWrapper}>
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Section (Confían en nosotros) */}
      <section className={styles.trust}>
        <div className={styles.trust__container}>
          <h2 className={styles.trust__title}>Confían en nosotros</h2>
          <div className={styles.partners__gridTrust}>
            {TRUSTED_BY.map((logo) => {
              const content = (
                <Image
                  src={logo.src}
                  alt={`Logo de ${logo.name}`}
                  width={200}
                  height={120}
                  className={styles.partners__logoItem}
                  style={{ objectFit: 'contain' }}
                />
              );

              if (logo.url) {
                return (
                  <a
                    key={logo.name}
                    href={logo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.partners__logoLink}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div key={logo.name} className={styles.partners__logoWrapper}>
                  {content}
                </div>
              );
            })}
          </div>
          <p className={styles.trust__subtitle}>
            Elevando el estándar de la educación tecnológica y el desarrollo de software.
          </p>
        </div>
      </section>
    </>
  );
}
