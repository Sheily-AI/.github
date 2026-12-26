<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Sheily-AI/.github/main/profile/assets/sheily-dark.svg">
  <img alt="SHEILY" src="https://raw.githubusercontent.com/Sheily-AI/.github/main/profile/assets/sheily-light.svg" width="320">
</picture>

**Una inteligencia artificial personal que vive en tu propio ordenador.**

</div>

SHEILY conversa, recuerda y consulta fuentes. Antes de actuar comprueba qué tiene permitido, y guarda un registro de lo que ha hecho. Usa modelos de lenguaje que funcionan en el propio equipo; solo sale a internet cuando necesita una fuente externa o se le configura un servicio de fuera.

Es un proyecto en desarrollo. No tiene página web ni versión para descargar.

## Dos aplicaciones, una sola SHEILY

- **Sheily Chat** es para los usuarios. Es una aplicación de escritorio para Linux donde cada persona tiene su perfil y habla con SHEILY.
- **Sheily Studio** es para el administrador. Reúne la consola, el diagnóstico, la elección de modelos y las herramientas de desarrollo.

Las dos hablan con el mismo núcleo, **Cognitiva**, que es donde SHEILY entiende, decide y recuerda.

## Cómo encajan las piezas

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Sheily-AI/.github/main/profile/assets/arquitectura-dark.svg">
  <img alt="Los usuarios entran por Sheily Chat y el administrador por Sheily Studio. Ambas aplicaciones hablan con SHEILY Cognitiva, que trabaja con GLOBUS, INICIO, TIDEX, Lifelong Memory y Avatar. La conexión con Colmena está en revisión." src="https://raw.githubusercontent.com/Sheily-AI/.github/main/profile/assets/arquitectura-light.svg" width="480">
</picture>

</div>

Cada componente es un proyecto separado y no todos intervienen en cada conversación. El objetivo con Colmena es que el usuario le pida algo a SHEILY y sea ella quien dirija a los especialistas. Esa conexión está en revisión y todavía no forma parte de la versión instalada.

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
  La aplicación para el móvil. Necesita conectarse a un servidor propio de SHEILY.

### Conocimiento y aprendizaje

- **GLOBUS** · _en desarrollo, con versión instalable_<br>
  Busca fuentes en internet, las guarda y contrasta lo que dicen.
- **INICIO** · _en desarrollo, con versión instalable_<br>
  Observa cómo funciona el sistema y decide qué puede aprenderse, siempre con pruebas.
- **TIDEX** · _en desarrollo, con versión instalable_<br>
  Evalúa lo aprendido y controla qué mejoras se aceptan.
- **SHEILY-LIFELONG-MEMORY** · _en desarrollo_<br>
  Conserva las conversaciones como evidencia y prepara candidatos de entrenamiento. La memoria principal está en Cognitiva.
- **SHEILY-INICIO-CONNECTOR** · _en desarrollo_<br>
  El puente que une a SHEILY con INICIO y comprueba lo que pasa entre ambos.

### Especialistas

- **SHEILY-COLMENA** · _en desarrollo; su conexión con SHEILY, en revisión_<br>
  Un equipo de modelos locales que propone planes y revisiones de modelos 3D y de código. Propone, pero no ejecuta los cambios.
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
  Esta portada. Tiene una pareja privada, **.github-private**, con la guía interna.

## Qué significa cada estado

- **En uso:** está instalado y se trabaja con ello a diario.
- **Con versión instalable:** existe una versión preparada, aunque el proyecto sigue cambiando.
- **En desarrollo:** el código existe, pero no se presenta como terminado.
- **Prototipo o experimento:** sirve para probar una idea.

## Seguridad

Si encuentras un fallo de seguridad, [avísanos en privado](https://github.com/Sheily-AI/.github/security/advisories/new). No lo publiques en una incidencia abierta.
