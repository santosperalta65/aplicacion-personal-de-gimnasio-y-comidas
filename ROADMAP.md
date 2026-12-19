# Roadmap

Estados: hecho, en curso, pendiente.

## 1. Entrenamiento: motor y coach — hecho
- Biblioteca de ejercicios con alternativas por equipo disponible.
- Armado de sesión según tiempo, con series reducidas y superseries cuando falta tiempo.
- "Me quedan X min": replanifica a mitad de sesión.
- Registro de series, cronómetro de descanso, sugerencia de carga e historial.
- Encuesta inicial y recomendación diaria (día, sesiones de la semana, descanso por músculo).
- Coach: ritmo real, músculos flojos, estancamiento, racha y semana liviana.

## 2. App instalable y sin conexión — en curso
- Hecho: `manifest.webmanifest`, íconos y service worker (`sw.js`) que guarda la app y las tipografías. Probado sin conexión en un servidor local.
- Pendiente: publicar en GitHub Pages (requiere decidir si el repo pasa a público).
- Pendiente: instalar en Android desde Chrome y probar en el celular.
- Pendiente: migrar los datos del artifact de claude.ai con el respaldo JSON.

## 3. Videos de los ejercicios — pendiente
- Hoy el botón abre una búsqueda en YouTube.
- Curar un video corto por ejercicio (unos 70) e incrustarlo.
- Los videos requieren conexión.

## 4. Comidas — pendiente
- Objetivo de calorías y proteína según objetivo y peso.
- Comidas frecuentes de un toque.
- Código de barras con Open Food Facts.
- Más carbohidratos los días de entrenamiento.

## 5. Respaldo y sincronización — pendiente
- Apps Script que sincronice con Google Sheets.
- Gráficos de progreso.

## 6. IA — pendiente
- Apps Script como proxy hacia la API de Claude, con la clave guardada ahí.
- Estimar comidas por foto, conversar con el coach y resumir la semana.

## 7. Identidad visual (Horni) — en curso
Decisiones en `docs/decisiones.md` (11 a 14). Se implementa en pull requests chicos, uno por tema:
- En curso: colores "Amanecer" y tipografía Baloo 2 + Nunito, en claro y oscuro.
- Hecho (en revisión): ícono de Horni en `icons/` (192, 512, maskable y apple-touch).
- Hecho (en revisión): Horni en Hoy, con cuatro poses según el estado del día (imágenes WebP en `img/`).
- Hecho (en revisión): sesión en curso, una serie a la vez, con la lista completa como alternativa (se elige en Mi gym).
- Hecho (en revisión): bienvenida de 4 pantallas saltables antes de la encuesta, con "Ya tengo un respaldo".
- Hecho (en revisión): rangos y progreso (6 etapas) en Historial, y pantalla de subida de rango al guardar una sesión.
- Pendiente: Horni en Comidas (cuando exista la pestaña, ver sección 4) y descanso a pantalla completa con Horni.
- Pendiente: probar la paleta con luz fuerte de gimnasio y ajustar contraste si hace falta.
