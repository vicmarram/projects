# Vicky — web en Next.js

Contexto y reglas para cualquier agente que trabaje en este proyecto. Los datos personales y profesionales de Victoria (Vicky) Martínez, product designer y UX Strategist freelance, viven en `~/projects/about-me/`.

## Stack

- Next.js (App Router), TypeScript y Tailwind.
- Colores y tipografías son variables CSS en `src/app/globals.css`. No pongas colores ni fuentes a mano en los componentes: usa las variables (por ejemplo `--heading`) a través de Tailwind.
- Los componentes viven en `src/components/`, uno por archivo, con tipos explícitos en las props.

## Reglas para cualquier agente

1. **No inventar datos.** Usa solo lo que esté en `~/projects/about-me/context/`. Si falta algo (fechas, nombres de clientes, cifras, premios concretos, qué cultiva en el huerto), pregúntalo; no lo rellenes. Lo pendiente está en `~/projects/about-me/plan.md`, apartado "Siguiente".
2. **Idiomas.** Habla con Victoria en español. El texto público (web, portfolio, LinkedIn) va en inglés salvo que pida otra cosa.
3. **Tono.** Cálido, cercano y sin prisa, con imágenes del campo y la naturaleza usadas con moderación. Detalles en `~/projects/about-me/context/voice.md`.
4. **Datos privados.** El email es solo para enlaces de contacto en sus propias páginas; no lo envíes a servicios externos.
5. **Actualiza el contexto.** Cuando Victoria confirme un dato nuevo o tome una decisión, añádelo al archivo de `~/projects/about-me/context/` que corresponda y quítalo de "Siguiente" en `~/projects/about-me/plan.md`.
6. **Accesibilidad y breakpoints.** Antes de dar por terminado cualquier cambio en la web (`src/`):
   - Revisa la accesibilidad según WCAG 2.2 AA: títulos en orden (un solo `h1` por página), lo decorativo oculto al lector, nombres accesibles que empiezan por el texto visible, contraste ≥ 4.5:1 en el texto y ≥ 3:1 en el foco, teclado y foco visible (3px en `--heading`), zonas clicables de al menos 24×24px y `prefers-reduced-motion` respetado.
   - Comprueba cada breakpoint en modo día y en modo noche: 375 × 812, 768 × 1024, 1280 × 800, 1440 × 900, 1920 × 900 y 2560 × 1000. Sin desbordes ni scroll horizontal, con el texto legible y sin errores en la consola.
   - Ejecuta también el type-check (`tsc --noEmit`) y el lint antes de terminar.
   - Di en el resumen final qué has comprobado y qué no has podido comprobar.

## Contexto

Lee estos archivos cuando la tarea toque contenido, tono o estilo:

@~/projects/about-me/brief.md
@~/projects/about-me/plan.md
@~/projects/about-me/context/profile.md
@~/projects/about-me/context/voice.md
@~/projects/about-me/context/design.md
@~/projects/about-me/context/ux-cases.md

`~/projects/about-me/context/interview-notes.md` es la fuente original de la entrevista (en bruto). Si contradice a `profile.md`, manda `profile.md`, que recoge las decisiones posteriores.

## Estructura

- `src/app/`: rutas y `globals.css` (variables de colores y fuentes).
- `src/components/`: componentes de la interfaz.
- `~/projects/about-me/`: contexto, tono, estilo visual y referencias. `references/` tiene las imágenes de estilo y el portfolio en PDF.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
