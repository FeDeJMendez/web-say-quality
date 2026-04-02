# Say Quality Web

Sitio web institucional y académico desarrollado para **Say Quality**,
enfocado en la presentación de servicios, cursos y contacto con
potenciales alumnos.

------------------------------------------------------------------------

## Tecnologías utilizadas

-   Next.js 14
-   TypeScript
-   React
-   CSS Modules
-   React Hook Form

------------------------------------------------------------------------

## Instalación y ejecución

1.  Clonar el repositorio:

``` bash
git clone https://github.com/FeDeJMendez/web-say-quality.git
cd web-say-quality
```

2.  Instalar dependencias:

``` bash
npm install
```

3.  Ejecutar en entorno de desarrollo:

``` bash
npm run dev
```

4.  Abrir en el navegador:

http://localhost:3000

------------------------------------------------------------------------

## Build para producción

Este proyecto está preparado para exportación estática (ideal para
Hostinguer).

``` bash
npm run build
```

Luego:

``` bash
npm run export
```

Los archivos finales se generan en la carpeta:

/out

Estos archivos pueden subirse directamente a un hosting tradicional.

------------------------------------------------------------------------

## Formulario de contacto

Actualmente implementado con FormSubmit:

-   Permite envío de mensajes sin backend
-   Compatible con hosting estático

Futuro: 
- Integración con base de datos (Supabase)
- Envío de emails
con Resend

------------------------------------------------------------------------

## Estructura del proyecto

/app  
/components  
/public  
/styles  
/constants

------------------------------------------------------------------------

## Objetivo del proyecto

-   Replicar y mejorar el sitio original
-   Lograr paridad visual
-   Preparar base escalable para:
    -   Academia online
    -   Gestión de alumnos
    -   Integración de pagos

------------------------------------------------------------------------

## Deploy

El proyecto está preparado para ser desplegado en:

-   Hostinguer (hosting estático)
-   Vercel (opcional)

------------------------------------------------------------------------

## Notas

Este proyecto fue desarrollado con asistencia de herramientas de IA para
acelerar el desarrollo, manteniendo control manual sobre arquitectura y
decisiones técnicas.

------------------------------------------------------------------------

## Licencia

Proyecto privado - Say Quality
