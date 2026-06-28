# CALIDAD.md

# Estrategia general

Para asegurar la calidad del proyecto decidimos implementar una estrategia basada en la automatización de verificaciones antes de cada despliegue. El objetivo es detectar errores lo antes posible y evitar que código con fallos llegue a producción.

Cada modificación realizada en el repositorio pasa por un proceso automático que verifica el estilo del código, ejecuta los tests, genera la versión de producción y, únicamente si todas las etapas anteriores fueron exitosas, realiza el despliegue en Vercel.

Además, utilizamos Issues, ramas específicas para cada funcionalidad y Pull Requests revisados por otro integrante del equipo para mantener un historial claro de los cambios realizados.

# Herramientas seleccionadas

## Vitest

Se eligió Vitest para realizar los tests unitarios debido a su integración con el ecosistema de Vite y Astro, su rapidez de ejecución y su configuración sencilla.

## Playwright

Se utilizó Playwright para los tests End-to-End porque permite simular el comportamiento de un usuario real navegando por la aplicación y verificar que los flujos principales funcionen correctamente.

## ESLint

ESLint se utiliza para mantener un estilo de código consistente y detectar errores comunes antes de ejecutar la aplicación.

## GitHub Actions

GitHub Actions automatiza el proceso de integración continua ejecutando todas las verificaciones cada vez que se realiza un Push o un Pull Request.

## Vercel

Se eligió Vercel para el despliegue automático debido a su integración directa con GitHub y Astro, permitiendo publicar automáticamente cada nueva versión aprobada.

# Tests desarrollados

## Test unitario 1

Verifica el correcto funcionamiento de una de las funciones de negocio utilizadas por la aplicación.

## Test unitario 2

Comprueba que otra función importante devuelve el resultado esperado incluso ante distintos casos de entrada.

## Test End-to-End

Simula el recorrido principal de un usuario dentro de la aplicación, comprobando que pueda acceder al sitio, navegar y utilizar correctamente la funcionalidad principal.

# Casos de uso críticos

Los casos considerados más importantes fueron:

* Acceder correctamente a la aplicación.
* Navegar entre las distintas pantallas.
* Ejecutar la funcionalidad principal sin errores.
* Mostrar correctamente la información obtenida.

Estos flujos fueron priorizados porque representan las acciones más frecuentes que realizará cualquier usuario.

# Pipeline de CI/CD

El pipeline de GitHub Actions ejecuta automáticamente las siguientes etapas:

1. Instalación de dependencias.
2. Ejecución del análisis de código mediante ESLint.
3. Ejecución de los tests unitarios.
4. Ejecución del build del proyecto.
5. Despliegue automático en Vercel.

El despliegue solamente se realiza cuando todas las etapas anteriores finalizan correctamente. Si alguna falla, el proceso se detiene y la nueva versión no se publica.

# Limitaciones y deuda técnica

Debido al tiempo disponible, no fue posible cubrir todas las funcionalidades mediante tests. Actualmente se encuentran testeados únicamente los casos más importantes.

Como mejora futura sería conveniente aumentar la cobertura de tests, incorporar monitoreo de errores mediante herramientas como Sentry y ampliar los tests End-to-End para cubrir escenarios de error y casos límite.

También sería recomendable incorporar mediciones de cobertura para conocer qué porcentaje del código está siendo validado automáticamente.
