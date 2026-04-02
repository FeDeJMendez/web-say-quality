# Documento de Especificación de Requerimientos del Sistema (SRS)

## Say Quality - Plataforma Web Corporativa

**Versión:** 1.0\
**Fecha:** Febrero 2026\
**Preparado para:** Equipo de Desarrollo - Antigravity (Vibe Coding)

---

## 1. Introducción

### 1.1 Propósito del documento

Este documento establece la especificación completa de requerimientos para la reconstrucción y evolución del sitio web corporativo de Say Quality. Define los requisitos funcionales y no funcionales necesarios para migrar el sitio actual a una arquitectura moderna, escalable y mantenible.

### 1.2 Audiencia

Este documento está dirigido a:

- Equipo de desarrollo (frontend y backend)
- Arquitectos de software
- Diseñadores UI/UX (para fases futuras)
- Product Owner / Stakeholders
- Equipo de QA

### 1.3 Referencias

- Sitio web productivo actual: https://sayquality.com
- Hosting actual: Hostinger
- Stack actual: HTML, CSS, JavaScript básico

---

## 2. Descripción General del Sistema

### 2.1 Perspectiva del producto

Say Quality es una empresa especializada en servicios de testing y calidad de software que ofrece:

- Academia de cursos de testing con emisión de certificados
- Preparación para certificaciones internacionales (ISTQB, etc.)
- Asesoría y consultoría en testing para empresas
- Desarrollo de aplicaciones y sitios web

El sitio web actual funciona como la presencia digital principal de la empresa, proporcionando información institucional, catálogo de servicios y canales de contacto.

### 2.2 Contexto del proyecto

El proyecto surge de la necesidad de modernizar la infraestructura tecnológica del sitio web existente, que actualmente opera con tecnologías básicas (HTML, CSS, JS vanilla). La migración busca establecer una base técnica sólida que permita:

- Mayor facilidad de mantenimiento
- Escalabilidad para futuras funcionalidades
- Mejor rendimiento y SEO
- Preparación para integración de plataforma e-learning

### 2.3 Funciones del producto

**Fase 1 (Actual - Migración técnica):**

- Presentación institucional de la empresa
- Catálogo de cursos y servicios
- Información de certificaciones
- Formularios de contacto
- Navegación responsive

**Fases futuras:**

- Plataforma de e-learning integrada
- Sistema de gestión de usuarios
- Emisión automatizada de certificados
- Pasarela de pagos
- Panel administrativo
- Integración con agentes de IA

---

## 3. Objetivos del Sistema

### 3.1 Objetivo general

Reconstruir el sitio web corporativo de Say Quality utilizando un stack tecnológico moderno que mantenga la identidad visual actual y establezca las bases para una evolución progresiva hacia una plataforma completa de e-learning y gestión de servicios.

### 3.2 Objetivos específicos

**Fase 1 - Migración Técnica:**

1. Replicar exactamente la experiencia visual y funcional del sitio actual
2. Implementar arquitectura escalable y mantenible
3. Mejorar el rendimiento de carga y navegación
4. Optimizar SEO y accesibilidad
5. Establecer buenas prácticas de desarrollo (versionado, testing, CI/CD)
6. Garantizar responsive design en todos los dispositivos

**Objetivos de negocio:**

- Cero impacto negativo en la experiencia del usuario durante la migración
- Base técnica preparada para crecimiento futuro
- Reducción de tiempos de mantenimiento y actualización
- Mejor posicionamiento en buscadores

---

## 4. Alcance

### 4.1 Alcance de la Fase 1 (Migración Técnica)

**INCLUYE:**

- Reconstrucción completa del sitio con stack moderno
- Réplica exacta de diseño visual actual (colores, tipografías, layouts)
- Todas las secciones existentes del sitio productivo
- Formularios de contacto funcionales
- Navegación y estructura de información actual
- Responsive design para todos los dispositivos
- Optimización de imágenes y assets
- Implementación de SEO básico
- Integración con email para formularios
- Deploy en ambiente de producción

**NO INCLUYE (reservado para fases futuras):**

- Plataforma de cursos online con gestión de contenido
- Sistema de autenticación y registro de usuarios
- Pasarela de pagos
- Emisión automatizada de certificados
- Panel administrativo
- Integración con CRM o herramientas de marketing
- Chat o asistente con IA
- Blog o sistema de contenidos dinámicos
- Múltiples idiomas

### 4.2 Criterio de éxito - Fase 1

La Fase 1 se considerará exitosa cuando:

1. El sitio nuevo sea visualmente idéntico al actual
2. Todas las funcionalidades existentes operen correctamente
3. Los formularios envíen correctamente las consultas
4. El sitio sea 100% responsive
5. Las métricas de rendimiento (PageSpeed, Lighthouse) mejoren respecto al actual
6. No existan errores de consola en navegadores principales
7. El SEO se mantenga o mejore (posiciones actuales en Google)

---

## 5. Requerimientos Funcionales

### RF-001: Página de Inicio (Home)

**Prioridad:** Alta\
**Descripción:** La página principal debe presentar la propuesta de valor de Say Quality de manera clara y atractiva.

**Criterios de aceptación:**

- Debe contener sección hero con mensaje principal
- Presentación breve de los servicios principales
- Llamados a la acción (CTAs) claros
- Acceso rápido a secciones principales
- Diseño idéntico al sitio actual en https://sayquality.com

---

### RF-002: Sección "Nosotros" / "Acerca de"

**Prioridad:** Alta\
**Descripción:** Página informativa sobre la empresa, misión, visión y equipo.

**Criterios de aceptación:**

- Descripción de la empresa y su historia
- Misión y visión institucional
- Información del equipo (si aplica en el sitio actual)
- Valores corporativos
- Contenido textual e imágenes exactas del sitio actual

---

### RF-003: Catálogo de Cursos

**Prioridad:** Alta\
**Descripción:** Presentación de la oferta académica de Say Quality.

**Criterios de aceptación:**

- Listado de cursos disponibles con descripción
- Información de cada curso: duración, modalidad, contenido
- Imágenes o íconos representativos
- Llamado a la acción para más información o contacto
- Layout y estructura idénticos al sitio actual
- **Nota:** En Fase 1 no incluye compra online ni inscripción automática

---

### RF-004: Certificaciones Internacionales

**Prioridad:** Media\
**Descripción:** Información sobre preparación para certificaciones profesionales.

**Criterios de aceptación:**

- Listado de certificaciones que se preparan (ISTQB, etc.)
- Descripción de cada programa de preparación
- Beneficios de obtener las certificaciones
- Información de contacto para consultas
- Contenido visual y textual del sitio actual

---

### RF-005: Servicios de Consultoría y Desarrollo

**Prioridad:** Alta\
**Descripción:** Presentación de servicios B2B de la empresa.

**Criterios de aceptación:**

- Descripción de servicios de asesoría en testing
- Información sobre desarrollo de aplicaciones y sitios web
- Metodologías y enfoques de trabajo
- Casos de éxito o testimonios (si existen en el sitio actual)
- Formulario o CTA para solicitar cotización

---

### RF-006: Formulario de Contacto Principal

**Prioridad:** Alta\
**Descripción:** Formulario que permite a visitantes enviar consultas a Say Quality.

**Criterios de aceptación:**

- Campos obligatorios: Nombre, Email, Asunto, Mensaje
- Validación de formato de email
- Validación de campos requeridos
- Mensaje de confirmación tras envío exitoso
- Mensaje de error en caso de fallo
- Envío de email a dirección corporativa configurada
- Protección anti-spam básica (honeypot o similar)
- Diseño y ubicación idénticos al sitio actual

---

### RF-007: Información de Contacto

**Prioridad:** Media\
**Descripción:** Página o sección con datos de contacto de la empresa.

**Criterios de aceptación:**

- Dirección física (si aplica)
- Teléfonos de contacto
- Email corporativo
- Enlaces a redes sociales
- Horarios de atención (si aplica)
- Mapa de ubicación (si existe en el sitio actual)

---

### RF-008: Navegación Principal

**Prioridad:** Alta\
**Descripción:** Sistema de navegación que permite acceder a todas las secciones del sitio.

**Criterios de aceptación:**

- Menú de navegación principal en header
- Estructura de menú idéntica al sitio actual
- Indicador visual de página activa
- Comportamiento responsive: menú hamburguesa en móvil
- Accesibilidad: navegación por teclado
- Smooth scroll a secciones (si aplica en el sitio actual)

---

### RF-009: Footer

**Prioridad:** Media\
**Descripción:** Pie de página con información secundaria y enlaces relevantes.

**Criterios de aceptación:**

- Enlaces a secciones principales
- Información de contacto resumida
- Enlaces a redes sociales
- Copyright y año actualizado
- Políticas legales (si existen en el sitio actual)
- Diseño y contenido idénticos al sitio actual

---

### RF-010: Responsive Design

**Prioridad:** Alta\
**Descripción:** El sitio debe ser completamente funcional y visualmente correcto en todos los dispositivos.

**Criterios de aceptación:**

- Breakpoints principales: mobile (< 768px), tablet (768-1024px), desktop (> 1024px)
- Imágenes adaptativas según tamaño de pantalla
- Texto legible sin zoom en dispositivos móviles
- Botones y enlaces con área táctil adecuada (mínimo 44x44px)
- Menú de navegación adaptado a mobile
- Formularios usables en pantallas pequeñas
- Testing en: Chrome mobile, Safari iOS, navegadores Android

---

## 6. Requerimientos No Funcionales

### RNF-001: Rendimiento

**Descripción:** El sitio debe cargar rápidamente y ofrecer una experiencia fluida.

**Criterios:**

- Tiempo de carga inicial (First Contentful Paint): < 1.5s
- Largest Contentful Paint: < 2.5s
- Time to Interactive: < 3.5s
- Cumulative Layout Shift: < 0.1
- PageSpeed Insights score: > 85 (móvil y desktop)
- Optimización de imágenes (WebP, lazy loading)
- Minificación de CSS y JavaScript
- Caché de assets estáticos

---

### RNF-002: SEO (Search Engine Optimization)

**Descripción:** El sitio debe estar optimizado para motores de búsqueda.

**Criterios:**

- Meta tags apropiados en todas las páginas (title, description)
- Estructura semántica HTML5
- URLs amigables y descriptivas
- Sitemap.xml generado
- Robots.txt configurado
- Open Graph tags para redes sociales
- Schema.org markup para información de negocio
- Encabezados jerárquicos correctos (H1, H2, H3...)
- Textos alt en todas las imágenes
- Lighthouse SEO score: > 90

---

### RNF-003: Accesibilidad

**Descripción:** El sitio debe ser accesible para usuarios con diferentes capacidades.

**Criterios:**

- Cumplimiento WCAG 2.1 nivel AA (mínimo)
- Contraste de colores adecuado (ratio 4.5:1 para texto normal)
- Navegación completa por teclado
- Etiquetas ARIA donde sea necesario
- Alternativas textuales para contenido no textual
- Lighthouse Accessibility score: > 90
- Testing con lectores de pantalla (NVDA, JAWS o VoiceOver)

---

### RNF-004: Compatibilidad de Navegadores

**Descripción:** El sitio debe funcionar correctamente en navegadores modernos.

**Criterios de compatibilidad:**

- Chrome (últimas 2 versiones)
- Firefox (últimas 2 versiones)
- Safari (últimas 2 versiones)
- Edge (últimas 2 versiones)
- Chrome Mobile / Safari iOS (últimas versiones)
- Testing en sistemas operativos: Windows, macOS, iOS, Android

---

### RNF-005: Seguridad

**Descripción:** El sitio debe implementar medidas de seguridad básicas.

**Criterios:**

- Certificado SSL/TLS válido (HTTPS)
- Protección contra XSS (Cross-Site Scripting)
- Protección CSRF en formularios
- Sanitización de inputs en formularios
- Headers de seguridad configurados (CSP, X-Frame-Options, etc.)
- Protección anti-spam en formularios
- No exponer información sensible en código cliente

---

### RNF-006: Mantenibilidad

**Descripción:** El código debe ser limpio, documentado y fácil de mantener.

**Criterios:**

- Código organizado en componentes/módulos
- Nombres de variables y funciones descriptivos
- Comentarios en secciones complejas
- Separación de responsabilidades (HTML/CSS/JS lógicos)
- Estándares de código consistentes (linter configurado)
- README con instrucciones de instalación y desarrollo
- Documentación de componentes principales

---

### RNF-007: Escalabilidad

**Descripción:** La arquitectura debe permitir crecimiento futuro sin refactorización mayor.

**Criterios:**

- Estructura de proyecto modular
- Separación clara entre componentes de presentación y lógica
- Preparado para integración con APIs
- Diseño que permita agregar nuevas secciones fácilmente
- Sistema de componentes reutilizables
- Configuración externalizada (no hardcodeada)

---

### RNF-008: Hosting y Deploy

**Descripción:** Requisitos de infraestructura y despliegue.

**Criterios:**

- Compatible con Hostinger (hosting actual)
- Proceso de deploy documentado
- Posibilidad de CI/CD (opcional en Fase 1)
- Backup del sitio anterior antes del deploy
- Plan de rollback en caso de problemas
- Configuración de dominio: https://sayquality.com

---

## 7. Restricciones

### 7.1 Restricciones de diseño

- **Identidad visual inmutable:** No se puede modificar colores, tipografías, layouts ni elementos visuales en la Fase 1. El usuario final no debe notar cambios visuales.
- **Paridad funcional:** Toda funcionalidad existente en el sitio actual debe replicarse exactamente.

### 7.2 Restricciones técnicas

- **Hosting:** Debe ser compatible con Hostinger (hosting actual)
- **Dominio:** Mantener https://sayquality.com
- **Email:** Utilizar servicio de email existente para formularios

### 7.3 Restricciones de alcance

- **Sin backend complejo en Fase 1:** No se implementará base de datos, autenticación de usuarios ni gestión de contenido dinámico
- **Sin pasarela de pagos:** Los cursos no se podrán comprar online en esta fase
- **Sin plataforma e-learning:** El contenido de cursos no estará disponible online

### 7.4 Restricciones temporales

- La Fase 1 debe completarse y desplegarse antes de comenzar desarrollo de funcionalidades nuevas
- Período de testing paralelo: el sitio actual debe permanecer accesible hasta validación completa del nuevo

---

## 8. Suposiciones

### 8.1 Suposiciones de negocio

- Say Quality cuenta con todos los derechos sobre contenido textual e imágenes del sitio actual
- Existe acceso a todo el contenido y assets del sitio actual
- El dominio sayquality.com y hosting en Hostinger están activos y accesibles
- Existe una dirección de email corporativa configurada para recepción de formularios

### 8.2 Suposiciones técnicas

- El equipo de desarrollo tiene acceso completo al código fuente actual
- Existe acceso a credenciales de hosting y dominio
- El servicio de email para formularios está operativo
- No hay integraciones críticas con sistemas externos en el sitio actual que deban migrarse

### 8.3 Suposiciones de usuario

- Los usuarios actuales del sitio no deben notar cambios durante la migración
- El tráfico actual del sitio no sufrirá interrupciones significativas
- Las posiciones SEO actuales no se verán afectadas negativamente

---

## 9. Fases del Proyecto

### Fase 1: Migración Técnica (ACTUAL - Prioridad Máxima)

**Objetivo:** Reconstruir el sitio con stack moderno manteniendo identidad visual y funcionalidades exactas.

**Entregables:**

- Sitio web completo con stack moderno
- Réplica visual exacta del sitio actual
- Todas las funcionalidades operativas
- Deploy en producción (https://sayquality.com)
- Documentación técnica básica
- Testing de QA completo

**Duración estimada:** A definir por equipo de desarrollo

**Criterios de salida:**

- Aprobación visual por stakeholders
- Testing funcional completo
- Métricas de rendimiento mejoradas
- SEO mantenido o mejorado

---

### Fase 2: Plataforma E-Learning (FUTURA)

**Objetivo:** Implementar sistema completo de gestión de cursos online.

**Funcionalidades incluidas:**

- Sistema de gestión de usuarios (registro, login, perfiles)
- Catálogo de cursos con contenido multimedia
- Reproductor de video integrado
- Sistema de evaluaciones y quizzes
- Tracking de progreso del estudiante
- Certificados digitales descargables
- Panel de estudiante

**Requisitos técnicos adicionales:**

- Base de datos (PostgreSQL, MySQL o similar)
- Sistema de autenticación (JWT, OAuth)
- Almacenamiento de archivos (videos, PDFs)
- CDN para contenido multimedia

---

### Fase 3: Comercialización y Pagos (FUTURA)

**Objetivo:** Habilitar venta online de cursos y servicios.

**Funcionalidades incluidas:**

- Carrito de compras
- Integración con pasarela de pagos (Stripe, MercadoPago, PayPal, etc.)
- Gestión de órdenes y facturas
- Sistema de cupones y descuentos
- Múltiples métodos de pago
- Confirmación automática por email

---

### Fase 4: Panel Administrativo (FUTURA)

**Objetivo:** Herramientas de gestión para administradores de Say Quality.

**Funcionalidades incluidas:**

- Dashboard con métricas clave
- Gestión de cursos (crear, editar, eliminar)
- Gestión de usuarios y estudiantes
- Reportes de ventas y estudiantes
- Gestión de contenido del sitio
- Configuración de certificados
- Moderación de consultas

---

### Fase 5: Integraciones Avanzadas (FUTURA)

**Objetivo:** Integrar tecnologías avanzadas y herramientas externas.

**Funcionalidades incluidas:**

- Integración con CRM (HubSpot, Salesforce, etc.)
- Agentes de IA para atención al cliente
- Chatbot inteligente
- Email marketing automatizado
- Analytics avanzado
- Integración con Zoom/Meet para clases en vivo
- API pública para integraciones

---

### Fase 6: Internacionalización (FUTURA - OPCIONAL)

**Objetivo:** Expandir alcance a mercados de habla inglesa u otros idiomas.

**Funcionalidades incluidas:**

- Sitio multi-idioma (español, inglés, etc.)
- Gestión de contenido traducido
- Detección automática de idioma
- Selector de idioma
- Adaptación de moneda según región

---

## 10. Criterios de Aceptación Generales

### 10.1 Criterios técnicos

- ✅ El código pasa todos los tests unitarios y de integración
- ✅ No existen errores de consola en navegadores compatibles
- ✅ Lighthouse scores superan los mínimos establecidos
- ✅ El sitio es 100% responsive
- ✅ Formularios funcionan correctamente
- ✅ Navegación es intuitiva y sin errores

### 10.2 Criterios visuales

- ✅ Aprobación visual por stakeholders de Say Quality
- ✅ Colores exactos del sitio actual (códigos hex verificados)
- ✅ Tipografías idénticas
- ✅ Espaciados y márgenes consistentes
- ✅ Imágenes y assets en alta calidad

### 10.3 Criterios de negocio

- ✅ Cero quejas de usuarios por cambios visuales
- ✅ Mantenimiento o mejora de posiciones SEO
- ✅ Métricas de conversión (formularios enviados) mantenidas o mejoradas
- ✅ Tiempo de carga mejorado respecto al sitio actual

---

## 11. Glosario de Términos

| Término | Definición |
| :-- | :-- |
| **CTA** (Call To Action) | Botón o enlace que invita al usuario a realizar una acción específica |
| **Responsive Design** | Diseño web que se adapta a diferentes tamaños de pantalla |
| **SEO** | Search Engine Optimization - optimización para motores de búsqueda |
| **SSL/TLS** | Protocolo de seguridad para conexiones HTTPS |
| **WCAG** | Web Content Accessibility Guidelines - estándares de accesibilidad web |
| **XSS** | Cross-Site Scripting - vulnerabilidad de seguridad web |
| **CSRF** | Cross-Site Request Forgery - ataque de falsificación de peticiones |
| **Lazy Loading** | Técnica de carga diferida de recursos |
| **Lighthouse** | Herramienta de Google para auditoría de sitios web |
| **First Contentful Paint** | Métrica que mide cuándo aparece el primer contenido visible |

---

## 12. Aprobaciones

| **Rol** | **Nombre** | **Firma** | **Fecha** |
| :-- | :-- | :-- | :-- |
| Product Owner | | | |
| Arquitecto de Software | | | |
| Tech Lead | | | |

---

## 13. Control de Versiones

| **Versión** | **Fecha** | **Autor** | **Descripción** |
| :-- | :-- | :-- | :-- |
| 1.0 | Feb 2026 | Analista Funcional | Versión inicial del SRS |

---

*Fin del documento*

---

## Notas para Antigravity (Vibe Coding)

Este documento está preparado para ser utilizado como base en un proceso de desarrollo con IA. Recomendaciones:

1. **Comenzar por la Fase 1 exclusivamente** - no implementar funcionalidades futuras
2. **Crawlear el sitio actual** (https://sayquality.com) para obtener estructura exacta
3. **Extraer assets visuales**: colores, tipografías, imágenes
4. **Validar responsive** en cada componente antes de avanzar
5. **Testing incremental** - probar cada sección antes de continuar
6. **Mantener paridad visual absoluta** - cualquier duda, consultar con stakeholder
