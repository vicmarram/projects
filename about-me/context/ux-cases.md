# UX cases

Fuente: el portfolio en PDF de Victoria, `references/portfolio-pdf/`. Son 24 páginas sueltas, una por PDF, con texto en inglés y capturas. Es la misma estructura del portfolio web (https://www.vickymartinez.es/).

**Están bajo NDA.** En la web, solo se publican el TL;DR, la primera página y los "Main outcomes" de cada caso, con la empresa nombrada. El resto (proceso, soluciones y capturas) solo puede ir detrás de una contraseña que se compruebe en un servidor. Ver "Next task" y "Más adelante" en `plan.md`.

Todo lo que hay aquí sale de esos PDF. Si algo choca con `profile.md` o con las notas de la entrevista, se indica. Los textos del portfolio están en inglés: para la web, cítalos o adáptalos en el tono de `voice.md`, y que Victoria los apruebe.

## Presentación del portfolio (`1. Intro.pdf`, `7. About.pdf`)

- **Titular:** "Product designer, specialized in complex, regulated products end to end with data-heavy flows."
- **Experiencia:** "In my recent roles in banking and digital media, I have owned design for high-stakes B2E, B2B & B2C journeys."
- **Ahora:** integra la IA en su flujo de diseño y se prepara la certificación de accesibilidad IAAP CPACC.
- **About, frase principal:** "I've learned that good design is about understanding what's really going on, deciding what matters, and making it work for everyone involved."
- **"What is it like to work with me?":**
  1. *Alignment out of conflict:* cuando negocio e ingeniería no se ponen de acuerdo, mapea expectativas y restricciones hasta tener una propuesta que todos puedan aprobar.
  2. *The real problem, not just the brief:* probar pronto saca a la luz lo que los documentos no recogen, como el miedo de los usuarios a equivocarse.
  3. *Systems thinking:* un hueco en un solo flujo la llevó a auditar los patrones de navegación de más de 20 proyectos B2E.
  4. *Pragmatism:* victorias rápidas que mueven métricas mientras la estrategia toma forma, y soluciones que se pueden construir.
  5. *Continuous learning:* IA en su flujo de trabajo y certificación IAAP CPACC.
- **Cierre:** es honesta con los límites, del sistema y del proyecto. Le gustan las perspectivas distintas, valora su tiempo de concentración y busca formas de trabajar más fluidas para todo el equipo.

## Índice de casos (`2. Work.pdf`, "Selected Work")

Hay cuatro casos, agrupados en tres bloques:

| Bloque | Caso | PDF | Empresa |
|---|---|---|---|
| Identifying pain points in complex banking products with multiple user roles | 1. Designing Trust Into A High-Stake Banking Flow | 3.1–3.6 (CB) | Banco (CaixaBank) |
| (el mismo bloque) | 2. Reducing Perceived Cognitive Load In A Data-heavy Flow | 4.1–4.5 (CB) | Banco (CaixaBank) |
| Reducing discrepancies on B2E navigation patterns | 3. Reducing Discrepancies On B2E Navigation Patterns | 5.1–5.5 (DS) | CaixaBank |
| Restructure and redesign a crypto media website | 4. Restructure & Redesign A Crypto Media Website | 6.1–6.5 (BIC) | BeInCrypto |

- **Resumen del bloque bancario:** en flujos largos y exigentes donde intervienen varios roles, centrarse en los puntos de mayor fricción es lo que aligera el flujo y ayuda a completar las tareas con eficacia.
- **El nombre de la empresa:** el portfolio nombra CaixaBank en el caso 3 ("across CaixaBank's internal tools"). Los prefijos "CB" de los PDF de los casos 1 y 2 apuntan al mismo banco, aunque esos casos no lo nombran en el texto. Las notas decían que el nombre del banco "se puede omitir": hay que confirmar con Victoria si se nombra en la web.

## Caso 1 — Designing Trust Into A High-Stake Banking Flow (3.1–3.6)

- **Objetivo:** llevar la tarea de *Resolución* del proceso de hipoteca para empresas del sistema heredado a la nueva plataforma tecnológica y al design system del banco, para que cada rol pudiera completarla con confianza.
- **Contexto:**
  - El proceso era tan largo y la coordinación tan fragmentada que se había dividido en varios MVP.
  - Los clientes solo entraban en el flujo nuevo si su oferta cumplía las condiciones; si no, volvían al sistema heredado.
- **Punto de partida:**
  - Solo tenía un informe funcional y un análisis de pantallas heredadas, anotado con qué conservar y qué quitar, pero sin el porqué.
  - Backend rechazó varias veces sus primeros flujos y wireframes por inviables técnicamente, y las reuniones entre negocio e ingeniería se volvieron tensas.
- **Cómo lo resolvió:**
  - Mapeó las expectativas de negocio, la funcionalidad necesaria y las restricciones técnicas, y presentó wireframes a cada equipo por separado.
  - Aun así nadie aprobaba la propuesta de baja fidelidad: la tarea se bloqueó y el MVP2 se retrasó.
  - Se desbloqueó cuando la dirección entró en las sesiones de revisión. Con las dos partes de acuerdo, hizo un prototipo navegable y lo probó con usuarios.
- **Dos problemas que ningún documento recogía:**
  1. No había visibilidad entre roles: los roles expertos no sabían cuándo una tarea estaba lista para ellos.
  2. Miedo a equivocarse: los gestores temían gestionar las condiciones de aprobación de Riesgos y Precios, porque un error podía acabar en un expediente disciplinario.
- **Soluciones, por principio de usabilidad:**
  - **Visibility of system status:** la pantalla se dividió en dos zonas. Una muestra los datos de gestión del caso (nivel de permiso del usuario, oficina gestora frente a oficina actual y estado del contrato). La otra muestra el itinerario de firma, con las acciones de cada paso. Además, las acciones cambian según el permiso del usuario y la fase del contrato, y cada paso tiene un estado claro y accesible.
  - **User control & freedom:**
    - Confirmación de firma en un modal, porque un toast no se veía lo suficiente.
    - El usuario puede aceptar la oficina propuesta o elegir otra con un widget de búsqueda.
    - Se le dice adónde ha ido la siguiente firma y quién puede verla.
    - Un campo opcional permite elegir quién firma en segundo lugar, y eso bloquea la oficina para que el contrato no se desvíe.
  - **Error prevention:**
    - Una vista previa sin compromiso de las condiciones.
    - Un aviso de que el sistema no puede comprobar si Riesgos cambió datos.
    - Separadores entre bloques de información.
    - Un selector de fecha que solo deja elegir hoy o más adelante.
    - Acciones renombradas para que su alcance quede claro ("Reconsider" pasó a "Reconsider operation").
- **Resultados:**
  1. En la prueba de seguimiento, el 80% de 7 participantes describió el flujo como directo y rápido, y se sentía mejor informado de las acciones disponibles y de en qué punto estaba el contrato.
  2. La tarea rediseñada salió en el MVP2. Negocio e ingeniería acordaron un único flujo viable técnicamente.
  3. Las necesidades reales salieron antes de construir, gracias a probar un prototipo navegable.
  4. Más control y menos riesgo: el usuario elige quién recibe el contrato, y las condiciones de aprobación están diseñadas para reducir errores.

## Caso 2 — Reducing Perceived Cognitive Load In A Data-heavy Flow (4.1–4.5)

Es el "proyecto hipotecario" de `profile.md` y de las notas: préstamo hipotecario para particulares.

- **Objetivo:** reducir el tiempo de tramitación de las solicitudes de hipoteca de particulares para que el banco cerrara más contratos.
- **Contexto:**
  - Negocio creó un rol nuevo, el *Mortgage Center*: agentes de back-office sin trato con el cliente, dedicados a introducir grandes cantidades de datos en las tareas más lentas para liberar a los gestores de oficina.
  - Era un usuario nuevo con necesidades sin definir. Además, había que averiguar qué tareas consumían más tiempo.
- **El conflicto:**
  - Uno de los indicadores de negocio era el número de clics por tarea.
  - Para reducirlo, las propuestas metían en cada tarea muchos datos y acciones, y pedían tablas con todo lo introducido. El resultado eran tablas con scroll horizontal infinito.
  - Su planteamiento: *"Reducing clicks isn't the same as reducing effort."*
- **Cómo lo resolvió:**
  1. Mapeó el flujo de cada rol a partir de la documentación funcional y localizó las tareas más exigentes.
  2. Acordó con los equipos cada tarea, el tipo de datos que necesitaba y la prioridad de cada campo.
  3. Con wireframes encontró dónde estaba la carga de verdad: en dos tareas, *Guarantees* (garantías) y *Appraisal* (tasación). Las dos exigían muchos datos y documentos de varios roles: Mortgage Center, tasadora, gestoría y Registro de la Propiedad.
- **Guarantees:**
  - Negocio quería mantener el estilo heredado, con tablas enormes, y los patrones del design system no daban para esta tarea. Ese hueco llevó a la auditoría del caso 3.
  - **La solución:**
    - Una sola tabla para los tres tipos de garantía (personal, hipotecaria y prendaria), reducida a 5 campos más acciones.
    - Cada fila abre un subflujo secuencial; el primer paso, elegir el tipo, da contexto al resto.
    - Campos dinámicos según el caso.
    - Pasos más cortos y menos densos.
    - Guardado en cada paso.
- **Appraisal:**
  - Las dependencias entre roles hacían esperar en cada paso, y el retraso podía hacer perder plazos de firma al cliente.
  - Definió wireframes para cada paso y cada caso posible. El ir y venir entre roles dejó clara la necesidad real: un canal de comunicación dentro de la propia aplicación.
- **Resultados:**
  1. Un patrón nuevo para la introducción densa de datos: una tabla infinita convertida en 5 campos más subflujos contextuales.
  2. La auditoría del design system: el hueco de esta tarea llevó a auditar los patrones de navegación de más de 20 proyectos B2E.
  3. Se identificó la necesidad de un canal de comunicación entre roles, que asumió otro equipo.
- **Nota del portfolio:** el proyecto no llegó a la fase de prototipo. El banco trasladó su dirección a otra área de la empresa para convertirlo en producto insignia e introducir IA.
- **Diferencia con las notas de la entrevista:** las notas dicen que su solución "recibió el ok de negocio" y que "su flujo se estableció como nuevo patrón". El portfolio habla de "un patrón nuevo" (Guarantees) y de la auditoría, pero no de la reunión en la que negocio aceptó el flujo, y aclara que no hubo prototipo. Ese dato sigue pendiente (ver `plan.md`).

## Caso 3 — Reducing Discrepancies On B2E Navigation Patterns (5.1–5.5)

- **Objetivo:** evaluar cómo se implementaban los patrones de navegación en los procesos complejos de las herramientas internas, para medir adopción, coherencia y deuda técnica, y definir lo que de verdad necesitaban los equipos de producto B2E.
- **Origen:** al definir la navegación de la solicitud de hipoteca para particulares (caso 2), el proceso necesitaba una profundidad de navegación que los patrones del design system no soportaban.
- **Equipo:** trabajó con un diseñador UX de Banca Internacional mientras ella cubría Banca Nacional. Auditaron juntos los proyectos B2E de las dos divisiones, con procesos modelados en BPM y sin modelar.
- **Hallazgos en más de 20 proyectos:**
  1. Menos de la mitad usaba los patrones de navegación del design system; el resto los había modificado o se los saltaba por restricciones técnicas.
  2. Dos proyectos necesitaban una revisión técnica a fondo.
  3. Pocos proyectos usaban bien los componentes de contexto y feedback del sistema, uno de los problemas más críticos.
  4. Parte de la causa era la deriva entre diseño y código: la documentación del design system y la técnica no coincidían, así que los equipos improvisaban y sumaban deuda técnica.
- **Qué hizo:**
  - Agrupó los casos de uso por complejidad de navegación, con flujos en modo edición y modo vista:
    - **3 niveles:** una tabla de la que salen subprocesos, con modales.
    - **4 niveles:** una pantalla hub con tareas independientes que llevan a tablas y subprocesos.
    - **Integración con widgets y aplicaciones externas.**
  - Creó versiones nuevas de los componentes, con variantes, casos de uso, estados y modos, a partir de un benchmark de otros design systems y del conocimiento del equipo de desarrollo.
  - Documentó cada componente y patrón en Confluence, con especificaciones, ejemplos de uso correcto e incorrecto y flujos por nivel de complejidad.
- **Resultados:**
  1. Un patrón de navegación nuevo que se adapta a la complejidad de cada tarea, aprobado técnicamente. Impulsó su adopción con presentaciones a stakeholders y apoyo directo a los equipos, y la documentación v.2 se convirtió en la fuente única de verdad.
  2. El design system y la documentación técnica quedaron alineados.
  3. El patrón se adoptó en 13 proyectos; los otros 7 quedaron registrados como deuda conocida.
  4. Banca Nacional e Internacional comparten ahora los mismos estándares de navegación.
- **Nota del portfolio:** las imágenes son archivos de trabajo en curso; la documentación final de Confluence no se muestra.

## Caso 4 — Restructure & Redesign A Crypto Media Website (6.1–6.5)

- **Producto:** BeInCrypto, un medio digital sobre criptomonedas. El enlace del portfolio es "Visit beincrypto".
- **Punto de partida:** 95% de rebote, más del 75% de usuarios que no bajaban del primer pantallazo y una sesión media de 1:07 min.
- **Objetivo:** entender por qué se iban los usuarios, para definir una estrategia de marca que se adaptara a ellos, con más engagement y más anunciantes.
- **Proceso:**
  - Evaluación heurística combinando las metodologías SIRIUS y PURE, con todo el equipo de producto.
  - Benchmark de competidores.
  - Análisis de comportamiento con Hotjar, cruzado con los datos demográficos de Google Analytics para una primera segmentación.
- **Hipótesis:**
  - Facilitar el acceso a contenido y funciones relacionadas aumenta el tiempo de sesión y reduce el rebote.
  - Simplificar categorías y estructurar el layout reduce el coste de interacción.
- **Estrategia:** acceso a contenido de calidad de forma sencilla. Un layout y una arquitectura de información nuevos, alineados con las preferencias de los usuarios y los estándares del sector, y funciones nuevas para llegar al contenido relevante.
- **Home (web y móvil):**
  - Lo más actual y relevante en el hero.
  - Descubrimiento de artículos recientes y relacionados.
  - Sección "Most read".
  - Layout claro, con menos ruido visual.
  - Longitud controlada, sin scroll infinito.
- **Search (web y móvil):**
  - Lo más reciente primero.
  - Búsqueda predictiva.
  - Banner de aprendizaje con lecciones de trading y guías para principiantes.
- **Resultados:**
  1. La sesión media se multiplicó por 2,5: de 1:07 a 2:50 min.
  2. El rebote bajó casi 10 puntos, del 95,8% al 85%.
  3. La empresa empezó a conversar con sus usuarios, con oportunidades para sus productos, su contenido y su marketing.
  4. *(Proyección, no resultado):* más usuarios recurrentes podrían traducirse en mejores servicios de publicidad B2B y más ingresos.
- **Nota del portfolio:** refleja su trabajo hasta 2021; la web actual puede haber cambiado.

## Imágenes de los casos

Las páginas de los PDF incluyen capturas, wireframes y flujos anotados con números, que sirven como material visual de cada caso. Antes de publicarlas:

- **Datos personales:** algunas capturas bancarias muestran nombres de personas, por ejemplo en `3.3 CB-Visibility.pdf`, y nombres de oficinas. Confirmar con Victoria si se pueden publicar tal cual o hay que difuminarlos.
- **Formato:** para la web hay que exportarlas como imágenes y no publicar los PDF. Cada imagen lleva un `alt` que diga qué muestra.
