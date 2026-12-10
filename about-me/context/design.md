# Estilo visual

## Concepto

Grabado Toile de Jouy de un pueblo blanco andaluz con campo de girasoles, en pasteles cálidos de verano. Ilustración de línea fina con tramas (hatch, líneas, puntos), nunca fotografía.

## Tipografía

- **Títulos:** Cinzel Decorative, peso 400 (Victoria prefiere 400 a 500). Un solo color para todos los títulos.
- **Texto:** DM Sans 400/500/700.

## Paleta (modo día)

| Token | Color | Uso |
|---|---|---|
| cream | #FFF1D9 | fondo |
| heading / toile | #1D5A77 | títulos, botones, foco |
| ink | #23465C | texto |
| terracotta | #A64B3D | etiquetas, trazos |
| coral | #C9654E | acentos |
| peach | #E7B18E | tierra |
| butter / sun | #EBCB70 / #F3D47D | sol, girasoles |
| sage | #93A982 | hojas |
| footer (topsoil) | #EFC6A8 | subsuelo |

## Modo noche

El sol se convierte en luna y cae la noche sobre el pueblo (luces en ventanas, estrellas). Colores: cream #101D36, ink #F5E6D1, heading #F0BF83, footer #2E2840. (La versión posterior a v2 usaba heading #F8D3A4; los tokens de Paper siguen con ese valor.)

## Movimiento

- El tractor cruza la pantalla con el scroll.
- En el footer, las semillas crecen despacio y una tras otra durante el scroll.
- Todo se desactiva con `prefers-reduced-motion`. Animaciones decorativas finitas (menos de 5 s). Las estrellas parpadean dos veces y hay una sola estrella fugaz.

## Accesibilidad (requisito)

- WCAG 2.2 AA.
- El nombre accesible de cada botón empieza por su texto visible (control por voz).
- Iconos SVG y emojis de botones ocultos al lector (`aria-hidden="true"`).
- Todas las ilustraciones son decorativas y van ocultas al lector.
- Contraste de texto ≥ 4.5:1 y de indicador de foco ≥ 3:1, en día y en noche.
