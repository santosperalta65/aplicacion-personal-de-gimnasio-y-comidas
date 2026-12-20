# Registro de decisiones

Cada entrada dice qué se decidió, por qué y qué se descartó.

## 1. PWA y no todo en Apps Script
**Decisión:** una PWA instalable, con Apps Script solo como respaldo y proxy de IA.
**Por qué:** en el gym suele no haber señal y una web app de Apps Script no funciona sin conexión. Además corre en un iframe lento, sin instalación ni cronómetro fluido.
**Descartado:** app completa en Apps Script.

## 2. Datos locales en el celular
**Decisión:** el estado vive en `localStorage`, con respaldo manual en JSON.
**Por qué:** es un uso personal, funciona sin conexión y no requiere cuentas ni servidor.
**Consecuencia:** el navegador guarda los datos por sitio. Cambiar de dirección o de dispositivo exige exportar y restaurar el respaldo.

## 3. Sin build, y código en archivos chicos
**Decisión:** HTML, CSS y JS planos, sin librerías ni build. Primero todo estaba en un solo `index.html` y después se separó en `estilos.css` y siete archivos de `js/` (ver `CLAUDE.md`).
**Por qué:** se publica y se revisa fácil y no hay dependencias. Al separar, un cambio toca un solo archivo de unos 2 a 21 KB en lugar de uno de 63 KB, lo que reduce el costo de leerlo y editarlo en cada sesión.
**Cómo:** scripts clásicos que comparten el ámbito global, cargados en orden. Se verificó que las 11 pantallas generan el mismo HTML que antes de separar.

## 4. Rutinas por patrón de movimiento
**Decisión:** las plantillas definen espacios por patrón (empuje, tirón, sentadilla, etc.) y el motor elige el ejercicio.
**Por qué:** permite adaptar al tiempo disponible, al equipo del gym y a las molestias, y ofrecer alternativas equivalentes.
**Descartado:** rutinas fijas con ejercicios escritos.

## 5. Coach de reglas, sin IA por ahora
**Decisión:** la recomendación diaria es un motor determinista que explica su motivo.
**Por qué:** funciona sin conexión, es predecible y se puede probar. La IA aporta conversación y fotos, no la lógica de entrenamiento.
**Después:** sumar Claude vía Apps Script como proxy para no exponer la clave.

## 6. Recomendar el día según músculos y semana, no por orden fijo
**Decisión:** cada día se puntúan las sesiones posibles por descanso de cada músculo (menos de 24 h penaliza, más de 72 h suma), series que faltan en la semana y continuidad del ciclo.
**Por qué:** si se falta un día, el orden fijo deja de tener sentido. Así se cubren los músculos atrasados.
**Reglas de estado:** "sí o sí" si los días que quedan solo alcanzan para el mínimo. "Descanso" si los músculos descansaron menos de 48 h o ya se cumplió el mínimo en un día no habitual.

## 7. Versión mínima en vez de saltear
**Decisión:** con "casi nada" de ganas se arma una sesión de unos 30 min con lo esencial.
**Por qué:** un día corto sostiene el hábito mejor que un día salteado.

## 8. Videos por enlace por ahora
**Decisión:** el botón "Ver video" abre una búsqueda en YouTube.
**Por qué:** la vista previa del artifact no permite incrustar videos de otros sitios. Se resuelve al publicar como PWA, con videos curados.

## 9. Nada personal en el repo
**Decisión:** el repo contiene el código y el contexto del proyecto. Los datos y preferencias del usuario viven solo en la app.
**Por qué:** el repo puede pasar a público para usar GitHub Pages y las claves de API nunca deben estar ahí.

## 10. Service worker: copia primero, actualización en segundo plano
**Decisión:** los archivos de la app se responden desde la copia guardada y se actualizan por detrás. Las tipografías de Google se guardan la primera vez que se abre con conexión.
**Por qué:** abre al instante y sin señal. Si la primera apertura es sin conexión, se usan tipografías de reserva del sistema.
**Consecuencia:** un cambio de código se ve recién en la segunda apertura, y hay que subir `VERSION` en `sw.js` en cada cambio para renovar la copia.

## 11. Identidad visual: Horni, el hornero coach
**Decisión:** la app tiene una mascota, Horni, un hornero (ave) trabado pero simpático que hace de coach. Cada sesión es un "ladrillo" y el progreso se cuenta en ladrillos.
**Por qué:** ningún gimnasio ni app de comidas tiene un coach con carácter propio, y la idea de construir el progreso ladrillo a ladrillo se apoya en lo que la app ya hace (racha, semana liviana, versión mínima). Se descartó el toro por ser lo más común del rubro y una versión de estética de obra por verse "mala onda".
**Coach y rangos:** el Horni adulto es siempre el coach que habla. Los rangos son el progreso del usuario y viven en una pantalla aparte: Huevo (0-2 ladrillos), Pichón (3-11), Volantón (12-35), Hornero (36-80), Hornero Fornido (81-199) y Maestro Hornero (200+). Los rangos solo suben, nunca bajan, para no generar culpa. Los umbrales son una estimación a ajustar con el uso. Implementado en `RANKS` (`js/estado.js`): los ladrillos son las sesiones guardadas, se muestran en Historial y al subir de rango aparece una hoja de celebración.
**Reglas de aparición:** Horni aparece en Hoy, en logros y al subir de rango. Nunca tapa una acción.

## 12. Paleta "Amanecer" y tipografía
**Decisión:** fondo crema `#FFF6E3`, verde vital `#2FBF71` para rellenos, verde bosque `#12664A` para texto de acento, celeste `#DDF3FC` para etiquetas. El modo oscuro usa verde bosque profundo `#0E2B24`, no negro. Títulos en Baloo 2 y texto en Nunito.
**Por qué:** salud, motivación y esperanza, y distinta del azul de otras apps. El plumaje naranja de Horni contrasta con el verde.
**Detalle técnico:** el verde vital no tiene contraste suficiente como texto sobre fondo claro, así que hay dos variables: `--accent` (relleno, con texto oscuro encima) y `--accent-text` (texto y foco).

## 13. Sesión en curso: una serie a la vez
**Decisión:** la pantalla de sesión muestra una serie a la vez, con peso y repeticiones grandes y un botón principal abajo. El descanso ocurre en la misma pantalla. Se suma "Ver sesión completa" (lista de series) y una opción en Mi gym para elegir entre las dos vistas.
**Por qué:** se usa con una mano en el gym. La lista de series es más rápida para quien conoce su rutina, por eso queda como alternativa.
**Estado:** implementado. La vista por defecto es una serie a la vez. El descanso sigue siendo la barra de abajo con cuenta regresiva, no una pantalla completa (queda como mejora). Las superseries alternan entre los dos ejercicios.

## 14. Bienvenida antes de la encuesta
**Decisión:** antes de la encuesta, cuatro pantallas saltables: presentación de Horni, qué entrenar, registrar series y rangos. Incluye "Ya tengo un respaldo" para restaurar datos.
**Estado:** implementado. Se muestra una sola vez (`S.pref.welcomed`) y solo si todavía no hay encuesta cargada. Quien restaura un respaldo la salta.

## 15. Nombre de la app: Hornero Gym
**Decisión:** la app se llama **Hornero Gym** (nombre en el ícono, en el manifest y en el título). La mascota sigue siendo Horni.
**Por qué:** "Rutina" es genérico y ya existe como app en la App Store. Santos descartó "Hornero" solo porque tenía que decir gimnasio. "Horni" como nombre de app se descartó por sonar a una palabra vulgar en inglés; como mascota queda. Otras opciones vistas: Ladrillo Gym, Serie a Serie y Fornido.
**Consecuencias:** la clave de `localStorage` sigue siendo `rutina-adaptable.v1` para no perder datos ni el respaldo. Para ver el nombre nuevo en el ícono hay que desinstalar y volver a instalar la app en el celular. Falta verificar el nombre en Play Store y en el INPI.

## 16. Foto de rutina con IA: en pausa
**Decisión:** cargar una rutina desde una foto con IA queda afuera por ahora (Santos lo ve poco factible).
**Alternativa prevista:** "rutina propia" (días con ejercicios fijos), con pegar texto o armarla a mano. Ver sección 8 del ROADMAP.

## 17. Menos texto: una cosa por pantalla
**Decisión:** cada pantalla muestra lo que decide y deja lo demás plegado detrás de un toque. En Hoy: Horni, el título, "≈ X min · N ejercicios" y "Empezar sesión". Los motivos van en "¿Por qué?", ganas, tiempo y sesión en "Ajustar", la lista en "Ver ejercicios" y solo se ve una nota del coach (el resto, en "Más del coach").
**Por qué:** Hoy tenía unos 9 bloques de texto antes del botón y la gente se pierde. Los motivos no se borran porque explicar cada recomendación es parte de lo distinto de la app.
**Cómo:** el estado de lo plegado vive en `hoyOpen` (`js/pantallas.js`) y no en `<details>`, porque la app vuelve a dibujar la pantalla en cada acción y un `<details>` se cerraría. Se aplica pantalla por pantalla, en pull requests chicos.

## 18. Después de la encuesta, directo a Hoy
**Decisión:** al terminar la encuesta (o rehacerla) se abre **Hoy**, no Mi plan.
**Por qué:** Mi plan era la pantalla con más texto de la app justo en el momento en que se espera ver qué hacer ahora. Surgió de la revisión de UX del 19/12 (ver ROADMAP, sección 8).

## 19. Sesión en curso: menos botones y peso inicial
**Decisión:** en "una serie a la vez" quedan a la vista "Ver video" y "Deshacer serie N" (solo si hay una serie hecha), más un "Más" que abre Cambiar, + Serie, Ver sesión completa y Me quedan menos minutos. El reloj de la sesión baja de tamaño y de peso visual.
**Peso inicial:** la primera vez que se hace un ejercicio con equipo, un botón "Usar X kg para empezar" completa el peso: 20 kg con barra o Smith, 5 kg con mancuernas y 10 kg en máquinas y poleas. Son valores livianos y orientativos. Al marcar una serie, las que siguen arrancan con el mismo peso.
**Por qué:** había 5 botones secundarios y el campo de peso vacío no decía qué poner. "Deshacer" no se esconde porque un toque errado en el gym tiene que poder corregirse al instante.

## 20. Editar el perfil sin rehacer la encuesta; Mi gym reordenado
**Decisión:** en Mi plan cada fila del perfil se toca y abre una hoja para cambiar solo ese dato (objetivo, nivel, frecuencia, días, tiempo, prioridad, molestias, cardio). No se puede dejar menos días habituales que el mínimo. Cambiar la frecuencia reinicia la rotación y cambiar el tiempo reinicia el de hoy. En Mi gym el orden pasa a ser equipamiento, vista de la sesión, gimnasios y respaldo, y el selector de gimnasios queda plegado ("Tengo más de un gym") mientras haya uno solo.
**Por qué:** cambiar un dato obligaba a repetir los 9 pasos, y Mi gym empezaba por lo menos importante (selector, nombre y "Nuevo gym", con "Mi gym" repetido tres veces).

## 21. Primera semana suave y estados vacíos más chicos
**Decisión:** en la primera semana de un plan nuevo (o si todavía no hay historial) el coach no pasa a "Hoy toca sí o sí" por el mínimo y lo dice en los motivos ("Es tu primera semana: sin presión por el mínimo"). Desde la semana siguiente rige la regla de siempre. En Historial, sin sesiones no se muestran las barras ni la lista: solo el rango y "Tu primera sesión aparece acá". La tira de los 6 rangos y "¿Por qué este plan?" quedan plegados detrás de un toque.
**Por qué:** quien abría la app por primera vez un sábado recibía "sí o sí" con 0 sesiones, cuando todavía no tuvo oportunidad de empezar. Y las pantallas vacías ocupaban todo el alto con ceros y pájaros grises.
**Cuidado:** `S.planAt` se guarda al terminar la encuesta. Para datos anteriores sin `planAt`, la regla de "primera semana" solo aplica si no hay historial.
