<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Sheily-AI/.github/main/profile/assets/sheily-dark.svg">
  <img alt="SHEILY" src="https://raw.githubusercontent.com/Sheily-AI/.github/main/profile/assets/sheily-light.svg" width="320">
</picture>

**Una inteligencia artificial personal que vive en tu propio ordenador.**

[Aplicaciones](#dos-aplicaciones-una-sola-sheily) · [Cómo funciona](#cómo-encajan-las-piezas) · [Memoria](#qué-recuerda) · [Capacidades](#qué-sabe-hacer) · [Permisos](#qué-puede-hacer-y-qué-no) · [Componentes](#los-componentes-por-dentro) · [Repositorios](#repositorios) · [Estado](#qué-falta)

</div>

SHEILY conversa, recuerda y consulta fuentes. Antes de actuar comprueba qué tiene permitido, y guarda un registro de lo que ha hecho. Usa modelos de lenguaje que funcionan en el propio equipo; solo sale a internet cuando necesita una fuente externa o se le configura un servicio de fuera.

El modelo de lenguaje es una pieza que se puede cambiar. Lo que hace que SHEILY sea SHEILY está alrededor: su memoria, sus permisos, sus capacidades y su forma de comprobar lo que dice.

Es un proyecto en desarrollo. No tiene página web ni versión para descargar.

## El proyecto en cifras

| Dato | Valor |
| --- | --- |
| Repositorios | 19 |
| Capacidades en el catálogo de SHEILY | 295 |
| Tipos de memoria | 11 |
| Módulos en Rust del núcleo | 42 |
| Código Rust del núcleo | más de 680.000 líneas, pruebas incluidas |
| Pruebas escritas en Rust para el núcleo | más de 5.000 |

_Recuento hecho sobre el código el 26 de diciembre de 2026. Que una prueba esté escrita no significa que la última versión las pase todas._

## Dos aplicaciones, una sola SHEILY

### Sheily Chat, para los usuarios

Una aplicación de escritorio para Linux donde se habla con SHEILY.

- Cada persona tiene su perfil con contraseña, y el historial guardado en el equipo va cifrado.
- La sesión se bloquea sola tras 10 minutos sin actividad.
- Se puede elegir el estilo de respuesta: automática, breve, equilibrada o detallada.
- Admite adjuntar archivos de texto y código, buscar conversaciones, fijarlas y exportarlas.
- Muestra los pasos que SHEILY ha dado de verdad para responder, con sus tiempos.

### Sheily Studio, para el administrador

El escritorio desde el que se cuida y se desarrolla SHEILY.

- Conversación con SHEILY a través de la consola, con dictado por voz.
- Seguimiento de cada fase de la respuesta: permisos, memoria, búsqueda, plan y entrega.
- Elección del modelo que ocupa cada función.
- Diagnóstico de Colmena y encargos a sus especialistas.
- Editor, terminal y asistentes de programación, heredados de OpenCode.

Las dos hablan con el mismo núcleo, **Cognitiva**, que es donde SHEILY entiende, decide y recuerda.

## Cómo encajan las piezas

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Sheily-AI/.github/main/profile/assets/arquitectura-dark.svg">
  <img alt="Los usuarios entran por Sheily Chat y el administrador por Sheily Studio. Ambas aplicaciones hablan con SHEILY Cognitiva, que trabaja con GLOBUS, INICIO, TIDEX, Lifelong Memory y Avatar. La conexión con Colmena está en revisión." src="https://raw.githubusercontent.com/Sheily-AI/.github/main/profile/assets/arquitectura-light.svg" width="480">
</picture>

</div>

Cada componente es un proyecto separado y no todos intervienen en cada conversación.

### Qué pasa cuando le hablas

1. **Recibe el mensaje** y comprueba quién lo envía y con qué permisos.
2. **Recupera el contexto:** el estado de la conversación, la memoria de trabajo y los recuerdos relacionados.
3. **Interpreta la petición** y prepara un plan para responderla.
4. **Decide si le faltan datos.** Si los necesita, puede buscar fuentes externas; si no puede saberlo, tiene una respuesta específica para reconocerlo.
5. **Ejecuta las capacidades necesarias,** cada una con su propio permiso.
6. **Redacta la respuesta** con el modelo de lenguaje y la revisa antes de entregarla.
7. **Registra el turno** y deja para después el trabajo de fondo, como ordenar los recuerdos.

Es el recorrido general. Cada conversación usa solo los pasos que le hacen falta.

## Qué recuerda

La memoria se guarda en una base de datos PostgreSQL y distingue once tipos de recuerdo:

| Tipo | Qué guarda |
| --- | --- |
| De trabajo | Lo que hace falta para la conversación actual |
| Episódica | Lo que ocurrió en cada conversación |
| Semántica | Conocimientos y conceptos |
| Procedimental | Cómo se hacen las cosas |
| Autobiográfica | La historia de lo vivido, a lo largo del tiempo |
| Prospectiva | Lo que hay que recordar más adelante |
| Implícita | Patrones que se repiten |
| Datos del usuario | Lo que cada persona cuenta de sí misma |
| Creencias | Lo que da por cierto y puede revisar |
| Evidencia | En qué se apoya lo que sabe |
| Fallos | Errores anteriores, para no repetirlos |

- **Consolida con comprobaciones.** Antes de convertir una conversación en recuerdo, verifica que tenga respaldo en lo que se dijo. Si no lo tiene, no lo guarda.
- **Puede olvidar.** Existe una operación específica para borrar recuerdos.
- **Separa a las personas.** Las tablas principales de memoria limitan cada registro a la persona a la que pertenece.

## Qué sabe hacer

SHEILY tiene un catálogo de 295 capacidades. Cada una declara qué hace, qué riesgo tiene y qué permiso necesita.

| Área y número | Ejemplos |
| --- | --- |
| **Funcionamiento y recuperación** · 70 | Guardar el estado, reanudar un trabajo, vigilar errores |
| **Razonamiento y estado** · 62 | Planificar, revisar creencias, prever resultados |
| **Memoria y aprendizaje** · 40 | Guardar, recuperar, consolidar y olvidar |
| **Código y ejecución aislada** · 39 | Analizar, proponer cambios, probar en un entorno separado |
| **Permisos y supervisión** · 27 | Evaluar reglas, autorizar efectos, auditar |
| **Trabajos de varios pasos** · 25 | Investigar un tema, revisar un proyecto |
| **Investigación** · 15 | Buscar, leer páginas, comprobar citas |
| **Lenguaje, voz y modelos** · 14 | Conversar, transcribir, leer en voz alta |
| **Correo y archivos** · 3 | Preparar y enviar correo, borrar un archivo |

De las 295, solo 39 pueden intervenir de forma directa en una conversación normal; la mayoría se activa cuando un trabajo la pide. 42 están marcadas como de riesgo alto. Estar en el catálogo no significa estar activada en todas las instalaciones.

## Qué puede hacer y qué no

- **Todo efecto necesita permiso.** Las 295 capacidades declaran expresamente qué autoridad necesitan para actuar.
- **Lo delicado se confirma.** Una petición puede quedar en espera hasta que la persona la confirme.
- **Bloqueado, pendiente y hecho son cosas distintas.** SHEILY no presenta como terminado algo que no se ha ejecutado.
- **El código se ejecuta aparte,** en un entorno aislado con sus propios límites.
- **Aprender no es cambiarse sola.** Una mejora propuesta pasa por evaluación antes de poder aceptarse.
- **Los registros ocultan contraseñas y claves.**

Estas son reglas del diseño, presentes en el código. No equivalen a una garantía de que no haya fallos.

## Los componentes por dentro

<details>
<summary><b>Cognitiva</b> · el núcleo</summary>
<br>

Está escrito sobre todo en Rust y repartido en 42 módulos: conversación, planificación, memoria, permisos, inferencia, registro, ejecución aislada y consola, entre otros. Las capacidades se describen en un lenguaje propio, llamado SHL, que enlaza cada una con su contrato, su política y el código que la ejecuta.

La configuración de ejemplo usa Qwen3 8B como modelo de conversación local.

</details>

<details>
<summary><b>GLOBUS</b> · fuentes externas</summary>
<br>

Busca, captura y contrasta información de internet.

- **Buscadores:** Bing, DuckDuckGo, Google Noticias, SearXNG y Exa.
- **Conocimiento general:** Wikipedia, Wikidata e Internet Archive.
- **Ciencia:** PubMed, Europe PMC, Crossref y OpenAlex.
- **Datos concretos:** terremotos (USGS y EMSC) y resultados deportivos.

Extrae afirmaciones de cada fuente, las compara entre sí y tiene en cuenta si el dato puede haber caducado. Algunas fuentes necesitan configuración o clave propia. Está escrito en Python y Rust.

</details>

<details>
<summary><b>INICIO</b> · observación y admisión del aprendizaje</summary>
<br>

Observa cómo se comporta el sistema y decide si hay pruebas suficientes para aprender algo. Lo que no convence queda bloqueado o en cuarentena.

Los cambios de estructura avanzan por fases: evaluación aislada, prueba en la sombra, prueba limitada y activación, con posibilidad de revocarlos. No entrena el modelo de lenguaje con el que se conversa. Está escrito en Python y tiene más de 1.000 pruebas.

</details>

<details>
<summary><b>TIDEX</b> · evaluación del aprendizaje</summary>
<br>

Analiza las mejoras propuestas y decide si están listas para pasar a la aprobación final. Trabaja con pruebas en la sombra, adaptadores de modelos, memoria de procedimientos y un control último que exige evidencia. Ese control no puede activar nada por su cuenta. Está escrito en Rust, con más de 900 pruebas.

</details>

<details>
<summary><b>Lifelong Memory</b> · archivo de evidencia</summary>
<br>

Conserva una copia de las conversaciones confirmadas y permite consultarlas como prueba. También prepara candidatos de entrenamiento, que solo pueden aceptarse a través de TIDEX y con aprobación de una persona. No sustituye a la memoria de Cognitiva, que es la que manda. Está escrito en Python.

</details>

<details>
<summary><b>Avatar</b> · cuerpo y voz</summary>
<br>

Una androide de cerámica blanca y metal que vive en el escritorio.

- Doce emociones: alegría, tristeza, enfado, miedo, sorpresa, asco, interés, aburrimiento, vergüenza, orgullo, cansancio y neutra.
- Doce gestos y una biblioteca de 36 movimientos.
- Escucha, habla y mueve los labios al ritmo de la voz.
- Una pizarra holográfica muestra los pasos reales de la tarea en curso.

Funciona en Linux con tarjeta gráfica NVIDIA.

</details>

<details>
<summary><b>Colmena</b> · especialistas locales</summary>
<br>

Un grupo de modelos locales, cada uno con un papel:

- **Dirección** (gpt-oss 20B): plan y reparto del trabajo.
- **Código 3D** (Spark X2.6 4B y Qwen2.5 Coder 14B): propuestas para Blender.
- **Revisión visual** (Gemma 3 4B): inspección de imágenes.
- **Movimiento** (Qwen2.5 Coder 14B): animación y expresiones.
- **Sistemas** (Qwen2.5 Coder 14B y Qwen3 8B): revisión de código y arquitectura.

Los especialistas proponen; no ejecutan los cambios. El objetivo es que el usuario le pida algo a SHEILY y sea ella quien los dirija. Esa conexión está en revisión y todavía no forma parte de la versión instalada.

</details>

<details>
<summary><b>Android</b> · cliente móvil</summary>
<br>

Una aplicación en Kotlin para Android 10 o posterior. Guarda cifrados los mensajes pendientes de enviar, ofrece voz y comprueba la firma de cada actualización antes de instalarla. Necesita conectarse a un servidor propio de SHEILY.

</details>

<details>
<summary><b>Auditoría y despliegue</b> · Project Auditor, Deployment Orchestrator y Architect</summary>
<br>

- **Project Auditor** revisa repositorios, funcionamiento, dependencias, documentación y permisos de la organización.
- **Deployment Orchestrator** comprueba de dónde sale cada versión y si es compatible, y reúne los resultados de los auditores. Su visto bueno no basta para desplegar.
- **Architect** lee un proyecto sin ejecutarlo, dibuja sus conexiones y ayuda a investigar las dudosas. Es un prototipo.

</details>

<details>
<summary><b>Neural Prompt Engine</b> · investigación</summary>
<br>

Una red pequeña, de unos 52.000 parámetros, que aprende a redactar instrucciones para modelos de lenguaje. En su última evaluación superó a un texto fijo, pero no a un filtro sencillo de palabras, y no mejoró las respuestas del modelo pequeño con el que se probó. Se conserva como experimento.

</details>

## Repositorios

El código es privado, así que aquí se describe cada repositorio sin enlazarlo. Los dos públicos sí llevan enlace.

### El núcleo

- **SHEILY-COGNITIVA** · _en uso, en desarrollo activo_<br>
  El cerebro de SHEILY, escrito sobre todo en Rust: conversación, memoria, permisos y registro de cada acción.

### Las aplicaciones

- **SHEILY-STUDIO** · _en uso, en desarrollo activo_<br>
  El escritorio del administrador. Se basa en el proyecto libre OpenCode.
- **SHEILY-AVATAR** · _en desarrollo activo_<br>
  El cuerpo 3D de SHEILY: voz, gestos, emociones y movimiento. Se basa en el proyecto libre Hermes Avatar.
- **SHEILY-ANDROID** · _en desarrollo_<br>
  La aplicación para el móvil.

### Conocimiento y aprendizaje

- **GLOBUS** · _en desarrollo, con versión instalable_<br>
  Busca fuentes en internet, las guarda y contrasta lo que dicen.
- **INICIO** · _en desarrollo, con versión instalable_<br>
  Observa cómo funciona el sistema y decide qué puede aprenderse, siempre con pruebas.
- **TIDEX** · _en desarrollo, con versión instalable_<br>
  Evalúa lo aprendido y controla qué mejoras se aceptan.
- **SHEILY-LIFELONG-MEMORY** · _en desarrollo_<br>
  Conserva las conversaciones como evidencia y prepara candidatos de entrenamiento.
- **SHEILY-INICIO-CONNECTOR** · _en desarrollo_<br>
  El puente que une a SHEILY con INICIO y comprueba lo que pasa entre ambos.

### Especialistas

- **SHEILY-COLMENA** · _en desarrollo; su conexión con SHEILY, en revisión_<br>
  Modelos locales que proponen planes y revisiones de modelos 3D y de código.
- **SHEILY-COLMENA-CHAT** · _se va a retirar_<br>
  Un acceso directo a Colmena desde Studio. Dejará de hacer falta cuando se le pida todo a SHEILY.

### Calidad y despliegue

- **PROJECT-AUDITOR** · _en desarrollo, con versión instalable_<br>
  Revisa el código, el funcionamiento y la documentación de los demás proyectos.
- **SHEILY-DEPLOYMENT-ORCHESTRATOR** · _en desarrollo_<br>
  Comprueba el origen y la compatibilidad de cada versión antes de instalarla.
- **SHEILY-ARCHITECT** · _prototipo_<br>
  Dibuja el mapa de un proyecto de software y ayuda a investigar sus conexiones.

### Investigación y base común

- **NEURAL-PROMPT-ENGINE** · _experimento_<br>
  Un motor en Rust que aprende a redactar instrucciones para modelos de lenguaje y mide el resultado.
- **SHEILY** · _en uso_<br>
  La configuración compartida y el inventario de todo el proyecto.
- **[llama.cpp](https://github.com/Sheily-AI/llama.cpp)** · _copia pública_<br>
  Copia del proyecto libre [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp), que permite ejecutar modelos de lenguaje en el propio equipo.
- **[.github](https://github.com/Sheily-AI/.github)** · _público_<br>
  La portada pública.
- **.github-private** · _privado_<br>
  La portada para miembros y las herramientas internas de la organización.

**Qué significa cada estado.** _En uso_: está instalado y se trabaja con ello. _Con versión instalable_: hay una versión preparada, aunque el proyecto sigue cambiando. _En desarrollo_: el código existe, pero no se presenta como terminado. _Prototipo_ y _experimento_: sirven para probar una idea.

## Qué falta

- Que SHEILY dirija Colmena desde el chat. Está hecho en una versión de prueba y en revisión.
- Retirar Colmena Chat y dejar una sola forma de pedir las cosas: hablar con SHEILY.
- Una versión pública para descargar. No hay fecha.

## Proyectos libres en los que se apoya

[OpenCode](https://github.com/anomalyco/opencode) para Sheily Studio, [Hermes Avatar](https://github.com/Nurulaev/hermes-avatar) para el avatar, [llama.cpp](https://github.com/ggml-org/llama.cpp) y [Ollama](https://github.com/ollama/ollama) para ejecutar los modelos, y [PostgreSQL](https://www.postgresql.org/) para la memoria.

## Seguridad

Si encuentras un fallo de seguridad, [avísanos en privado](https://github.com/Sheily-AI/.github/security/advisories/new). No lo publiques en una incidencia abierta.
