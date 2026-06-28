# TP2 Front

Aplicación web desarrollada para el TP2 y mejorada en el TP3 incorporando prácticas de DevOps, testing y CI/CD.

## Integrantes

- Federico Cohen Sabban
- (Nombre de tu compañero)

## Tecnologías utilizadas

- Astro
- JavaScript
- Vitest
- Playwright
- ESLint
- GitHub Actions
- Vercel

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/Yuseeeee/Tp2-Front.git
cd Tp2-Front
```

Instalar dependencias:

```bash
npm install
```

## Ejecutar el proyecto

```bash
npm run dev
```

El proyecto estará disponible en `http://localhost:4321`.

## Ejecutar los tests

Tests unitarios:

```bash
npm test
```

Tests E2E:

```bash
npm run test:e2e
```

## Generar la versión de producción

```bash
npm run build
```

## Pipeline CI/CD

El proyecto utiliza GitHub Actions para ejecutar automáticamente:

- Lint
- Tests unitarios
- Tests E2E
- Build
- Deploy automático a Vercel (solo si todas las etapas anteriores finalizan correctamente)

## Convención de ramas

- `feature/nombre-feature`
- `fix/nombre-bug`

Todos los cambios se realizan mediante Pull Requests asociados a un Issue.

## Producción

**URL:** https://TU-PROYECTO.vercel.app

## Calidad

Las decisiones de testing, herramientas y pipeline se encuentran documentadas en el archivo `CALIDAD.md`.