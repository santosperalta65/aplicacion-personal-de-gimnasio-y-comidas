# Rutina adaptable

Coach de gimnasio y comidas de uso personal (un solo usuario). Se instala en el celular como PWA y funciona sin conexión.

Este archivo describe el proyecto, no a la persona. Los datos del usuario (objetivo, días, equipo del gym, historial) los carga la encuesta de la app y viven en su `localStorage`. No van en el repo.

## Qué hace

- Una encuesta inicial define objetivo, experiencia, frecuencia (ideal y mínima), días habituales, tiempo, prioridades, molestias, cardio y equipo del gym.
- Cada día, la pestaña **Hoy** recomienda qué entrenar según el día, las sesiones de la semana, el descanso de cada músculo y las series que faltan. Se ajusta al tiempo y a las ganas del momento.
- Permite cambiar un ejercicio si falta una máquina, registra series y pesos, sugiere cuándo subir la carga y guarda el historial.
- El "coach" detecta ritmo real, estancamientos, músculos flojos y necesidad de una semana liviana.

## Arquitectura

- Todo está en un único `index.html`: HTML, CSS y JS sin dependencias ni build.
- Estado en `localStorage` bajo la clave `rutina-adaptable.v1`. Hay respaldo manual en JSON desde la pestaña Mi gym.
- El coach es un **motor de reglas** determinista, sin IA. Cada recomendación muestra su motivo.
- Biblioteca de ejercicios en el array `EX`, con patrón de movimiento (`slot`), músculo, equipo requerido y estrés articular. Las alternativas salen del mismo `slot` y músculo, filtradas por el equipo disponible.
- Plantillas de día en `TPL` y divisiones por frecuencia en `SPLITS`.

## Reglas de trabajo

- Español rioplatense, voseo, textos cortos y directos.
- Mobile first: se usa con una mano, en el gym. Controles de al menos 44 px.
- Respetar el tema claro y oscuro del sistema (tokens CSS en `:root`).
- Compatibilidad de datos: si cambia la forma de lo guardado, migrar en `load()`. No perder historial.
- Nada personal ni secretos en el repo. Las claves de API van en Apps Script, nunca acá.
- Cambios de código en una rama por tema y se juntan a `main` con un pull request chico. Solo se abre un PR si se pide.

## PWA

- `manifest.webmanifest`, `icons/` y `sw.js` hacen la app instalable y utilizable sin conexión. Las rutas son relativas porque Pages la sirve desde una subcarpeta.
- Al cambiar `index.html`, el manifest o los íconos, **subir `VERSION` en `sw.js`**. Si no, el teléfono sigue mostrando la copia vieja.
- Los archivos de la app se sirven desde la copia guardada y se actualizan en segundo plano: un cambio se ve en la segunda apertura.

## Cómo probar

Abrir `index.html` en el navegador. Para una revisión automática se puede usar Playwright contra `file://`: completar la encuesta, cargar un historial de prueba por `localStorage` y mirar la pestaña Hoy y los errores de consola.

## Más contexto

- Estado y próximos pasos: `ROADMAP.md`
- Por qué se decidió cada cosa: `docs/decisiones.md`
