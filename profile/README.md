# SHEILY

**Sistema de inteligencia artificial personal, gobernado y verificable, diseñado para operar sobre infraestructura propia.**

SHEILY separa el modelo de lenguaje —tratable como un componente intercambiable— de la arquitectura que aporta valor real en producción: **memoria persistente multi-capa, control de permisos por capacidad, verificación de fuentes externas, aislamiento de ejecución y trazabilidad auditable**.

---

## Propósito y valor en producción

- **Soberanía de datos e inferencia local**: ejecuta modelos en hardware propio (`llama.cpp`, `Ollama` o especialistas locales) manteniendo código fuente, estado durable, memoria y credenciales en raíces estrictamente separadas.
- **Memoria estructurada y verificada**: almacenamiento inmutable por contenido con recuperación híbrida (léxica y densa), diferenciando hechos observados, conocimiento semántico, tareas prospectivas y evidencia de respaldo.
- **Adquisición y contraste de fuentes externas**: búsqueda, captura y verificación cruzada de información web con protección SSRF, aislamiento de renderizado y firma criptográfica (DSSE / Ed25519).
- **Ejecución gobernada (*fail-closed*)**: cada capacidad declara su contrato, nivel de riesgo y autoridad requerida; las acciones sensibles exigen confirmación explícita y dejan registro verificable.
- **Evolución controlada**: observación de transiciones del sistema, evaluación aislada (*shadow* / *canary*) y admisión de mejoras condicionada a evidencia y aprobación.

---

## Arquitectura del sistema

```mermaid
flowchart TB
    subgraph UI["Interfaces y Borde"]
        WEB["Consola Web Unificada<br/>(SHEILY-COGNITIVA)"]
        EDGE["Puente de Transporte / Edge"]
    end

    subgraph CORE["Núcleo y Autoridad (Rust)"]
        COG["SHEILY-COGNITIVA<br/>Planos HTTP (Public, Admin, Agent, Internal)<br/>Gobernanza, Permisos y Continuidad"]
    end

    subgraph CAP["Capacidades, Memoria e Inferencia"]
        COL["SHEILY-COLMENA<br/>Orquestación de especialistas locales"]
        MEM["SHEILY-LIFELONG-MEMORY<br/>Archivo episódico y recuperación híbrida"]
        LLM["llama.cpp<br/>Motor de inferencia local"]
        GLO["GLOBUS<br/>Captura y verificación de fuentes (SSRF-guarded)"]
    end

    subgraph LEARN["Observación y Admisión de Aprendizaje"]
        CON["SHEILY-INICIO-CONNECTOR<br/>Puente autenticado HMAC"]
        INI["INICIO<br/>Gateway de transiciones y admisión"]
        TID["TIDEX<br/>Evaluación y plasticidad"]
    end

    subgraph OPS["Gobernanza, Auditoría y Despliegue"]
        OP["SHEILY-OPERATIONS<br/>Contratos, laboratorio AWS y pc_sync"]
        AUD["PROJECT-AUDITOR<br/>Federación de auditores y políticas CI"]
        ARC["SHEILY-ARCHITECT<br/>Grafo de arquitectura y servidor MCP"]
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

| Dominio | Repositorio | Responsabilidad |
|---|---|---|
| **Núcleo** | `SHEILY-COGNITIVA` | Autoridad central en Rust: planos HTTP, consola, gobernanza, permisos y continuidad |
| **Especialistas** | `SHEILY-COLMENA` | Orquestación de modelos especialistas locales y despacho asíncrono |
| **Memoria** | `SHEILY-LIFELONG-MEMORY` | Almacén inmutable por contenido, indexación FTS5/densa y gestión de episodios |
| **Inferencia** | `llama.cpp` | Motor de inferencia local (`ggml-org/llama.cpp`) |
| **Fuentes** | `GLOBUS` | Adquisición web verificada, protección SSRF y firma DSSE/Ed25519 |
| **Aprendizaje** | `INICIO` | Observación de transiciones del sistema y gateway de admisión |
| **Aprendizaje** | `SHEILY-INICIO-CONNECTOR` | Puente de credenciales HMAC y lanzadores entre Cognitiva e INICIO |
| **Aprendizaje** | `TIDEX` | Evaluación de mejoras, materialización aislada y enciclopedia de conocimiento |
| **Operaciones** | `SHEILY-OPERATIONS` | Contratos canónicos (`contract.json`), laboratorio AWS y sincronización `pc_sync` |
| **Auditoría** | `PROJECT-AUDITOR` | Auditoría estática y de runtime, federación de auditores y políticas de organización |
| **Arquitectura** | `SHEILY-ARCHITECT` | Indexación de código fuente, grafo de dependencias y servidor MCP |
| **Organización** | `.github` / `.github-private` | Perfiles, plantillas y flujos CI de la organización |

---

## Gobernanza y seguridad

- **Fuente de verdad**: rama `main` en GitHub; los entornos de ejecución sincronizan por *fast-forward* gobernado sin modificaciones locales.
- **Seguridad *fail-closed***: autenticación explícita por plano, aislamiento de procesos (`bwrap`), protección SSRF y gestión de credenciales fuera del código fuente.
- **Reporte de vulnerabilidades**: utiliza [GitHub Security Advisories](https://github.com/Sheily-AI/.github/security/advisories/new) para cualquier aviso privado de seguridad.
