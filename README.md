# TestAprobarApp

Aplicacion en Astro para generar una hoja de respuestas configurable para tests tipo oposicion.

## Que hace

- Permite definir cuantas preguntas necesitas.
- Permite elegir cuantas opciones tiene cada pregunta.
- Marca cada casilla por ciclos: vacio, acierto, fallo y duda.
- Calcula la nota neta con penalizacion configurable.
- Reparte los bloques de preguntas en filas de hasta 4 columnas para que siga siendo legible cuando hay muchas preguntas.

## Desarrollo local

```bash
pnpm install
pnpm dev
```

## Build de produccion

```bash
pnpm build
pnpm preview
```

## GitHub Pages

Este proyecto esta configurado para desplegarse en:

- URL base: `https://suliaragon.github.io/TestAprobarApp/`
- Rama de despliegue: `main`
- Publicacion: mediante GitHub Actions

El workflow de despliegue esta en `.github/workflows/deploy.yml`.
