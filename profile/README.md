# SHEILY

**Tu inteligencia artificial personal: vive en tu equipo, recuerda tu contexto, verifica lo que dice y actúa solo con tu permiso.**

SHEILY no es un chat genérico en la nube ni un simple envoltorio sobre un modelo de lenguaje. El modelo de lenguaje es solo una pieza intercambiable; **lo que hace única a SHEILY está alrededor**: su memoria a largo plazo, su sistema de permisos y contratos, su capacidad para investigar fuentes reales en internet y su arquitectura preparada para evolucionar bajo control humano.

---

## ¿Qué es SHEILY y para qué vale?

La mayoría de asistentes actuales olvidan quién eres en cuanto cierras la pestaña, mezclan datos personales en servidores de terceros o ejecutan acciones sin control real. **SHEILY nace para resolver exactamente eso**:

- **Asistente personal privado y continuo**: funciona con modelos locales en tu propio hardware (`llama.cpp`, `Ollama` o especialistas locales), manteniendo tus datos, memoria y credenciales separados del código fuente.
- **Memoria real que no inventa**: distingue entre lo que ocurrió en una conversación, lo que es un conocimiento general, lo que quedó pendiente para más adelante y las evidencias que respaldan cada afirmación.
- **Investigación y contraste de fuentes**: cuando necesita información externa, busca, captura y contrasta múltiples fuentes web con protección SSRF y firmas de verificación antes de darte una respuesta.
- **Acción gobernada y auditable**: cada capacidad declara qué hace, qué riesgo tiene y qué permiso necesita. Lo delicado se confirma contigo; lo que no está verificado no se da por hecho.

---

## ¿Qué podrá hacer SHEILY?

- **Conversar y asistir en tu día a día** desde una interfaz web unificada (conversación y administración con permisos diferenciados).
- **Recordar a largo plazo** tus proyectos, preferencias, decisiones pasadas y tareas pendientes, recuperando el contexto exacto cuando vuelve a hacer falta.
- **Coordinar especialistas locales (`Colmena`)**: repartir trabajo entre modelos especializados (planificación, código, revisión visual, 3D con Blender, sistemas) que proponen soluciones sin ejecutar cambios a ciegas.
- **Investigar y auditar proyectos técnicos**: leer repositorios completos, trazar dependencias, detectar fallos reales y proponer mejoras verificadas en un entorno aislado.
- **Aprender de forma controlada**: observar transiciones, evaluar mejoras en pruebas aisladas (*shadow* / *canary*) y admitirlas solo cuando superan los controles de evidencia y aprobación.

---

## Cómo encajan las piezas (Arquitectura)

```mermaid
flowchart TB
    subgraph UI["Interfaces y Borde"]
        WEB["Interfaz Web / Consola<br/>(SHEILY-COGNITIVA)"]
        EDGE["Puente Pages / Transporte"]
    end

    subgraph CORE["Núcleo y Autoridad (Rust)"]
        COG["SHEILY-COGNITIVA<br/>Planos HTTP (Public, Admin, Agent, Internal)<br/>Gobernanza, Permisos y Continuidad"]
    end

    subgraph CAP["Capacidades, Memoria e Inferencia"]
        COL["SHEILY-COLMENA<br/>Especialistas locales y Gen3D"]
        MEM["SHEILY-LIFELONG-MEMORY<br/>Archivo episódico y recuperación"]
        LLM["llama.cpp<br/>Inferencia local (Vulkan / CPU)"]
        GLO["GLOBUS<br/>Captura y verificación web (SSRF-guarded)"]
    end

    subgraph LEARN["Observación y Admisión de Aprendizaje"]
        CON["SHEILY-INICIO-CONNECTOR<br/>Puente HMAC"]
        INI["INICIO<br/>Observación y gateway de transiciones"]
        TID["TIDEX<br/>Evaluación y plasticidad"]
    end

    subgraph OPS["Gobernanza, Auditoría y Despliegue"]
        OP["SHEILY-OPERATIONS<br/>Contratos, laboratorio AWS y pc_sync"]
        AUD["PROJECT-AUDITOR<br/>Federación de auditores y CI"]
        ARC["SHEILY-ARCHITECT<br/>Grafo de arquitectura y MCP"]
    end

    WEB --> COG
    EDGE --> WEB
    COG --> COL
    COG --> MEM
    COG --> LLM
    COG --> GLO
    COG --> CON --> INI --> TID
    OP -.-> COG
    AUD -.-> OP
    ARC -.-> OP
```

---

## Repositorios activos (13)

| Grupo | Repositorio | Qué aporta a SHEILY |
|---|---|---|
| **Núcleo** | `SHEILY-COGNITIVA` | El cerebro en Rust: conversación, consola web, planos HTTP, gobernanza, permisos y continuidad |
| **Especialistas** | `SHEILY-COLMENA` | Orquestación de modelos especialistas locales, broker Bedrock y pipeline Gen3D |
| **Memoria** | `SHEILY-LIFELONG-MEMORY` | Archivo inmutable de conversaciones, búsqueda híbrida (FTS5/densa) y lazos de seguimiento |
| **Inferencia** | `llama.cpp` | Motor de inferencia local (`ggml-org/llama.cpp`) para ejecutar modelos en tu propio equipo |
| **Fuentes** | `GLOBUS` | Búsqueda, captura y contraste de fuentes externas con protección SSRF y firma DSSE/Ed25519 |
| **Aprendizaje** | `INICIO` | Observación de transiciones del sistema y gateway de admisión |
| **Aprendizaje** | `SHEILY-INICIO-CONNECTOR` | Puente de credenciales HMAC y lanzadores entre Cognitiva e INICIO |
| **Aprendizaje** | `TIDEX` | Evaluación de mejoras, materialización aislada y enciclopedia de conocimiento |
| **Operaciones** | `SHEILY-OPERATIONS` | Contratos canónicos (`contract.json`), laboratorio AWS y sincronización gobernada (`pc_sync`) |
| **Auditoría** | `PROJECT-AUDITOR` | Auditoría estática y de runtime, federación de auditores y políticas de organización |
| **Arquitectura** | `SHEILY-ARCHITECT` | Indexación de código fuente, grafo de dependencias y servidor MCP |
| **Organización** | `.github` / `.github-private` | Portadas pública/privada, plantillas y workflows CI de la organización |

---

## Estado y principios

- **Proyecto en desarrollo activo**: no existe todavía una versión pública empaquetada para descarga general; la fuente de verdad vive en la rama `main` de GitHub.
- **Seguridad *fail-closed***: todo efecto requiere autoridad explícita, ejecución aislada (`bwrap`), protección SSRF y separación estricta entre código, datos, modelos y credenciales.
- **Seguridad**: si detectas un fallo de seguridad, repórtalo en privado mediante [GitHub Security Advisories](https://github.com/Sheily-AI/.github/security/advisories/new).
