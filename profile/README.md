# SHEILY

**Inteligencia artificial personal, gobernada y ejecutable en tu propio hardware.**

SHEILY combina un núcleo de decisión y seguridad en **Rust** con módulos especializados en **aprendizaje continuo, memoria a largo plazo, verificación de fuentes externas e inferencia local**. Cada acción pasa por contratos explícitos, control de permisos, aislamiento de ejecución y trazabilidad verificable.

---

## Arquitectura del ecosistema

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

| Grupo | Repositorio | Rol |
|---|---|---|
| **Núcleo** | `SHEILY-COGNITIVA` | Autoridad principal en Rust: planos HTTP, consola, gobernanza, permisos y continuidad |
| **Especialistas** | `SHEILY-COLMENA` | Orquestación de modelos especialistas locales, broker Bedrock y pipeline Gen3D |
| **Memoria** | `SHEILY-LIFELONG-MEMORY` | Almacén inmutable por contenido, FTS5/denso y gestión de episodios/lazos |
| **Inferencia** | `llama.cpp` | Motor de inferencia local (`ggml-org/llama.cpp`) |
| **Fuentes** | `GLOBUS` | Adquisición web verificada, protección SSRF y firma DSSE/Ed25519 |
| **Aprendizaje** | `INICIO` | Observación de transiciones, gateway de admisión y estado shadow |
| **Aprendizaje** | `SHEILY-INICIO-CONNECTOR` | Puente de credenciales HMAC y lanzadores entre Cognitiva e INICIO |
| **Aprendizaje** | `TIDEX` | Evaluación de mejoras, materialización aislada y enciclopedia de conocimiento |
| **Operaciones** | `SHEILY-OPERATIONS` | Contratos canónicos (`contract.json`), laboratorio AWS y sincronización `pc_sync` |
| **Auditoría** | `PROJECT-AUDITOR` | Auditoría estática/runtime, federación de auditores y políticas de organización |
| **Arquitectura** | `SHEILY-ARCHITECT` | Indexación de código fuente, grafo de dependencias y servidor MCP |
| **Organización** | `.github` / `.github-private` | Perfiles, plantillas y workflows CI de la organización |

---

## Principios de ingeniería

- **Fuente de verdad única**: rama `main` en GitHub; el entorno local (`pc_runtime`) sincroniza por *fast-forward* gobernado sin experimentos locales.
- **Seguridad por defecto (*fail-closed*)**: autenticación explícita por plano, aislamiento de ejecución (`bwrap`), protección SSRF y cero secretos en código.
- **Separación estricta**: código fuente, estado durable, modelos y credenciales viven en raíces independientes.
