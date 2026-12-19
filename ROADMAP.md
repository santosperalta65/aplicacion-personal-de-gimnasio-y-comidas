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
- Hecho: publicada en GitHub Pages (el repo es público).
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

## 7. Identidad visual (Horni) — hecho, con ajustes pendientes
Decisiones en `docs/decisiones.md` (11 a 14). Se implementa en pull requests chicos, uno por tema:
- Hecho: colores "Amanecer" y tipografía Baloo 2 + Nunito, en claro y oscuro.
- Hecho: ícono de Horni en `icons/` (192, 512, maskable y apple-touch).
- Hecho: Horni en Hoy, con cuatro poses según el estado del día (imágenes WebP en `img/`).
- Hecho: sesión en curso, una serie a la vez, con la lista completa como alternativa (se elige en Mi gym).
- Hecho: bienvenida de 4 pantallas saltables antes de la encuesta, con "Ya tengo un respaldo".
- Hecho: rangos y progreso (6 etapas) en Historial, y pantalla de subida de rango al guardar una sesión.
- Pendiente: Horni en Comidas (cuando exista la pestaña, ver sección 4) y descanso a pantalla completa con Horni.
- Pendiente: probar la paleta con luz fuerte de gimnasio y ajustar contraste si hace falta.

## 8. Parte de gimnasio: más simple y propia — en curso
Decisiones 15 y 16 en `docs/decisiones.md`. Un pull request chico por tema:
- Hecho: nombre de la app, Hornero Gym.
- Hecho: Hoy con menos texto (decisión 17).
- Pendiente: lo mismo en sesión en curso, Mi plan, Historial, Mi gym y la encuesta.
- Pendiente: rutina propia (días con ejercicios fijos) con pegar texto o editor a mano. La foto con IA queda en pausa.
- Ideas: pared de ladrillos por series, aviso de récord personal, descanso a pantalla completa, gráfico de progreso.
- Pendiente: verificar el nombre en Play Store y en el INPI.

### Revisión de UX (19/12): pendientes por orden
1. Hecho: tras la encuesta se abre Hoy.
2. Hecho: botones secundarios a 44 px y barra inferior y foco en pantallas anchas.
3. Hecho: peso inicial sugerido en la primera serie; sesión con menos botones (decisión 19).
4. Hecho: editar el perfil sin rehacer la encuesta; Mi gym con equipamiento primero (decisión 20).
5. Hecho: primera semana más suave, Historial vacío más chico y Mi plan con el "por qué" plegado (decisión 21).
6. Motivo para volver: aviso de récord personal y progreso por serie, no solo por sesión.
