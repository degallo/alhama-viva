# Alhama Viva · Portal web de la campaña (prototipo)

Este archivo es el encargo completo. Léelo entero antes de escribir código. Todo el material de apoyo está en este mismo repositorio (`docs/` y `assets/`).

## 1. Qué hay que construir

Un **prototipo navegable y funcional** del portal web de la campaña de marketing social **"Alhama Viva"**, simulado **en plena campaña**. El portal es el canal principal de la campaña: centraliza la comunicación y es la plataforma donde:

- los **vecinos de Alhama de Granada** que quieren ofrecer su casa para una **estancia de prueba de un mes** publican su oferta;
- los **hogares teletrabajadores de Granada** que se plantean mudarse descubren esas casas, contactan con el vecino anfitrión y solicitan una visita o una estancia;
- el **intermediario municipal** revisa ofertas y acompaña el proceso;
- cualquiera puede ver cómo va el piloto (transparencia).

Es un **proyecto académico** (asignatura Marketing Social y Político, Universidad de Granada, Grupo 14). No se va a poner en marcha de verdad: todo lo que aparece (casas, anfitriones, testimonios, mensajes, cifras de seguimiento) es **simulado**, pero tiene que parecer y funcionar como la web real en funcionamiento.

Idioma de toda la web: **español de España**. Sin emojis.

## 2. El proyecto en una página (fuente: `docs/`)

- **Causa:** frenar la despoblación de Alhama de Granada atrayendo nuevos vecinos que conservan su trabajo gracias al teletrabajo.
- **Conducta objetivo:** que hogares teletrabajadores de Granada capital y su área metropolitana trasladen su residencia habitual a Alhama y **se empadronen**. Paso intermedio: **vivir y teletrabajar un mes en Alhama** (estancia de prueba).
- **Público prioritario:** hogares (la unidad de decisión es el hogar, no la persona) de 28 a 45 años, de Granada capital y área metropolitana, que teletrabajan al menos dos días por semana, cansados del coste y el ritmo de la ciudad; parejas con hijos pequeños o que planean tenerlos. Secundarios: retornados (nacidos en Alhama o con familia allí) como embajadores.
- **Fase del cambio:** en contemplación respecto a irse de Granada, en precontemplación respecto a Alhama (el pueblo no está en su lista).
- **Barreras prioritarias:** 1) sin red local no hay acceso a vivienda; 2) riesgo percibido de una decisión difícil de revertir; 3) Alhama no está entre sus opciones.
- **Teoría:** capital social (Coleman, Woolcock): faltan los "puentes" entre recién llegados y vecinos.
- **Hipótesis de cambio:** si los hogares encuentran en Alhama una **red de acogida** (un **vecino anfitrión** + un **intermediario municipal** que facilita información y vivienda para una estancia de prueba de un mes), aumentará la probabilidad de que prueben a vivir allí y después se empadronen.
- **Idea central (claim):** **«Antes de mudarte, prueba Alhama durante un mes»** (versión corta: «Antes de mudarte, prueba Alhama»).
- **Llamada a la acción:** «Conoce Alhama, descubre las viviendas disponibles y solicita información para realizar una estancia de prueba».
- **Encuadre alternativo investigado (E5):** A «Una casa a menos de una hora de Granada: vive un mes en Alhama antes de decidir» (vivienda) frente a B «Que Alhama no se vacíe: nuevos vecinos para un pueblo con futuro» (despoblación). En la web, el mensaje principal habla al hogar desde su vida concreta (vivienda, metros, euros, tiempo); la despoblación aparece como causa de fondo, no como culpa ni como petición de sacrificio.
- **Propuesta de valor:** económica (más casa por mucho menos dinero), funcional (más tiempo propio, espacio para teletrabajar), emocional (vida tranquila en comunidad). Condición: probarlo antes de decidir.
- **Mix:** Producto = estancia de un mes con vivienda, orientación municipal y vecino anfitrión. Precio = información clara, apoyo en la búsqueda y **ayuda parcial de 200 € por estancia**. Distribución = viviendas para estancias, **coworking municipal Termadomo**, contacto con intermediarios locales. Comunicación = dar a conocer Alhama como alternativa residencial y la posibilidad de probar. Socios = Ayuntamiento, propietarios, asociaciones locales.
- **Objetivos del piloto (12 meses):** primario, **3 hogares empadronados**; secundarios, **12 hogares** que hacen una visita de exploración (primeros 6 meses de intervención) y **6 hogares** que completan una estancia de un mes.
- **Presupuesto:** **4.700 €** (3.200 € monetarios + 1.500 € en especie). Partidas en `docs/E3_diseno_intervencion.md`.
- **Cronograma:** Preparación (meses 1-2) · Producción y puesta a punto (3-4) · Lanzamiento (5) · Implementación, estancias (6-9) · Seguimiento (6-11) · Evaluación (12).

### Cifras verificadas que se pueden usar (con su fuente en pie o tooltip)

| Dato | Valor | Fuente |
|---|---|---|
| Población 1950 → 2025 | 10.564 → 5.547 habitantes | INE vía Foro-Ciudad (2025); IECA (2026) |
| Pérdida 2014-2024 | -8,6 % | IECA (2026) |
| Movimientos 2024 | 345 salidas / 271 llegadas; 64 defunciones / 42 nacimientos | IECA (2026) |
| Edad media | 44,5 años | E1 |
| Distancia a Granada | 46,8 km | E1 |
| Precio vivienda | unos 900 €/m² en Alhama frente a 2.685 €/m² en Granada capital (+8,1 % en un año) | idealista (2026); RealAdvisor (2026) |
| Teletrabajo 2025 | 15,6 % de los ocupados (7,9 % habitual, 7,7 % ocasional); 39 % de empresas con modelo híbrido | INE (EPA) en InfoJobs (2026) |
| Municipios < 5.000 hab. | 68.814 nuevos residentes en 2024, séptimo año de crecimiento | MITECO (2025) |
| Deseo frente a plan | 63 % de quienes buscan vivienda querría vivir en un entorno rural; solo el 11 % lo planea | Fotocasa (2025) |
| Autobús a Granada | 3 al día, unos 80 minutos | E2 |

No inventes otras cifras reales sobre Alhama (población por barrios, precios concretos de calles, horarios, etc.). Si una sección necesita un dato que no está aquí ni en `docs/`, usa un valor claramente simulado y márcalo como tal, o deja un hueco señalado con `TODO(dato)`.

### Reglas éticas que la web tiene que cumplir (vienen de la E3)

- **Transparencia:** nada de expectativas poco realistas. La web dice también lo difícil: poca vivienda en el mercado, transporte público limitado (obliga al coche), fibra por confirmar fuera del núcleo urbano, el teletrabajo depende de cada empresa. Debe haber una sección tipo **"Lo que tienes que saber antes de venir"**.
- **Voluntariedad:** la estancia es libre y no compromete a mudarse. Nunca culpabilizar a quien decide no quedarse.
- **Propietarios sin presión:** condiciones claras, se puede retirar la oferta cuando quieran.
- **Recursos comprobados:** cada casa muestra qué se ha verificado (conexión medida, habitabilidad) y quién lo verificó (intermediario municipal).
- **Datos personales:** solo para gestionar estancias y evaluar el piloto. Página de privacidad.
- **Sin conflictos de interés:** los colaboradores no condicionan la decisión del hogar.

## 3. Identidad visual "Alhama Viva"

La identidad se creó para el vídeo de la entrega E3 (`assets/video/alhama-viva-e3.mp4`, vertical, mírate su estética). Concepto del vídeo: **"volver a encender las luces del pueblo"** (casas blancas, ventanas que se iluminan, luz cálida de atardecer).

**Paleta** (usa exactamente estos valores como variables CSS / tokens):

| Token | Hex | Uso recomendado en web |
|---|---|---|
| `cream` | `#faf5ec` | Fondo principal |
| `sand` | `#e8dfc9` | Fondos secundarios, bordes, etiquetas |
| `terra` | `#e8704a` | Color de acción principal (botones, enlaces destacados) |
| `teal` | `#5fb3ba` | Secundario, estados "verificado", gráficos |
| `gold` | `#f2b84b` | Cifras grandes, luz de ventanas, destacados |
| `coral` | `#f4a08a` | Acentos suaves |
| `night` | `#0b121b` | Texto principal y secciones oscuras (hero nocturno, pie) |
| `navy` | `#1d2c44` | Secciones oscuras alternativas |
| `deep` | `#0e1a2b` | Degradados de noche |

Comprueba contraste AA: el `terra` sobre `cream` no sirve para texto pequeño; para botones usa texto `night` o `cream` en negrita según dé el contraste, o una variante más oscura de terra (calcúlala y documéntala).

**Tipografía** (archivos en `assets/fonts/`, licencia OFL, sírvelos en local con `@font-face`, no desde Google Fonts):
- Títulos: **Fraunces SemiBold** (`Fraunces-SemiBold.ttf`), interletrado ligeramente negativo en tamaños grandes.
- Texto: **Source Sans 3** Regular y SemiBold (`SourceSans3-Regular.ttf`, `SourceSans3-SemiBold.ttf`).
- Etiquetas: Source Sans 3 SemiBold, mayúsculas, interletrado amplio (como los `Label` del vídeo).

**Elementos del vídeo que hay que trasladar a la web:** cifras grandes en Fraunces y color `gold`/`teal`; "chips" redondeados con borde de color (`teal`, `terra`, `gold`); tarjetas redondeadas (radio grande); hero nocturno con casas blancas y ventanas que se encienden.

**Logotipo:** no existe. Diseña un **wordmark "Alhama Viva"** en Fraunces con un pequeño símbolo en SVG (por ejemplo, una casa blanca con una ventana encendida en `gold`, o un perfil de casas sobre el tajo con una luz). Entrégalo como componente y como `public/logo.svg` y `public/favicon.svg`.

**No uses el escudo municipal de Alhama** como logotipo de la campaña ni des a entender que es una web oficial del Ayuntamiento. El Ayuntamiento aparece como **socio** (simulado) en la sección de socios, como texto.

**Tono:** cercano, concreto y honesto. Habla de la vida del hogar en metros, euros y minutos. Tuteo. Frases cortas. Nada de tono institucional ni de "España vaciada" como lamento.

## 4. Simulación: "en plena campaña"

Toda la simulación se controla desde **un único archivo de configuración** (`src/data/campana.ts`) para poder cambiar la "fecha de hoy" y las cifras:

- Piloto ficticio de enero a diciembre de 2027. Lanzamiento en mayo de 2027 (mes 5).
- **Hoy simulado: 15 de julio de 2027 (mes 7, fase de implementación).**
- Indicadores a esa fecha: **10 de 12** hogares han hecho la visita de exploración; **3 de 6** estancias completadas y **2 en curso**; **1 de 3** hogares empadronados. Presupuesto ejecutado aproximado y coherente con las partidas.
- Plazas de la ayuda de 200 €: 6 en total, coherente con las estancias.

**Datos de ejemplo** (en `src/data/*.ts` o JSON, todos ficticios):
- **8 a 10 casas** con variedad realista: casa de pueblo en el casco antiguo, casa con patio cerca del Tajo, piso en el centro, casa con huerto en las afueras, cortijo reformado a pocos kilómetros, ático con vistas, casa grande para familia, estudio para una persona. Cada una: título, zona aproximada (sin dirección exacta), dormitorios, baños, m², espacio de trabajo (sí/no, descripción), **conexión verificada** (tipo y velocidad medida, o "por confirmar"), calefacción, mascotas, patio/terraza/huerto, accesibilidad, distancia a pie o en coche al coworking Termadomo, al centro de salud y al colegio (valores aproximados y marcados como estimados), **calendario de disponibilidad** por meses, **precio de la estancia** (orientativo, por debajo de Granada) y la ayuda de 200 € aplicable, normas de la casa, fotos, **anfitrión** asociado y estado (`publicada`, `pendiente de verificación`, `reservada`, `en estancia`).
- **6 a 8 vecinos anfitriones** con nombre, edad aproximada, breve presentación en primera persona, qué ofrecen ("te enseño el mercado de los sábados", "presento a la AMPA", etc.). Mezcla de propietarios, retornados y vecinos de toda la vida.
- **4 a 6 hogares** ficticios en distintas fases (visitante, en estancia, estancia terminada, empadronado, decidió no mudarse y se cuenta con respeto).
- **Testimonios y diario de campaña** (5-6 entradas): crónicas de estancias, una visita guiada, una jornada de acogida en el coworking, una entrada honesta sobre una familia que decidió no quedarse.
- **Agenda** de actividades de acogida (visitas guiadas mensuales, café de bienvenida, jornada en el coworking, ruta por el Tajo).

Puedes usar lugares reales y conocidos de Alhama como contexto general (los Tajos de Alhama, el casco histórico y el barrio árabe, la Iglesia de la Encarnación, el Balneario de Alhama, el entorno del Parque Natural Sierras de Tejeda, Almijara y Alhama, el coworking municipal Termadomo). No inventes direcciones, nombres de calles ni negocios reales.

**Aviso visible siempre:** una franja fina arriba o abajo con el texto «Prototipo académico · Universidad de Granada · Los datos, casas y personas son simulados». Que no estorbe pero que no se pueda pasar por alto.

## 5. Mapa de la web

1. **Inicio (landing)**
   - Hero nocturno con casas blancas y ventanas que se encienden poco a poco (SVG o canvas animado, ligero; respeta `prefers-reduced-motion`). Claim, subtítulo con el encuadre de vivienda y dos botones: «Ver casas disponibles» y «Ofrecer mi casa».
   - Cifras animadas al entrar en pantalla (contadores): 46,8 km, ~900 €/m² frente a 2.685 €/m², 15,6 % teletrabaja, 10.564 → 5.547.
   - «Cómo funciona» en 4 pasos: **Conoce** (visita de exploración) → **Prueba** (un mes con vecino anfitrión) → **Decide** (sin compromiso) → **Quédate** (acompañamiento al empadronamiento y alquiler a largo plazo).
   - Propuesta de valor en tres tarjetas (económico, funcional, emocional).
   - Casas destacadas (carrusel o rejilla de 3).
   - Contador de la campaña ("Así va el piloto": visitas, estancias, empadronamientos frente a objetivo) con enlace a Transparencia.
   - Testimonio destacado, vídeo de la campaña (`assets/video/alhama-viva-e3.mp4`, reproductor vertical con póster), próximas actividades, socios, preguntas frecuentes.
2. **Casas** (`/casas`): listado con filtros (dormitorios, espacio de trabajo, conexión verificada, mascotas, exterior, mes disponible), orden, vista lista y vista mapa.
3. **Ficha de casa** (`/casas/:id`): galería, datos, bloque **"Verificado por el intermediario municipal"** (conexión medida, habitabilidad, fecha), anfitrión, qué incluye la estancia, distancias, calendario, precio y ayuda, normas, y botón **«Solicitar estancia»** o **«Pedir visita»** → formulario (composición del hogar, días de teletrabajo, mes deseado, motivación, consentimiento de datos) → confirmación y la conversación aparece en el panel.
4. **Ofrece tu casa** (`/ofrece-tu-casa`): por qué participar (seguridad, intermediación municipal, inquilino conocido, posible alquiler largo después), condiciones claras, compromiso de no presión y formulario **multipaso** para publicar una oferta (datos de la vivienda, equipamiento y conexión, fotos con vista previa en el navegador, disponibilidad por meses, condiciones y precio orientativo, presentación del anfitrión, revisión y envío). Al enviar, la oferta queda **"pendiente de verificación"** y aparece en el panel del anfitrión y en la bandeja del intermediario.
5. **Quiero probar Alhama** (`/prueba`): mini cuestionario del hogar (cuántos sois, días de teletrabajo, necesidades: colegio, coworking, mascota, coche) que **recomienda casas compatibles** y explica por qué encajan. Botón para pedir la visita de exploración.
6. **Vivir en Alhama** (`/vivir-en-alhama`): servicios de cabecera comarcal (centro de salud, colegios, instituto), coworking Termadomo, conexión y transporte, naturaleza y balneario, asociaciones, comparativa "Granada frente a Alhama" (vivienda, metros por el mismo dinero, tiempo) con datos de la tabla de cifras, y la sección **"Lo que tienes que saber antes de venir"**.
7. **Red de acogida** (`/acogida`): quiénes son los vecinos anfitriones y el intermediario municipal, qué hacen, cómo hacerse anfitrión sin ofrecer casa, agenda de actividades.
8. **Historias** (`/historias` y `/historias/:slug`): diario de la campaña.
9. **Transparencia** (`/transparencia`): indicadores del piloto frente a objetivos (gráficos sencillos con la paleta), cronograma de 12 meses con la fase actual marcada, presupuesto de 4.700 € por partidas y forma de financiación, compromisos éticos.
10. **Mi panel** (`/panel`): área privada **simulada** (sin login real). Selector de rol visible "Ver como: Hogar · Anfitrión · Intermediario municipal" con usuarios de demo precargados.
    - Hogar: mis solicitudes y su estado, mensajes con el anfitrión, documentos de la estancia, checklist de llegada.
    - Anfitrión: mis ofertas (estado, editar, pausar, retirar), solicitudes recibidas (aceptar/proponer otra fecha), mensajes.
    - Intermediario: bandeja de ofertas pendientes de verificar (aprobar con checklist), solicitudes en curso, resumen de indicadores.
    - **Mensajería** tipo chat entre hogar y anfitrión, con hilos de ejemplo precargados y respuestas simuladas.
11. **Sobre el proyecto** (`/proyecto`): qué es Alhama Viva, origen académico (asignatura, Grupo 14, autores: Javier Benítez Escobedo, Alejandro Manchón Alfonso, Daniel Ruiz García), enfoque de marketing social (conducta, barreras, hipótesis) explicado en lenguaje llano, socios.
12. **Preguntas frecuentes**, **Contacto / ventanilla única** (formulario simulado) y **Privacidad**.

Pie: navegación, contacto ficticio de la ventanilla, socios (texto), aviso de prototipo.

## 6. Requisitos técnicos

- **Stack:** Vite + React + TypeScript. React Router con **`HashRouter`** (para GitHub Pages). CSS con variables (tokens de la sección 3); puedes usar Tailwind si configuras la paleta y las fuentes como tokens, no colores sueltos.
- **Sin backend.** Estado con un store ligero (Zustand o Context) **persistido en `localStorage`**: una oferta publicada, una solicitud o un mensaje enviados siguen ahí al recargar. Botón "Restablecer demo" en el panel que vuelve a los datos iniciales.
- **Fotos subidas** por el formulario: vista previa con `URL.createObjectURL` y guardado reducido (miniatura en base64 de tamaño limitado) para no llenar `localStorage`.
- **Mapa:** Leaflet con teselas de OpenStreetMap y su atribución, centrado en el casco de Alhama de Granada (aprox. 37.006, -3.990). Las casas con **ubicación aproximada** (círculo, no chincheta exacta). Si el mapa no carga, la vista lista sigue funcionando.
- **Rendimiento y accesibilidad:** responsive (móvil primero; el público lo verá desde el móvil), objetivo Lighthouse > 90 en rendimiento y accesibilidad, imágenes en WebP con `loading="lazy"`, HTML semántico, foco visible, textos alternativos, contraste AA, `prefers-reduced-motion`.
- **SEO básico:** título y descripción por página, Open Graph con imagen del hero.
- **Despliegue:** GitHub Pages con un workflow de GitHub Actions (`.github/workflows/deploy.yml`) que construya en cada push a `main`. Configura `base` en `vite.config.ts` con el nombre del repositorio.
- **Código:** componentes pequeños y legibles, datos separados de la vista (`src/data/`), textos en español. Un `README.md` con cómo arrancar (`npm install`, `npm run dev`), cómo desplegar y cómo cambiar fotos y datos.

## 7. Fotos

Las fotos van en `assets/fotos/` (lee `assets/fotos/LEEME.md`). Puede que al empezar la carpeta esté vacía o incompleta.

- Usa un **mapa único de imágenes** (`src/data/fotos.ts`) que asocie cada casa, cada anfitrión y cada sección con un archivo. Así cambiar una foto es cambiar un archivo, no tocar componentes.
- **Si falta una foto, no rompas nada:** genera un **marcador ilustrado en SVG** con la identidad (casas blancas, tejados terra, luz gold, cielo navy o cream) con variaciones por casa. Nunca uses imágenes de bancos genéricos que no sean de Alhama.
- Si tu entorno tiene acceso a Wikimedia Commons, puedes descargar fotos de Alhama de Granada con licencia libre; en ese caso crea `/creditos` con autor y licencia de cada una. Si no hay acceso, no insistas: usa los marcadores.
- Optimiza las fotos que haya (WebP, 1600 px de ancho máximo y una versión de 600 px para tarjetas).
- Para los anfitriones ficticios, **no uses fotos de personas reales**: usa avatares ilustrados o iniciales sobre color de la paleta.

## 8. Cómo trabajar

1. Lee `docs/` (especialmente `E3_diseno_intervencion.md`, `E1_diagnostico.md` y `E2_teoria_y_barreras.md`).
2. Crea el esqueleto (Vite, rutas, tokens, fuentes, layout, aviso de prototipo) y súbelo.
3. Construye en este orden: Inicio → Casas y ficha → Ofrece tu casa → Panel y mensajería → Quiero probar → Vivir en Alhama → Transparencia → resto.
4. Haz commits pequeños y descriptivos en español.
5. Antes de dar algo por terminado: `npm run build` sin errores ni avisos de TypeScript, revisa en anchura de móvil (390 px) y de escritorio (1440 px), y recorre los tres flujos completos: publicar una casa → verificarla como intermediario → solicitarla como hogar → aceptar como anfitrión → intercambiar mensajes.
6. Al final, deja en el `README.md` una lista de lo que está simulado y de lo que faltaría para una versión real (autenticación, base de datos, verificación de identidad, protección de datos, moderación).

## 9. Lo que no hay que hacer

- No presentarla como web oficial del Ayuntamiento ni usar el escudo como logotipo.
- No inventar cifras reales, direcciones o negocios de Alhama.
- No prometer viviendas, ayudas o conexión que el piloto no garantiza.
- No recoger datos reales: los formularios no envían nada fuera del navegador.
- No usar emojis ni tono de anuncio inmobiliario.
