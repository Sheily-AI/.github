# Sheily-AI

**Inteligencia artificial local · cognición · memoria · evidencia · evolución gobernada**

Organización dedicada a desarrollar componentes de IA auditables. Cada sistema tiene responsabilidades, repositorio y ciclo de validación propios. La descripción de una capacidad no implica que esté activada ni certificada en producción.

[Explorar repositorios](https://github.com/orgs/Sheily-AI/repositories) · [Guía de la organización](https://github.com/Sheily-AI/.github/blob/main/README.md) · [Documentación de SHEILY](https://github.com/Sheily-AI/SHEILY-COGNITIVA/tree/main/docs)

## Proyectos y componentes

| Repositorio | Responsabilidad |
| --- | --- |
| [SHEILY-COGNITIVA](https://github.com/Sheily-AI/SHEILY-COGNITIVA) | Sistema cognitivo modular: turnos, capacidades, memoria y gobernanza. |
| [INICIO](https://github.com/Sheily-AI/INICIO) | Runtime de observación, adaptación y cambios admitidos con evidencia. |
| [GLOBUS](https://github.com/Sheily-AI/GLOBUS) | Obtención, recuperación y conciliación de evidencia externa. |
| [TIDEX](https://github.com/Sheily-AI/TIDEX) | Evaluación y promoción gobernada de aprendizaje y evolución. |
| [SHEILY-LIFELONG-MEMORY](https://github.com/Sheily-AI/SHEILY-LIFELONG-MEMORY) | Consolidación privada de memorias y candidatos de entrenamiento. |
| [SHEILY-INICIO-CONNECTOR](https://github.com/Sheily-AI/SHEILY-INICIO-CONNECTOR) | Verificación de la frontera entre SHEILY e INICIO. |
| [SHEILY-DEPLOYMENT-ORCHESTRATOR](https://github.com/Sheily-AI/SHEILY-DEPLOYMENT-ORCHESTRATOR) | Identificación de releases y comprobaciones de despliegue. |
| [SHEILY-ANDROID](https://github.com/Sheily-AI/SHEILY-ANDROID) | Cliente Android independiente. |
| [SHEILY-STUDIO](https://github.com/Sheily-AI/SHEILY-STUDIO) | Consola de escritorio y centro de control, basada en OpenCode. |
| [SHEILY-AVATAR](https://github.com/Sheily-AI/SHEILY-AVATAR) | Cuerpo 3D de SHEILY: visor, voz, gestos y movimiento. |
| [SHEILY-COLMENA](https://github.com/Sheily-AI/SHEILY-COLMENA) | Especialistas locales para planificar, producir y revisar avatares 3D. |
| [SHEILY-COLMENA-CHAT](https://github.com/Sheily-AI/SHEILY-COLMENA-CHAT) | Complemento de chat para Colmena. |
| [SHEILY-ARCHITECT](https://github.com/Sheily-AI/SHEILY-ARCHITECT) | Prototipo de análisis de código, conexiones y arquitectura. |
| [NEURAL-PROMPT-ENGINE](https://github.com/Sheily-AI/NEURAL-PROMPT-ENGINE) | Motor en Rust que construye y evalúa prompts con una política entrenable. |
| [SHEILY](https://github.com/Sheily-AI/SHEILY) | Coordinación del ecosistema y configuración no secreta. |
| [PROJECT-AUDITOR](https://github.com/Sheily-AI/PROJECT-AUDITOR) | Auditoría de contratos, repositorios, ejecución y evidencias. |

Algunos repositorios son privados: sus enlaces solo abren con una cuenta que tenga acceso.

## Arquitectura: límites y autoridad

- **SHEILY-COGNITIVA** gobierna la interacción, la admisión de capacidades y sus efectos en su propio producto.
- **INICIO**, **GLOBUS**, **TIDEX** y los servicios auxiliares conservan fronteras y contratos de autoridad independientes.
- **KV-SHEI / M-SLIM** es un sistema de inferencia y memoria K/V **distinto de SHEILY**. Sus antiguos enlaces no figuran entre los repositorios accesibles en el inventario actual, por lo que esta portada no los presenta como repositorios disponibles.

Las integraciones se acreditan con código, configuración y pruebas para una versión concreta; un esquema conceptual no demuestra que el circuito esté operativo.

## Comprobar funcionamiento

Para conocer el estado real de un componente, consulta su código en `main`, las solicitudes de integración, las pruebas de GitHub Actions y la evidencia de ejecución del servicio instalado. Un commit, un test aprobado o una captura histórica no certifican por sí solos una entrega en producción.

Esta portada es **Markdown editorial**: no incluye contadores obsoletos, estados ficticios, ejecuciones pasadas presentadas como actuales ni regeneración periódica.
