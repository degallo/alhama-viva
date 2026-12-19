# Alhama Viva · Portal de la campaña (prototipo)

Prototipo navegable del portal web de **Alhama Viva**, la campaña de marketing social contra la despoblación de Alhama de Granada: «Antes de mudarte, prueba Alhama durante un mes».

Proyecto académico de la asignatura Marketing Social y Político (Universidad de Granada, Grupo 14). **Las casas, anfitriones, hogares, mensajes y cifras de seguimiento son simulados.** Las cifras de contexto (población, vivienda, teletrabajo) proceden de las fuentes citadas en `CLAUDE.md` y en la propia web.

Web publicada: https://degallo.github.io/alhama-viva/

## Qué incluye

| Página | Ruta | Qué hace |
|---|---|---|
| Inicio | `#/` | Hero con el pueblo de noche (se encienden tantas ventanas como hogares han hecho la visita), cifras, cómo funciona, casas, estado del piloto, testimonio, vídeo de la campaña, agenda y preguntas |
| Casas | `#/casas` | Listado con filtros y vista de mapa (Leaflet + OpenStreetMap, ubicaciones aproximadas) |
| Ficha de casa | `#/casas/:id` | Galería, datos, verificación municipal, anfitrión, meses libres, precio con ayuda y formulario de solicitud |
| Ofrece tu casa | `#/ofrece-tu-casa` | Formulario en 6 pasos con subida de fotos; la oferta queda pendiente de verificación |
| Quiero probar | `#/prueba` | Cuestionario del hogar que recomienda casas y explica por qué encajan y qué no |
| Mi panel | `#/panel` | Área privada simulada con tres papeles: hogar, anfitrión e intermediaria municipal, con mensajería |
| Vivir en Alhama | `#/vivir-en-alhama` | Servicios, transporte, comparativa de vivienda y «Lo que tienes que saber antes de venir» |
| Red de acogida | `#/acogida` | Intermediaria, vecinos anfitriones, hacerse anfitrión sin casa y agenda |
| Historias | `#/historias` | Diario de la campaña |
| Transparencia | `#/transparencia` | Indicadores frente a objetivos, calendario, presupuesto de 4.700 € y compromisos éticos |
| Presentación | `#/presentacion` | Las 15 diapositivas del Grupo 14 rehechas como pantallas interactivas: cifras animadas, el pueblo que se apaga, puentes de capital social, cartas del mix que se giran, presupuesto filtrable, la web navegable dentro de la diapositiva, votación de encuadres y cierre con las luces del pueblo. Flechas o deslizar para avanzar, F pantalla completa, I índice. El PDF original se descarga desde la barra |
| Otras | `#/proyecto`, `#/preguntas`, `#/contacto`, `#/privacidad` | Sobre el proyecto, preguntas frecuentes, ventanilla y privacidad |

### Recorrido de demostración

1. **Ofrece tu casa** y envía una oferta. Queda «pendiente de verificación».
2. En **Mi panel**, cambia a «Intermediaria municipal» y verifícala (habitabilidad, condiciones y velocidad medida).
3. Abre la casa desde **Casas** y pulsa «Solicitar estancia» (como el hogar de demo Rocío y Tomás).
4. En **Mi panel**, cambia a «Anfitrión»: aparece tu perfil; acepta la solicitud o propone otro mes.
5. Escribe en **Mensajes**: la otra parte responde sola a los dos segundos.

Todo se guarda en el `localStorage` del navegador. «Restablecer demo» (al final del panel) vuelve a los datos iniciales.

## Arrancar en local

```bash
npm install
npm run dev
```

Abre http://localhost:5173/alhama-viva/

`npm run build` genera la web en `dist/`. Antes de cada `dev` y `build` se ejecuta `scripts/sync-assets.mjs`, que copia las fuentes y el vídeo de `assets/` a `public/` y optimiza las fotos.

## Publicar

Cada push a `main` lanza `.github/workflows/deploy.yml`, que construye y publica en GitHub Pages (Settings > Pages > Source: GitHub Actions). Si cambias el nombre del repositorio, actualiza `base` en `vite.config.ts`.

## Cambiar fotos y datos

- **Fotos:** mételas en `assets/fotos/` con los nombres de `assets/fotos/LEEME.md` (por ejemplo `hero-alhama-atardecer.jpg` o `casa-01/fachada.jpg`). Al construir se convierten a WebP (1.600 px y 600 px). Si falta una foto, la web dibuja una ilustración con la identidad de la campaña. El mapa de claves está en `src/data/fotos.ts`.
- **Fecha simulada, indicadores, presupuesto y cifras:** `src/data/campana.ts`.
- **Casas:** `src/data/casas.ts`. **Anfitriones e intermediaria:** `src/data/anfitriones.ts`. **Hogares, solicitudes y mensajes iniciales:** `src/data/hogares.ts`. **Historias:** `src/data/historias.ts`. **Agenda:** `src/data/agenda.ts`. **Preguntas:** `src/data/faq.ts`.

## Identidad visual

Paleta y tipografía de la identidad «Alhama Viva» creada para el vídeo de la E3 (tokens en `src/styles/global.css`):

| Token | Hex | Uso |
|---|---|---|
| cream | `#faf5ec` | Fondo |
| sand | `#e8dfc9` | Fondos secundarios |
| terra | `#e8704a` | Botón principal (texto night, contraste 6,1:1) |
| terra-tinta | `#b4471f` | Enlaces sobre cream (5,0:1), variante oscura calculada para AA |
| teal | `#5fb3ba` | Verificado, gráficos |
| teal-tinta | `#2a7178` | Texto teal sobre cream (5,1:1) |
| gold | `#f2b84b` | Luces, cifras destacadas |
| coral | `#f4a08a` | Acentos |
| night / navy / deep | `#0b121b` / `#1d2c44` / `#0e1a2b` | Texto y secciones de noche |

Tipografía: Fraunces SemiBold (títulos) y Source Sans 3 (texto), servidas en local desde `assets/fonts` (licencia OFL). Logo: `public/logo.svg` y `public/favicon.svg`.

## Qué está simulado y qué faltaría para una versión real

Simulado:
- Casas, anfitriones, hogares, mensajes, historias, agenda, fecha de «hoy» (15 de julio de 2027) e indicadores del piloto.
- El área privada no tiene contraseñas: el selector de papel cambia de usuario.
- Los formularios no envían nada; las respuestas en la mensajería son automáticas.
- Lo ejecutado del presupuesto.

Faltaría para ponerlo en marcha:
- **Autenticación** de hogares, anfitriones y personal municipal, con papeles y permisos.
- **Base de datos y servidor** para casas, solicitudes, mensajes y documentos (ahora todo vive en el navegador).
- **Verificación de identidad** de propietarios y hogares, y verificación real de las viviendas.
- **Protección de datos**: registro de actividades de tratamiento, consentimientos, plazos de conservación y derechos (RGPD y LOPDGDD).
- **Moderación** de fichas, fotos y mensajes, y canal de incidencias.
- **Notificaciones** por correo o SMS, firma electrónica del documento de condiciones y tramitación de la ayuda.
- Fotos reales de Alhama y de cada vivienda, con permiso de sus autores.
