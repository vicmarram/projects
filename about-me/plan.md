# Plan

Fuentes: los apartados "Lo que falta" y "Decisiones" de `context/interview-notes.md` (notes.md no tiene un apartado "Where we are") y el historial de trabajo de la web (30 nov – 2 dic 2026).

## Hecho

- **Web de bio de una página** en `bio/index.html`, en inglés, publicada en Vercel: https://vicky-bio.vercel.app (repo privado `vicmarram/vicky-bio`, despliegue continuo desde `main`). Antes estuvo como artifact de claude.ai; se eliminó el 10 dic 2026 y su enlace ya no funciona
- **4 dic 2026: la web vuelve a `index-v2`.** Victoria pidió restaurar `bio/index.html` al estado de `drafts/index-v2.html` y borrar `drafts/index-v3.html`. El artifact se volvió a publicar con v2. Se perdieron el poste de señales y las correcciones de accesibilidad y de texto posteriores a v2.
- **4 dic 2026: recuperados sobre v2** el texto con "Andalusia" y las correcciones de accesibilidad (WCAG 2.2 AA) de la versión posterior: nombre del botón de modo que empieza por su texto visible, tractor, "Scroll", emoji e iconos ocultos al lector, `<main>`, `h2` oculto "How I work" y semillas en `h3`, estrellas y estrella fugaz finitas, párrafo del hero en `--ink`, foco de 3px en `--heading`, línea final sin opacidad, aviso "(opens in a new tab)" en LinkedIn, jardín accesible con teclado en móvil y `scroll-behavior: auto` con movimiento reducido. Probado en navegador (día, noche, 375px) y publicado en el artifact.
- **5 dic 2026: `drafts/index-v3.html`** = v2 con el texto de "Andalusia" y las correcciones de accesibilidad de la línea anterior. Es lo que hay en `bio/index.html` y en el artifact publicado. El `bio/index.html` que había antes (2,1 MB, del 5 dic a las 19:26, de otro agente) se sustituyó; hay una copia temporal fuera del proyecto, en `/private/tmp/claude-501/s/057469753533/scratchpad/bio-index-before-v3-2026-12-05.html`.
- **9 dic 2026: sección UX cases en acordeón** (`#ux-cases`, entre About y How I work), a partir de los artboards de Paper "UX cases — Acordeón · Cerrados" y "· Abiertos". Banda azul con título, cuatro casos cerrados por defecto que se abren con un botón (`aria-expanded`, panel con `hidden="until-found"`), textos del portfolio literales (TL;DR, primera página, Main outcomes y notas de los casos 2 y 4), sin imágenes ni enlaces. Versión de noche con variables propias. Probado en 375, 768, 1280, 1440, 1920 y 2560 px, de día y de noche (sin desbordes, onda de tierra empalmada, contraste mínimo 5,1:1, semillas creciendo, sin errores en consola). Copia en `drafts/index-v4.html`. Publicada en el artifact el 9 dic. Textos nuevos de la sección aprobados por Victoria el 9 dic (en `context/voice.md`).
- **Hero:** grabado Toile de Jouy de un pueblo blanco andaluz con campo de girasoles; tractor que cruza con el scroll; nombre en Cinzel Decorative; botón "Good morning / Good night" que cambia a modo noche (el sol se vuelve luna y anochece en el pueblo).
- **A little about me:** tres párrafos (el salto, cómo trabaja, vida personal).
- **Footer:** semillas bajo la tierra que crecen despacio con el scroll, con un título y un texto cada una ("How I work"); subsuelo ilustrado; botones de email y LinkedIn.
- **Accesibilidad:** revisada según WCAG 2.2 AA (nombres de botones, imágenes decorativas ocultas, contraste, teclado, animaciones finitas). Recuperada sobre v2 el 4 dic.
- **Contexto para agentes:** `CLAUDE.md`, `context/` y agentes en `.claude/agents/`.

## Siguiente

**Por confirmar con Victoria**
- La pregunta 3 de "Next task" (orden de las secciones para el paseo; el título y el aviso de NDA ya están decididos) y las de "Más adelante" (personajes, estilo, color, qué se conserva de la web actual).

**Datos que faltan** (de notes.md; no inventarlos)
- **Proyecto hipoteca:** la reunión en la que negocio aceptó el flujo (qué argumento o prototipo les convenció, alguna frase concreta). El portfolio no la cuenta y dice que el proyecto no llegó a prototipo (`context/ux-cases.md`, caso 2). Si se nombra o no al banco en la web: el portfolio ya nombra CaixaBank.
- **Silencios:** la primera frase, dónde nació la idea y qué concursos ganó.
- **Margarita:** manías y gestos.
- **Huerto:** qué cultiva y qué le ha salido mal.
- **CrossFit y crochet:** ejemplos concretos (una competición, una prenda).
- **Surf:** aparece en la web, pero no en la entrevista; confirmar dónde y desde cuándo.

**Revertido al volver a v2** (estaba hecho en la versión posterior; rehacer solo si Victoria lo pide)
- **Color de títulos de noche:** v2 usa `#F0BF83`; la versión posterior usaba `#F8D3A4`. No se ha recuperado (no era un fallo de contraste).

**Si se vuelve a publicar**
- Hacer commit y push desde `bio/` (repo propio `vicmarram/vicky-bio`); Vercel despliega solo.

## Next task — Sección "UX cases" entre "About me" y "How I work"

Encargo de Victoria del 5 dic 2026. Va antes que la tarea del paseo de videojuego (ver "Más adelante", abajo). Es un cambio acotado sobre la web actual: no cambia el estilo ni el concepto.

### Objetivo

Añadir a `bio/index.html` una sección nueva con los cuatro casos de UX del portfolio de Victoria, colocada justo después de "A little about me" y antes de las semillas de "How I work". Como los casos están bajo NDA, la sección solo muestra el **resumen público** de cada caso (la "fase 1" de `context/ux-cases.md`): nada de capturas ni del proceso.

El orden de la página queda así:

1. Hero (nombre y presentación)
2. A little about me (`#about`)
3. **UX cases (`#ux-cases`), nueva**
4. How I work (las semillas del footer, `#how-i-work`)
5. Contact me

### Antes de empezar

1. Lee `CLAUDE.md`, `context/ux-cases.md`, `context/voice.md` y `context/design.md`. Las reglas de `CLAUDE.md` mandan: no inventes datos, habla con Victoria en español y escribe el texto público en inglés.
2. Haz una copia de `bio/index.html` fuera del proyecto (por ejemplo, en el scratchpad de tu sesión) antes de tocar nada. Hoy `bio/index.html` es idéntico a `drafts/index-v3.html`. No edites nada de `drafts/`.
3. Abre `bio/index.html` en un navegador y recórrelo entero en modo día y en modo noche (botón "Good morning / Good night" arriba a la izquierda).
4. Resuelve con Victoria las preguntas del final antes de publicar.

### Cómo es la página ahora (`bio/index.html`, un solo archivo con HTML, CSS y JS)

- **`<main>`** contiene `section#hero` y `section#about`, y se cierra justo antes de `<footer id="contact">`.
- **`section.about#about`:**
  - Fondo `var(--cream)`, con un relleno de `clamp(4rem, 10vw, 8rem) clamp(1.5rem, 7vw, 7rem)`.
  - Un `h2` "A little *about me*" en Cinzel Decorative. Todos los `h1`, `h2` y `h3` usan esa fuente, peso 400, en `var(--heading)`.
  - Los párrafos van en `.about-text`, con un máximo de 46rem de ancho.
  - Aparece con un fundido controlado por un `IntersectionObserver` al final del script, que añade la clase `.in`. Con `prefers-reduced-motion` se muestra sin animación.
- **`footer#contact`:**
  - Empieza con el subsuelo ilustrado (`svg.subsoil`) y una onda de tierra arriba (`svg.soil-top`). La parte de arriba de esa onda está pintada con `var(--cream)`, para que empalme con la sección de encima.
  - Después, un `h2` oculto a la vista "How I work" (`#how-i-work`, clase `.sr-only`) y las cuatro semillas en `.garden`, cada una con su `h3`.
  - Al final, `.contact-body` con el `h2` "Contact me" y los botones.
- **Modo noche:** la clase `dark` en `<html>` redefine las variables CSS (`--cream`, `--ink`, `--heading`…). Si usas solo variables, la sección nueva cambia sola de día a noche.
- **Accesibilidad que ya cumple (WCAG 2.2 AA), y que no se puede romper:**
  - un solo `h1` y títulos sin saltos de nivel;
  - lo decorativo oculto al lector;
  - foco de 3px en `var(--heading)`;
  - contraste revisado en los dos modos;
  - animaciones finitas y `prefers-reduced-motion` respetado.

### Qué construir

**1. Dónde va**
- Una `<section class="ux-cases" id="ux-cases">` nueva, **dentro de `<main>`**, justo después del cierre de `section#about` y antes de `</main>`.
- Fondo `var(--cream)`, igual que About. Así la onda de tierra del footer sigue empalmando sin corte, de día y de noche.
- Mismos márgenes laterales que About, para que los textos de las dos secciones queden alineados a la izquierda.

**2. Qué muestra** (decisiones de Victoria del 4 dic, en "Decisiones": textos del portfolio **literales**, empresa nombrada y resumen público por NDA)
- **Título de la sección:** un `h2` con el título de `2. Work.pdf`, "Selected Work", salvo que Victoria prefiera otro (pregunta 1).
- **Un bloque por caso, con un `h3`**, en este orden:

| # | Caso (`h3`) | Empresa | TL;DR | Primera página | Main outcomes |
|---|---|---|---|---|---|
| 1 | Designing Trust Into A High-Stake Banking Flow | CaixaBank | el del bloque "Identifying pain points in complex banking products with multiple user roles" en `2. Work.pdf` | `3.1 CB-Intro.pdf` | `3.6 CB-Takeaways.pdf` |
| 2 | Reducing Perceived Cognitive Load In A Data-heavy Flow | CaixaBank | el mismo TL;DR que el caso 1 (decisión de Victoria) | `4.1 CB-Intro.pdf` | `4.5 CB-Takeaways.pdf` |
| 3 | Reducing Discrepancies On B2E Navigation Patterns | CaixaBank | el suyo, en `2. Work.pdf` | `5.1 DS-Intro.pdf` | `5.5 DS-Takeaways.pdf` |
| 4 | Restructure & Redesign A Crypto Media Website | BeInCrypto | el suyo, en `2. Work.pdf` | `6.1 BIC-Intro.pdf` | `6.5 BIC-Takeaways.pdf` |

Los PDF están en `references/portfolio-pdf/`.

- **En cada bloque, como texto HTML y en este orden:**
  1. El `h3` con el título del caso.
  2. La empresa, en una línea pequeña tipo etiqueta (por ejemplo, con el estilo de `.eyebrow`, el de "Good morning").
  3. **TL;DR:** el texto del TL;DR.
  4. **El texto de la primera página:** el título grande de esa página no, porque ya es el `h3`. Sí la frase de objetivo en negrita ("We wanted to…") y sus párrafos.
  5. **Main outcomes:** la lista numerada de esa página, como `<ol>`.
  6. **Las notas del propio portfolio que acompañan a los resultados:**
     - caso 2: "Note: The project didn't reach the prototype phase…";
     - caso 4: "Heads up: This case study reflects my work on the product up to 2021…".
     La del caso 3 habla de las imágenes y no aplica, porque aquí no hay imágenes.
  7. **El aviso de NDA**, igual en los cuatro casos. Por ejemplo: "Full case study under NDA." El texto exacto lo aprueba Victoria (pregunta 2).
- **Copia los textos tal cual** de los PDF: sin resumir, sin traducir y sin corregir el estilo. Sí arregla lo que sea un fallo de la extracción del PDF, como espacios dentro de las palabras o guiones de corte de línea. Si dudas de una palabra, mira el PDF como imagen.
- **No publiques nada más:** ni las páginas intermedias de los casos (proceso y soluciones), ni capturas, ni imágenes de los PDF, tampoco escondidas en el código o comentadas. No hay enlaces a "leer más": el caso completo con contraseña es la fase 2, que va en la tarea del paseo.
- **No enlaces al portfolio** (https://www.vickymartinez.es/): los casos viven dentro de la web.

**3. Cómo se ve**
- Sigue `context/design.md`:
  - Cinzel Decorative 400 para los títulos, en `var(--heading)`; DM Sans para el texto, en `var(--ink)`.
  - Etiquetas en mayúsculas espaciadas, como `.eyebrow`.
  - Colores solo con las variables de `:root`.
- Sin tarjetas con sombra, en coherencia con About (decisión "About sin tarjetas"). Separa los casos con espacio y una línea fina, como el borde de `.fine` (`1px solid rgba(169,82,61,.3)`).
- **Ancho:** el texto, con un máximo de unos 46rem, como About. En pantallas anchas puedes poner los casos en dos columnas, siempre que cada línea siga siendo cómoda de leer.
- El aviso de NDA tiene que verse pero sin alarmar. Por ejemplo, una línea en cursiva o una etiqueta con un candadito dibujado en SVG (con `aria-hidden="true"`), al final de cada caso.
- Si quieres un fundido de entrada, reutiliza el de About: la misma transición y el mismo `IntersectionObserver`. Añade la regla a `@media (prefers-reduced-motion: reduce)` para que se vea sin animación.

**4. Accesibilidad (WCAG 2.2 AA)**
- **Títulos:** `h2` para la sección y `h3` para cada caso. TL;DR y "Main outcomes" pueden ser `h4` o etiquetas en negrita, pero sin saltarse niveles.
- **El aviso de NDA es texto real** que el lector de pantalla lee. El candado, si lo hay, es decorativo.
- **Contraste:** el texto, ≥ 4.5:1 sobre `--cream` en los dos modos. Cuidado con las etiquetas pequeñas y con la cursiva.
- **Teclado:** la sección no añade nada que reciba el foco, porque no hay enlaces ni botones nuevos. El orden de tabulación de la página no cambia.

### Qué no puede cambiar

- Ni una palabra de los textos de la web, que están en `context/voice.md`.
- El hero y el tractor, About, las semillas de "How I work" que crecen con el scroll, Contact, el modo noche y su botón.
- **El crecimiento de las semillas:** depende de la posición del footer en la página (`footerEl` en el script). Comprueba que siguen creciendo despacio y una tras otra con la sección nueva encima.
- **La onda de tierra del footer:** tiene que empalmar con la sección nueva sin franja ni corte de color, de día y de noche.

### Pruebas

Comprueba cada punto en modo día y en modo noche, en estos tamaños: 375 × 812, 768 × 1024, 1280 × 800, 1440 × 900, 1920 × 900 y 2560 × 1000.

- [ ] La sección aparece entre About y las semillas, con los cuatro casos en orden.
- [ ] Cada caso muestra solo: título, empresa, TL;DR, texto de la primera página, "Main outcomes", la nota del portfolio si la tiene y el aviso de NDA.
- [ ] Los textos coinciden con los PDF, palabra por palabra.
- [ ] Busca en el código de `bio/index.html` frases de las páginas intermedias (por ejemplo, "Visibility of system status" o "Task: Guarantees"): no tienen que aparecer.
- [ ] No hay imágenes nuevas ni enlaces nuevos.
- [ ] La onda del footer empalma bien y las semillas siguen creciendo con el scroll.
- [ ] En el árbol de accesibilidad: un `h1` y títulos en orden (`h2` "A little about me" → `h2` de UX cases → `h3` de cada caso → `h2` "How I work"…), y el aviso de NDA se lee.
- [ ] Contraste medido en los dos modos.
- [ ] Con movimiento reducido, todo se ve sin animación.
- [ ] Sin errores en la consola.

### Al terminar

- Copia el resultado a `drafts/` como `index-v4.html`, para que quede en el historial, y deja `bio/index.html` igual que ese archivo.
- Actualiza "Hecho" en este archivo y añade a "Decisiones" lo que haya decidido Victoria (título de la sección y texto del aviso).
- Añade a `context/voice.md`, en "Textos aprobados de la web", el título de la sección y el aviso de NDA aprobados.
- Actualiza en `CLAUDE.md` y `AGENTS.md` la línea de `bio/index.html`, que hoy dice que es igual a `drafts/index-v3.html`.
- **Publicar:** haz commit y push de `bio/` (su propio repo git, `vicmarram/vicky-bio`) solo si Victoria lo pide. Vercel despliega solo desde `main` y https://vicky-bio.vercel.app es público: cualquiera con el enlace verá el cambio.

### Preguntas para Victoria antes de publicar

1. **Título de la sección:** ¿"Selected Work", como en el portfolio, u otro (por ejemplo, "UX cases")?
2. **Aviso de NDA:** ¿te vale "Full case study under NDA."? ¿Quieres añadir algo, como que se puede pedir el caso completo por email? Ojo: eso sería un enlace nuevo, y la contraseña es de la fase 2.
3. **Orden:** esta tarea pone UX cases entre About y How I work. Las indicaciones para el paseo de videojuego (en "Decisiones", 4 dic) ponían Home → UX cases → How I work → About me → Contact. ¿Cuál vale para el paseo?

## Más adelante — La web como videojuego indie: el paseo de Vicky y Margarita

Encargo de Victoria del 4 dic 2026. Se hace después de la "Next task" de arriba. Su sección UX cases puede reutilizar el contenido de la fase 1 que deje hecho esa tarea.

### Objetivo

Convertir la web de bio en un recorrido con aire de videojuego indie. Al hacer scroll, Vicky y su perra Margarita pasean por el pueblo y el campo, y el paseo va abriendo espacios nuevos. Cada espacio es una sección de la web:

1. **Home**
2. **UX cases**
3. **About**
4. **Contact**

Los casos de UX del portfolio pasan a estar **dentro de la web**, no enlazados fuera. Se presentan en una sección nueva con el mismo espíritu de videojuego, y cada caso se abre de forma independiente.

### Para quién y qué debe sentir (confirmado por Victoria, 4 dic 2026)

- **Público:** empresas que podrían contratarla.
- **Sensación al terminar de leer:** algo entrañable y tranquilo.
- **Qué deben apreciar con facilidad:** su capacidad creativa y su experiencia profesional.

Estas dos metas tiran en direcciones distintas, y las dos cuentan. El juego muestra la creatividad. Pero quien contrata tiene poco tiempo, así que el contenido profesional (quién es, sus casos, cómo contactar) tiene que poder leerse sin "jugar": con scroll normal, con teclado y con lector de pantalla.

### Antes de empezar

1. Lee `CLAUDE.md`, `brief.md`, `context/profile.md`, `context/ux-cases.md`, `context/voice.md` y `context/design.md`. Las reglas de `CLAUDE.md` mandan: no inventes datos, habla con Victoria en español y escribe el texto público en inglés.
2. Mira `references/`:
   - `illustration-style-village-flat.png`, `andalusian-white-village-home-picture.png` y `andaluspain-lettering.png`: estilo del pueblo y la rotulación que ya se usan.
   - `main-character-size.png`: escala del personaje. Es pequeño dentro de un paisaje grande, como en un juego de vista cenital.
   - `dog+main-character-moving.png`: una niña y su perro caminando por un prado. Referencia de cómo se mueven juntas Vicky y Margarita.
   - `color-palette-light-inspo.png` (verdes, turquesa y nubes crema) y `color-palette-inspo-dark.png` (atardecer rosa y lila): inspiración de color. Ver la pregunta 5 de abajo.
3. Haz una copia de `bio/index.html` fuera del proyecto (por ejemplo, en el scratchpad de tu sesión) antes de tocar nada.
4. Abre `bio/index.html` en un navegador y recórrelo entero en modo día y modo noche.
5. Resuelve con Victoria las "Preguntas antes de empezar" de abajo. Sin las respuestas de la 1 y la 2 no se puede dibujar a los personajes ni escribir los casos.

### Punto de partida: cómo es la web ahora

`bio/index.html` es un solo archivo con HTML, CSS y JS. Está publicado en Vercel: https://vicky-bio.vercel.app (el antiguo artifact de claude.ai se eliminó el 10 dic).

- **Hero (`section#hero`):**
  - Mide 230vh (200vh por debajo de 640px). Dentro, `.hero-stage` es `position: sticky` y ocupa una pantalla.
  - `update()` convierte el scroll del hero en un progreso `--p` (de 0 a 1). Ese progreso mueve un tractor de lado a lado y da paralaje a las capas `.layer`.
  - `layout()` adapta el `viewBox` de los SVG, el tamaño del tractor y la escala del texto a cada forma de pantalla.
  - Contenido: el botón `#modeToggle` (Good morning / Good night), el `h1` "Victoria Martínez" y el párrafo de presentación.
- **About (`section#about`):** el `h2` "A little about me" y tres párrafos.
- **Footer (`footer#contact`):**
  - Subsuelo ilustrado.
  - Un `h2` oculto, "How I work" (`#how-i-work`), y cuatro semillas que crecen con el scroll ("Dig deep", "Together", "Lighten", "Take root").
  - El `h2` "Contact me", el texto de contacto y los botones de email y LinkedIn.
- **Ilustración:**
  - Grabado Toile de Jouy generado por JS como SVG: pueblo blanco, campo de girasoles, sol y luna, estrellas, nubes y subsuelo.
  - Las tramas son patrones SVG: `tj-hatch`, `tj-lines`, `tj-dots` y `tj-roof`.
  - Todo es decorativo (`aria-hidden="true"`, `pointer-events: none`).
- **Modo noche:** la clase `dark` en `<html>` redefine las variables CSS de `:root`. La preferencia se guarda en `localStorage` con la clave `mode`.
- **Accesibilidad que ya cumple (WCAG 2.2 AA):**
  - El nombre accesible del botón de modo empieza por su texto visible.
  - Lo decorativo está oculto al lector.
  - Hay `<main>` y un solo `h1`, sin saltos de nivel en los títulos.
  - Las animaciones son finitas y todo respeta `prefers-reduced-motion`.
  - El foco es de 3px en `--heading` y el contraste está revisado en los dos modos.
  - El enlace de LinkedIn avisa de que se abre en otra pestaña.
  - En móvil, el jardín se puede recorrer con el teclado.
- **No uses `drafts/` como fuente.** Es solo historial.

### Qué construir

**1. El mundo y el paseo**
- Vicky y Margarita son personajes pequeños dentro de un paisaje grande (escala de `main-character-size.png`) que caminan juntas (`dog+main-character-moving.png`).
- Dibújalas con el mismo lenguaje que el resto de la ilustración, salvo que Victoria decida otro estilo (pregunta 4). No copies el estilo de las referencias: sirven para escala, movimiento y color.
- No inventes su aspecto: usa lo que Victoria describa o enseñe (pregunta 2).
- El scroll mueve el paseo: según avanza el progreso, las dos recorren un camino por el pueblo y el campo. Al llegar a cada "espacio", este se abre y muestra su sección. El orden es Home → UX cases → About → Contact.
- Reaprovecha lo que ya existe donde encaje: el pueblo, el campo de girasoles, el sol y la luna, el modo noche y la técnica de `--p` con `update()` y `layout()`. El tractor y las semillas, solo si Victoria quiere conservarlos (pregunta 3).
- Pequeños detalles de juego (Margarita se para a olfatear, huellas, una flor que se abre al pasar) ayudan a la sensación entrañable. Úsalos con moderación: una idea por espacio, como pide `voice.md` con las metáforas.
- El scroll sigue siendo el del navegador. No lo secuestres ni bloquees la rueda: el paseo reacciona al scroll, no al revés.

**2. Las secciones**

| Sección | Ancla | Contenido |
|---|---|---|
| Home | `#home` | Botón de modo, `h1` "Victoria Martínez" y presentación del hero (textos aprobados en `voice.md`). |
| UX cases | `#ux-cases` | Sección nueva: un `h2`, una entrada breve y un "lugar" del mundo por cada caso (una casa, un huerto, un rincón del campo). Qué muestra cada lugar depende de la fase: ver el punto 3. |
| About | `#about` | El `h2` "A little about me" y sus tres párrafos, sin cambiar una palabra. |
| Contact | `#contact` | El `h2` "Contact me", su texto y los botones de email y LinkedIn, sin cambios. |

Cada sección es HTML real, con su título y su texto. El mundo ilustrado es una capa visual por encima o por detrás, nunca el único sitio donde está el contenido.

**3. UX cases: dos fases** (decisión de Victoria, 4 dic 2026)

Los casos están sujetos a NDA. Por eso se publican en dos fases: primero solo un resumen público, y después el caso completo detrás de una contraseña. Haz la fase 1 entera, publícala si Victoria lo pide, y solo entonces empieza la fase 2.

**Contenido común a las dos fases**
- **No inventes nada.** Los casos salen del portfolio en PDF (`references/portfolio-pdf/`), resumido en `context/ux-cases.md`. Son cuatro, y entran los cuatro:

| # | Caso | Empresa | TL;DR (`2. Work.pdf`) | Primera página | Main outcomes |
|---|---|---|---|---|---|
| 1 | Designing Trust Into A High-Stake Banking Flow | CaixaBank | el del bloque "Identifying pain points…" | `3.1 CB-Intro.pdf` | `3.6 CB-Takeaways.pdf` |
| 2 | Reducing Perceived Cognitive Load In A Data-heavy Flow | CaixaBank | el mismo del bloque "Identifying pain points…" | `4.1 CB-Intro.pdf` | `4.5 CB-Takeaways.pdf` |
| 3 | Reducing Discrepancies On B2E Navigation Patterns | CaixaBank | el suyo propio | `5.1 DS-Intro.pdf` | `5.5 DS-Takeaways.pdf` |
| 4 | Restructure & Redesign A Crypto Media Website | BeInCrypto | el suyo propio | `6.1 BIC-Intro.pdf` | `6.5 BIC-Takeaways.pdf` |

- Los casos 1 y 2 comparten TL;DR en el portfolio. Úsalo en los dos, o pide a Victoria uno propio para cada caso.
- Cada caso nombra a su empresa: CaixaBank o BeInCrypto.
- Respeta las notas del propio portfolio: en los resultados, el caso 2 no llegó a prototipo y el caso 4 refleja su trabajo hasta 2021. En el caso completo (fase 2), las imágenes del caso 3 son de trabajo en curso.

**Fase 1 — Casos bloqueados (solo resumen público)**
- En la sección UX cases, cada caso es un "lugar" del mundo (una casa, un huerto, un rincón del campo) que se ve **cerrado**, por ejemplo con una puerta con candado o una valla. Al llegar, muestra solo esto, como texto HTML:
  1. Título del caso y nombre de la empresa.
  2. TL;DR.
  3. El texto de la primera página del caso (objetivo y contexto). Sin capturas.
  4. Los "Main outcomes".
  5. Un aviso de bloqueo, por ejemplo: "Full case study under NDA." El texto exacto en inglés, en el tono de `voice.md`, lo aprueba Victoria.
- No publiques nada más de los casos: ni las páginas intermedias (proceso y soluciones), ni las capturas.
- El candado es decorativo (`aria-hidden="true"`). Lo que cuenta es el aviso de texto, que el lector de pantalla tiene que leer.
- En esta fase no hacen falta páginas individuales: el resumen de cada caso vive dentro de `#ux-cases`, con un `h3` por caso.

**Fase 2 — Casos completos con contraseña**
- **Una página individual por caso**, con su propia URL, que se puede compartir y abrir directamente (por ejemplo, `ux-cases/<slug>.html`). Contiene el caso completo del portfolio: objetivo, contexto, cómo lo resolvió, las soluciones con sus capturas anotadas y los "Main outcomes".
- **Una sola contraseña para los cuatro casos.** El resumen de la fase 1 sigue siendo público; la contraseña abre el caso completo.
- **Pedir la contraseña:** junto al aviso de bloqueo, un enlace visible, por ejemplo "Request the password". Abre un correo a Victoria con el asunto ya escrito. Usa el `mailto:` de los botones de contacto: el email solo puede aparecer como enlace en sus propias páginas.
- **La contraseña tiene que proteger de verdad.** Este es el requisito más importante de la fase 2, porque el contenido está bajo NDA:
  - Una comprobación hecha solo en el navegador (JavaScript que compara la contraseña y muestra contenido que ya está en la página) **no sirve**: cualquiera puede leer el código fuente o los archivos publicados.
  - El contenido completo y sus imágenes **no pueden estar en ningún archivo público**. Solo debe enviarse después de que un servidor compruebe la contraseña.
  - Hoy la web está en Vercel (https://vicky-bio.vercel.app), como página estática. Antes de construir, comprueba si ese despliegue puede servir contenido protegido por contraseña en el servidor (hace falta un backend o una función). Si no puede, propón a Victoria dónde alojar los casos completos (un hosting con protección por contraseña en el servidor o un pequeño backend) y espera a que decida (pregunta 9).
  - Limita los intentos fallidos y no guardes la contraseña en claro en ningún archivo del proyecto. Debe poder cambiarse sin tocar el código, por si se comparte de más.
- **Formulario de contraseña accesible:**
  - Campo con `<label>` visible y `type="password"`, con opción de mostrarla.
  - Mensaje de error en texto, anunciado al lector (`aria-live`), que no culpe al usuario.
  - Se envía con Enter. Sin CAPTCHA ni límites de tiempo.
  - Usa `autocomplete="current-password"` para que el gestor de contraseñas pueda recordarla.
- Una vez desbloqueado, la sesión recuerda el acceso a los cuatro casos hasta cerrar el navegador.
- **Capturas:** se exportan de los PDF como imágenes y solo se sirven detrás de la contraseña. Antes de publicarlas, confirma con Victoria si hay que difuminar los nombres de personas y de oficinas que aparecen en algunas capturas del banco (por ejemplo, en `3.3 CB-Visibility.pdf`).
- Cada imagen lleva un `alt` que diga qué muestra. Los números de las anotaciones tienen que corresponder a una lista en texto.
- **Navegación:**
  - Se entra a cada caso desde su "lugar" del paseo, como quien entra en una casa del pueblo.
  - Al volver (con el botón "Back" visible, con la flecha atrás del navegador o con Esc), la persona aparece en el mismo punto del paseo del que salió.
  - Al abrir un caso, el foco pasa a su `h1`. Al volver, pasa al enlace de ese caso.

**Textos nuevos** (entrada de UX cases, aviso de NDA, "Request the password", textos del formulario): en inglés y en el tono de `voice.md`. Victoria los aprueba antes de publicarlos. Puede escribirlos el agente `copywriter`, si existe en `.claude/agents/`.

**4. Navegación para quien tiene prisa**
- Propuesta: un índice pequeño y siempre accesible con Home, UX cases, About y Contact, con enlaces normales a las anclas. Confírmalo con Victoria (pregunta 6).
- Con teclado y lector de pantalla, la página tiene que poder leerse de arriba abajo como un documento normal.

**5. Accesibilidad (WCAG 2.2 AA, igual que ahora)**
- Personajes, paisaje y efectos son decorativos: `aria-hidden="true"`.
- Títulos: un solo `h1` en la página principal, un `h2` por sección y `h3` para los casos dentro de UX cases. No hay saltos de nivel.
- **Movimiento:**
  - Con `prefers-reduced-motion: reduce`, sin paseo animado: escena quieta, secciones visibles al hacer scroll y casos que se abren sin transición.
  - Las animaciones decorativas en bucle se paran solas en menos de 5 s o tienen control para pausarlas (2.2.2).
- **Teclado y foco:**
  - Todo se alcanza con teclado y en orden lógico.
  - El foco se ve: 3px en `--heading`, contraste ≥ 3:1.
- **Contraste:** el texto, ≥ 4.5:1 en día y en noche, medido sobre el fondo real (ilustración incluida).
- **Nombres de los controles:** el nombre accesible empieza por el texto visible (2.5.3) y las zonas clicables miden al menos 24×24px (mejor 44×44).
- **Rendimiento:** scroll fluido en móvil y escritorio, sin errores en la consola.

### Qué se mantiene

- Los textos aprobados de `voice.md`, palabra por palabra, salvo que Victoria cambie alguno.
- El modo día/noche y su botón, con el mismo comportamiento y accesibilidad.
- La tipografía (Cinzel Decorative 400 para títulos y DM Sans para texto) y la paleta de `design.md`, salvo que Victoria decida otra cosa (preguntas 4 y 5).
- El email solo como enlace `mailto:` del botón, no como texto visible (decisión de Victoria).

### Pruebas

Comprueba cada punto en estos seis tamaños, en modo día y en modo noche:

| Tamaño | Ancho × alto |
|---|---|
| Móvil | 375 × 812 |
| Tablet | 768 × 1024 |
| Portátil | 1280 × 800 |
| Escritorio | 1440 × 900 |
| Escritorio ancho | 1920 × 900 |
| Pantalla grande | 2560 × 1000 |

- [ ] Vicky y Margarita pasean con el scroll y cada espacio se abre en el orden Home → UX cases → About → Contact.
- [ ] El texto de cada sección se lee entero y no lo tapa ni el paisaje ni los personajes.
- [ ] Fase 1: cada caso muestra solo título, empresa, TL;DR, primera página, "Main outcomes" y el aviso de NDA. En los archivos publicados no hay ni páginas intermedias ni capturas (búscalo en el código fuente).
- [ ] Fase 2: sin contraseña, ni la página del caso ni sus imágenes se pueden descargar, aunque se conozca la URL. Con la contraseña correcta se abren los cuatro casos, y con una incorrecta sale un error accesible.
- [ ] Fase 2: cada caso se abre en su propia URL y al volver se regresa al mismo punto del paseo.
- [ ] "Request the password" abre un correo a Victoria con el asunto ya escrito.
- [ ] Con teclado: se llega a todo en orden, el foco se ve y se puede entrar y salir de cada caso.
- [ ] En el árbol de accesibilidad: títulos en orden, nada del dibujo, imágenes de los casos con `alt` y nombres de controles que coinciden con su texto visible.
- [ ] Contraste del texto y del foco medido en los dos modos.
- [ ] Con movimiento reducido: sin paseo animado y todo el contenido disponible.
- [ ] Los textos de `voice.md` no han cambiado. Compáralos con la copia que guardaste.
- [ ] Sin errores en la consola y scroll fluido.

### Al terminar

- Actualiza "Hecho" en este archivo y añade a "Decisiones" lo que se haya decidido (estilo, paleta, qué se conservó del hero actual).
- Añade a `context/voice.md` los textos nuevos aprobados y a `context/profile.md` los datos nuevos de los casos.
- Haz push de `bio/` (y de sus archivos, si hay varios) solo si Victoria lo pide. Vercel despliega solo desde `main` y https://vicky-bio.vercel.app es público: cualquiera con el enlace verá el cambio.

### Preguntas para Victoria antes de empezar

1. **Casos de UX** (decidido el 4 dic: entran los cuatro, con la empresa nombrada y en dos fases; ver el punto 3). Queda por saber:
   - ¿Los textos van como en el portfolio o se adaptan al tono más cálido de la web?
   - Para la fase 2: ¿se pueden publicar las capturas tal cual o hay que difuminar los nombres de personas y oficinas?
   - ¿Los casos 1 y 2 comparten el mismo TL;DR o cada uno lleva el suyo?
2. **Personajes:** ¿cómo es Margarita (tamaño, color, orejas, algún gesto suyo)? Para ti, la foto del portfolio (`1. Intro.pdf`) muestra el pelo oscuro, ondulado y por los hombros: ¿sirve como referencia y con qué ropa te represento?
3. **Lo que ya existe:** ¿se quedan el tractor, el campo de girasoles y las semillas del footer? "How I work" no está en la lista de secciones: ¿desaparece, va dentro de About o pasa a ser parte de UX cases?
4. **Estilo:** ¿se mantiene el grabado Toile de Jouy de línea fina o pasas al estilo pintado y más suave de las referencias nuevas?
5. **Color:** las referencias `color-palette-light-inspo.png` y `color-palette-inspo-dark.png`, ¿sustituyen a la paleta actual de pasteles cálidos o solo la inspiran (por ejemplo, para el día y el atardecer o la noche)?
6. **Navegación:** ¿te parece bien un índice pequeño siempre visible para quien quiera saltar directo a UX cases o Contact?
7. **Home:** ¿se queda la presentación actual del hero ("Product designer & UX Strategist turning messy problems into calm, human interfaces…")?
8. **El paseo:** ¿vista lateral (las dos caminan de izquierda a derecha) o cenital (desde arriba, como en `main-character-size.png`)?
9. **Contraseña (fase 2):** si el despliegue actual en Vercel no puede proteger contenido en el servidor, ¿dónde alojamos los casos completos? ¿Y qué asunto quieres que lleve el correo para pedir la contraseña?

## Decisiones

### Tomadas

- **Textos de UX cases** (9 dic): título "Complexity, made clearer.", con la etiqueta "Victoria Martínez / Selected Work" y la entrada "Four case studies in product design."; aviso "Full case study under NDA" en cada caso, y una frase de resumen por caso (en `context/voice.md`). La sección es un acordeón, con los casos cerrados por defecto.
- **Indicaciones de Victoria para el paseo (4 dic):** conservar los textos del portfolio literalmente y compartir el TL;DR entre los dos casos de hipoteca; usar `assets/illustrations` como referencia para los personajes; generar nuevas ilustraciones de pueblo, girasoles, tractor y semillas conservando las animaciones; estilo pintado que mezcla la paleta actual con las nuevas referencias; vista cenital y navegación siempre accesible mediante un mapa o una lupa que abre un modal. Orden: Home → UX cases → How I work → About me → Contact.

**Contenido**
- **Público** (4 dic): empresas que podrían contratarla.
- **Sensación** (4 dic): que al terminar de leer se lleven algo entrañable y tranquilo, y aprecien con facilidad su capacidad creativa y su experiencia profesional.
- **Portfolio dentro de la web** (4 dic): los UX cases van en la propia web, cada uno abierto de forma independiente, no como enlace al portfolio.
- **UX cases en dos fases por NDA** (4 dic): entran los cuatro casos, con la empresa nombrada (CaixaBank, BeInCrypto). En la fase 1 solo se publica el TL;DR, la primera página y los "Main outcomes" de cada caso, con un aviso de bloqueo por NDA. En la fase 2, cada caso tiene su página individual, protegida con una sola contraseña común que se puede pedir a Victoria.
- **Concepto nuevo** (4 dic): videojuego indie en el que Vicky y Margarita pasean por el pueblo y el campo con el scroll, abriendo las secciones Home, UX cases, About y Contact (ver "Más adelante").
- **Etapa de moda: incluida.** Las notas decían dejarla fuera; el 1 dic Victoria pidió contarla como origen de su historia.
- **Cargo:** "Product designer & UX Strategist" en el hero y "UX and product designer" en About. Victoria decidió no unificarlo.
- **Andalucía** nombrada en el primer párrafo: "the village I grew up in Andalusia". Se perdió al volver a v2 y se recuperó el mismo 4 dic.
- **Versión publicada (5 dic):** `bio/index.html` = `drafts/index-v3.html` (v2 con el texto de "Andalusia" y la accesibilidad). El `index-v3` anterior, borrado el 4 dic, era otra versión.
- **Nombre del banco** del proyecto hipoteca: se puede omitir (notas).
- **Portfolio:** el deck de Figma no se puede leer, pero Victoria lo dejó en PDF (`references/portfolio-pdf/`, 4 dic). Es la fuente de los UX cases (`context/ux-cases.md`).

**Visual**
- **Ilustración:** Toile de Jouy con el perfil del pueblo y el campo de girasoles de las referencias, en pasteles cálidos de verano.
- **Títulos:** Cinzel Decorative, peso 400, un solo color.
- **About sin tarjetas:** párrafos seguidos con el título "A little about me", sin subtítulos ni iconos.
- **Semillas:** crecen despacio, una tras otra, a lo largo de todo el scroll del footer.
- **Botones de contacto** más pequeños.
### Descartadas

- **Poste de señales en el hero** (4 dic): no se rehace. Se hizo el 2–3 dic, se perdió al volver a v2 y Victoria decidió no recuperarlo.
- **Peso 500 en los títulos:** se probó y Victoria prefirió 400.
- **Reducir el texto del hero a la mitad** para que cupiera en pantallas anchas: el texto quedaba demasiado pequeño. Se ensanchó la escena.
- **Tarjetas "Professionally" y "Fun facts"** con iconos: sustituidas por texto corrido.
- **Regadera animada** en el footer: eliminada.
- **"Hello there"** en el botón de modo: cambiado a "Good morning".
- **Mostrar el email como texto** junto al botón, para los visores donde `mailto:` no funciona: Victoria prefirió dejarlo así.
- **Textos de relleno** ("kindness in microcopy", azulejos, albaricoques, jardín en el balcón): sustituidos por datos de las notas.
- **Repetir los paseos con Margarita** en dos párrafos: reformulado.
