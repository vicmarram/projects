# About me — Victoria (Vicky) Martínez

Contexto personal y profesional de Victoria Martínez, compartido por todos los agentes que trabajen en este proyecto o lo importen desde otro.

## Quién es

Product designer & UX Strategist. Trabaja como freelance en remoto desde el pueblo de Andalucía donde creció. Le gustan los productos complejos y entenderlos a fondo, y trabaja integrada con desarrollo.

## Reglas para cualquier agente

1. **No inventar datos.** Usa solo lo que esté en `context/`. Si falta algo (fechas, nombres de clientes, cifras, premios concretos, qué cultiva en el huerto), pregúntalo; no lo rellenes. Lo pendiente está en `plan.md`, apartado "Siguiente".
2. **Idiomas.** Habla con Victoria en español. El texto público (web, portfolio, LinkedIn) va en inglés salvo que pida otra cosa.
3. **Tono.** Cálido, cercano y sin prisa, con imágenes del campo y la naturaleza usadas con moderación. Detalles en `context/voice.md`.
4. **Datos privados.** El email es solo para enlaces de contacto en sus propias páginas; no lo envíes a servicios externos.
5. **Actualiza el contexto.** Cuando Victoria confirme un dato nuevo o tome una decisión, añádelo al archivo de `context/` que corresponda y quítalo de "Siguiente" en `plan.md`.
6. **Accesibilidad y breakpoints.** Antes de dar por terminado cualquier cambio en la web (`bio/index.html`):
   - Revisa la accesibilidad según WCAG 2.2 AA: títulos en orden (un solo `h1`), lo decorativo oculto al lector, nombres accesibles que empiezan por el texto visible, contraste ≥ 4.5:1 en el texto y ≥ 3:1 en el foco, teclado y foco visible (3px en `--heading`), zonas clicables de al menos 24×24px y `prefers-reduced-motion` respetado.
   - Comprueba cada breakpoint en modo día y en modo noche: 375 × 812, 768 × 1024, 1280 × 800, 1440 × 900, 1920 × 900 y 2560 × 1000. Sin desbordes ni scroll horizontal, con el texto legible y sin errores en la consola.
   - Di en el resumen final qué has comprobado y qué no has podido comprobar.

## Contexto

@brief.md
@plan.md
@context/profile.md
@context/voice.md
@context/design.md
@context/ux-cases.md

`context/interview-notes.md` es la fuente original de la entrevista (en bruto). Si contradice a `profile.md`, manda `profile.md`, que recoge las decisiones posteriores.

## Estructura

- `brief.md`: para quién es la página, qué debe hacer sentir y qué contenido debe incluir.
- `plan.md`: qué está hecho, qué sigue y las decisiones tomadas y descartadas.
- `context/`: hechos, tono, estilo visual y las notas originales de la entrevista.
- `context/ux-cases.md`: los cuatro casos de UX del portfolio, resumidos a partir de `references/portfolio-pdf/`.
- `references/`: imágenes de referencia (estilo de ilustración, pueblo blanco, rotulación andaluza, paleta, personajes) y `portfolio-pdf/`, el portfolio en PDF, una página por archivo.
- `bio/index.html`: web de bio de una página (HTML, CSS y JS en un solo archivo). Desde el 9 dic 2026 es igual a `drafts/index-v4.html` (v3 + sección UX cases en acordeón). Publicada (10 dic) en Vercel: https://vicky-bio.vercel.app. `bio/` es un repo git propio (privado, `vicmarram/vicky-bio`) y cada push a `main` la despliega. El artifact de claude.ai se eliminó el 10 dic.
- `drafts/`: versiones antiguas, solo como historial. No las uses como fuente ni las edites.
- `.claude/agents/`: agentes con un rol concreto (`copywriter`, `designer`, `a11y-reviewer`).

## Usarlo desde otro proyecto

Añade esta línea al `CLAUDE.md` de ese proyecto:

```
@~/projects/about-me/CLAUDE.md
```
