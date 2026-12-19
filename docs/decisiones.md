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
