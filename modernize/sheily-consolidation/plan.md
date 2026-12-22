# Implementation Plan: Consolidación integral de SHEILY

**Date**: 2026-11-29 | **Spec**: Solicitud de consolidación derivada de la auditoría completa, [contract.json](../../../contract.json) y los estados observados documentados

## Summary

Crear una hoja de ruta ejecutable y fail-closed para consolidar los 29 proyectos bajo `repos/`, completar el corte de almacenamiento, verificar recuperación, reconciliar runtime y certificados, eliminar drift documental y reducir duplicaciones sin destruir datos ni mezclar autoridades independientes.

## Source and Evidence

- Constitución formal: no existe en el workspace al comenzar este plan.
- Especificación formal previa: no existe.
- Principios de trabajo adoptados desde [contract.json](../../../contract.json): separación de autoridades, fail-closed, rutas derivadas de `SHEILY_ROOT`, releases inmutables, evidencia append-only, estado durable aislado y backup verificable.
- Evidencia inicial: [README.md](../../../README.md), [repos/cognitiva/docs/STATUS.md](../../../repos/cognitiva/docs/STATUS.md), [repos/deployment-orchestrator/README.md](../../../repos/deployment-orchestrator/README.md), [repos/project-auditor/README.md](../../../repos/project-auditor/README.md).

## Technical Context

- **Workspace**: `/mnt/DATOS_1TB/sheily`
- **Lenguajes**: Rust, Python, Kotlin, C/C++, Node/TypeScript, Go y Java presentes en proyectos independientes.
- **Principales stores**: PostgreSQL, SQLite, Redis, Qdrant, MinIO, RabbitMQ, JSONL/checkpoints y modelos locales.
- **Autoridades existentes**: [contract.json](../../../contract.json), PROJECT-AUDITOR, Deployment Orchestrator, scripts de release de Cognitiva y scripts de status por repositorio.
- **Restricciones**: no borrar, mover ni modificar datos operativos hasta comprobar procedencia y consumidores; no leer ni reproducir secretos; no ejecutar scripts históricos que aún referencian worktrees retirados.
- **Testing**: validaciones read-only primero, después restore/disposable database, health checks y pruebas aisladas por proyecto.

## Constitution Check

- **Imperativo de autoridad**: PASS. Cada proyecto conserva su identidad, release, estado y certificado.
- **Evidencia before certification**: PASS. Las comprobaciones no convertirán documentación o tests estáticos en aprobación de producción.
- **Fail-closed**: PASS. Cualquier autoridad ambigua, raíz fuera de `SHEILY_ROOT`, secret divergente o binario sin correspondencia bloquea promoción.
- **No data loss**: PASS. No se incluyen deletes ni purgas hasta obtener inventory, backup restore verificable y aprobación humana explícita.
- **Reutilización antes de creación**: PASS. El plan comienza comprobando scripts existentes y evita duplicarlos.

## Applied Guidelines

- Separación de migración y certificación, siguiendo [repos/deployment-orchestrator/README.md](../../../repos/deployment-orchestrator/README.md).
- Auditoría federada, siguiendo [repos/project-auditor/README.md](../../../repos/project-auditor/README.md).
- No usar un auditor como autoridad de despliegue; el despliegue queda bajo scripts de release/cutover y recibos ejecutados.
- Para cada servicio: diferenciar estado fuente, build, release, proceso residente, health real y recuperación.

## Implementation Steps

### Phase 1: Discovery and preservation

#### Step 1.1: Freeze and inventory [Cross-cutting]
- **Requirements**: REQ-001, REQ-002
- **Design inputs**: [contract.json](../../../contract.json), [README.md](../../../README.md)
- **Description**: Inventory every remaining legacy root, canonical consumer, symlink, worktree, active unit, dump, model, cache and evidence file. Record SHA, type, owner, consumer and mutation class. Do not move or delete anything in this phase.
- **Existing mechanisms to verify before adding code**:
  - `repos/cognitiva/scripts/verify-source-canonicality.py`
  - `repos/cognitiva/cognition/tools/startup/verify-public-api-runtime.sh`
  - `repos/deployment-orchestrator/ops/scripts/check-cargo-boundaries.py`
  - `repos/deployment-orchestrator/ops/scripts/check-auditor-federation.py`
  - `repos/project-auditor` unified/health/host audit commands

#### Step 1.2: Establish the workspace health matrix [Cross-cutting]
- **Requirements**: REQ-010
- **Description**: Produce a machine-readable baseline for 29 sources, including branch, SHA, dirty state, manifest, README, tests/workflows, runtime state and certificate state. Mark UNKNOWN rather than FALSE if a check was not runnable.
- **Existing mechanisms to verify before adding code**:
  - `repos/project-auditor/src/project_auditor/catalogs/sheily-ecosystem.json`
  - PROJECT-AUDITOR `health`, `runtime`, `map`, `verify` and `unified`
  - deployment-orchestrator federation runner

### Phase 2: Foundational safety gates

#### Step 2.1: Backup and restore certification [Cross-cutting]
- **Requirements**: REQ-004
- **Description**: Audit existing backup and restore mechanisms, perform a restore into a disposable PostgreSQL database, verify migrations and audit chain, retain an append-only receipt, and only then resume or extend backup synchronization.
- **Existing mechanisms to verify before adding code**:
  - `repos/cognitiva/data-plane/scripts/backup.sh`
  - `repos/cognitiva/data-plane/scripts/restore-smoke.sh`
  - `repos/cognitiva/ops/scripts/backup.sh`
  - `repos/cognitiva/docs/LINUX_RETIREMENT_BACKUP_GATE.md`
- **Constraint**: restore proof must include latest expected migration and `audit.verify_chain()` PASS.

#### Step 2.2: Canonical storage drift gate [Cross-cutting]
- **Requirements**: REQ-003, REQ-005
- **Description**: Find external worktree links, legacy aliases, stale `.venv` targets, paths outside `SHEILY_ROOT`, mutable caches under source roots and active legacy units. Classify as already migrated, remaining consumer, stale alias or safe archive candidate.
- **Existing mechanisms to verify before adding code**:
  - `repos/cognitiva/scripts/verify-source-canonicality.py`
  - `repos/cognitiva/ops/scripts/migrate-native-data-plane-to-ssd.sh`
  - `repos/cognitiva/ops/scripts/purge-host-tmp-lab-residue.sh`
  - deployment-orchestrator Cargo boundary audit
- **Constraint**: no purge until `clear_run_state_only_for_stopped_service` and backup conditions are both satisfied.

#### Step 2.3: Toolchain and credential authority gate [Cross-cutting]
- **Requirements**: REQ-005, REQ-013
- **Description**: Verify Python, Rust, Cargo, systemd, credential and release pointers derive from canonical roots and exact pinned toolchains. Reconcile external virtual environments only after proving the canonical service has no dependency on them.
- **Existing mechanisms**:
  - [.python-version](../../../.python-version)
  - [rust-toolchain.toml](../../../rust-toolchain.toml)
  - [env](../../../env)
  - Cognitiva cutover credential parity checks

### Phase 3: P1 — Runtime and release reconciliation

#### Step 3.1: Reconcile Cognitiva [G-Cognitiva]
- **Requirements**: REQ-006, REQ-013
- **Description**: Review all 10 dirty/untracked paths; classify source, generated artifact, secret projection or stale test/harness. Establish a clean candidate commit/SHA and execute its existing release verification, cutover preflight, rollback and health gates before considering certification.
- **Existing mechanisms**:
  - `repos/cognitiva/deploy/local-production/scripts/stage-release.sh`
  - `repos/cognitiva/deploy/local-production/scripts/verify-release.sh`
  - `repos/cognitiva/deploy/local-production/scripts/cutover.sh`
  - `repos/cognitiva/deploy/local-production/scripts/rollback.sh`
  - `repos/cognitiva/data-plane/scripts/verify-enterprise-exit-criteria.sh`
  - `repos/cognitiva/scripts/verify-local.sh`
- **Acceptance**: clean worktree or explicitly archived changes, `release_certified=true` only after executed health and native-admission evidence, exact SHA correspondence and rollback receipt.

#### Step 3.2: Certify INICIO runtime delegate [G-INICIO]
- **Requirements**: REQ-007
- **Description**: Use existing INICIO start/health and Cognitiva bridge mechanisms to verify HTTP, dynamics, admission, recovery and the canonical Python interpreter. Documentation-only HTTP success is insufficient.
- **Existing mechanisms**:
  - `repos/inicio/docs/STATUS.md`
  - `repos/inicio/docs/status/evidence.json`
  - `repos/inicio-connector/verify_lab.sh`
  - bridge tests in `repos/cognitiva/tests` and `repos/inicio-connector/tests`
- **Acceptance**: `/healthz` and `/readyz` plus bridge turn evidence under canonical paths and reproducible restart.

#### Step 3.3: Certify GLOBUS native runtime [G-GLOBUS]
- **Requirements**: REQ-008
- **Description**: Verify PostgreSQL authority, Redis, workers, API, capture/recovery and Playwright plane against a disposable/replayable fixture. Stop before destructive migration if live PostgreSQL usage or schema ownership is unknown.
- **Existing mechanisms**:
  - `repos/globus/README.md`
  - `repos/globus/native/globus-authority-rs`
  - `repos/globus/configs/rust_python_boundary_inventory.json`
  - GLOBUS test suite under `repos/globus/tests` and `live-plane/apps/test-suite`
- **Acceptance**: dedicated PostgreSQL authority, worker recovery, evidence export/import and cross-plane replay prove PASS; no claim beyond measured behavior.

### Phase 4: P2 — Cross-project integration

#### Step 4.1: Certify TIDEX and Lifelong Memory integration [G-Integration]
- **Requirements**: REQ-009
- **Description**: Verify TIDEX index, Lifelong Memory read-only bridge and Cognitiva post-turn behavior through existing replay fixtures. LoRA activation remains deferred unless an independent activation receipt exists.

#### Step 4.2: Certify Android release and host integration [G-Android]
- **Requirements**: REQ-009
- **Description**: Extend store-readiness validation to real-device Wi-Fi, certificate lifecycle, API compatibility and recovery. A successful APK build does not establish production integration.
- **Existing mechanism**: `repos/android/scripts/verify-store-readiness.sh`

#### Step 4.3: Create aggregate deployment matrix [Cross-cutting]
- **Requirements**: REQ-010, REQ-014
- **Description**: Aggregate independent receipts; require per-project PASS and explicit E2E PASS. Never convert a source or auditor PASS into a deployment PASS.
- **Existing mechanism**: deployment-orchestrator federation and receipt scripts.

### Phase 5: P3 — Documentation and duplication

#### Step 5.1: Replace stale documentation with generated status [Cross-cutting]
- **Requirements**: REQ-011
- **Description**: Add one standard status pipeline to generate SHA, branch, dirty state and certificate fields. Preserve historical sections with original dates rather than rewriting them into current claims.
- **Existing mechanism**: PROJECT-AUDITOR and scripts that already maintain `ESTADO_VERIFICADO_ACTUAL.md`/`CODE_REALITY` sections.

#### Step 5.2: Consolidate auditor and plugin authorities [G-Maintenance]
- **Requirements**: REQ-012
- **Description**: Keep PROJECT-AUDITOR as the source authority for repo, runtime, org and auto-doc plugin implementations. Mark origin repositories as provenance-only. Consolidate suite manifests only where responsibilities overlap; do not move sources until consumers are inventory-verified.

#### Step 5.3: Archive inactive research and benchmark projects only after decision [G-Research]
- **Requirements**: REQ-012
- **Description**: Classify continual episodic memory, source-truth benchmarks, neural prompt engine and historical archives as active, maintenance-only or research/archive. Preserve provenance and evidence; do not infer retirement solely from low LOC or lack of workflows.

### Phase 6: Final cutover and automation

#### Step 6.1: Complete storage cutover [Cross-cutting]
- **Requirements**: REQ-003
- **Description**: Complete remaining `IA/runtime`, `IA/ops`, `IA/tmp` and `IA/backups` migration based on inventory, stop affected services, move only verified mutable/state/config artifacts, update fail-closed configuration and regenerate receipts.
- **Do not run**: broad rm, truncate, delete, alias removal or legacy tree cleanup until each consumer and backup restore are verified.

#### Step 6.2: Add drift automation [Cross-cutting]
- **Requirements**: REQ-011, REQ-014
- **Description**: Schedule or expose on-demand checks for canonical paths, stale worktrees, dirty sources, release pointer/SHA correspondence, legacy units, backup freshness and expired certificates.

#### Step 6.3: Final exit certificate [Cross-cutting]
- **Requirements**: REQ-001 through REQ-014
- **Description**: Produce one aggregate receipt under `evidence/` that references per-project receipts, backup restore, health, drift and rollback evidence. Never elevate to production merely because all individual checks pass if the aggregate E2E journey is absent.

## Project Structure

```text
.github/modernize/sheily-consolidation/
├── plan.md
├── checkpoints/
│   ├── spec-to-plan.yaml
│   └── plan-to-tasks.yaml
└── evidence/
    └── discovery-and-decision-log.md
```

The evidence directory is proposed; no action should be taken until the discovery gate confirms that a state or evidence authority does not already exist.

## Testing Strategy

- **appType**: mixed; Rust/Python APIs, native Android client, worker/queue systems and static documentation.
- **Critical journeys**:
  1. Cognitiva clean release stages, activates, becomes ready and rolls back cleanly.
  2. Cognitiva delegates a turn to INICIO and restores after restart.
  3. GLOBUS captures evidence, persists it, exports it and recovers a worker failure.
  4. Lifelong Memory remains read-only unless independently authorized for activation.
  5. Android resolves the canonical host and survives certificate rotation.
  6. PostgreSQL backup restores into a disposable database and migration/audit chain passes.
- **Primary validation**: existing native/Python/shell suites plus Project-Auditor and Deployment-Orchestrator checks.
- **Fallback**: if Docker or a hosted runner is unavailable, run disposable PostgreSQL/SQLite and service-local probes only; report the missing dimension explicitly.
- **Acceptance**: PASS requires exact evidence, SHA, observed process, health result and recovery behavior. NOT_RUN is never treated as PASS.
- **Test data**: isolated UUID data, disposable databases and explicit cleanup authorized only after backup verification.
- **Known gaps**: browser, real mobile, load and production multi-identity tests must remain explicit gaps until performed.

## Tasks

### Phase 1: Discovery and preservation

- [x] T001 [P] [Cross-cutting] [Plan:1.1] Run read-only inventory for remaining `IA/runtime`, `IA/ops`, `IA/tmp` and `IA/backups` consumers under `/mnt/DATOS_1TB/sheily` and `/mnt/DATOS_1TB/IA`; write the result only to proposed evidence after confirming no canonical inventory exists.
- [x] T002 [P] [Cross-cutting] [Plan:1.1] Execute `repos/cognitiva/scripts/verify-source-canonicality.py` and deployment-orchestrator Cargo/auditor boundary scripts as read-only gates; record each script’s already-implemented versus missing result.
- [x] T003 [P] [Cross-cutting] [Plan:1.2] Run PROJECT-AUDITOR `health`, `map`, `verify`, `runtime`, `org` and `unified` read-only modes where supported; do not execute mutating plans.
- [x] T004 [Cross-cutting] [Plan:1.2] Build `.github/modernize/sheily-consolidation/evidence/workspace-health-matrix.json` only if no equivalent health matrix exists; otherwise link and reconcile the existing artifact.

### Phase 2: Foundational safety gates

- [x] T005 [P] [Cross-cutting] [Plan:2.1] Inspected and ran the existing Cognitiva PostgreSQL `backup.sh` and `restore-smoke.sh` against a disposable restore database; no production database deletion or broad DROP.
- [x] T006 [Cross-cutting] [Plan:2.1] Recorded restore migration and `audit.verify_chain()` under append-only evidence: latest migration `V058`, chain `t`, restore smoke PASS.
- [x] T007 [P] [Cross-cutting] [Plan:2.2] Audit symlinks and virtual environments under GLOBUS and INICIO for canonical `.venv` dependencies; classified external IA symlinks, no rewrite performed.
- [x] T008 [P] [Cross-cutting] [Plan:2.2] Compare active units and legacy units against canonical `sheily-*` identities using existing cutover preflight/correspondence scripts. Canonical and legacy unit families both exist; no state changed.
- [x] T009 [Cross-cutting] [Plan:2.3] Verify `.python-version`, `rust-toolchain.toml`, `env`, toolchain installations and Cargo cache against `contract.json`; Python 3.12.3 and Rust 1.96.0 executables found.

### Phase 3: P1 — Runtime and release reconciliation

- [x] T010 [G-Cognitiva] [Plan:3.1] Reviewed 8 modified and 2 untracked Cognitiva paths; no source, configuration or generated file was reverted or moved.
- [x] T011 [G-Cognitiva] [Plan:3.1] Ran isolated Cognitiva cutover and manager-correspondence tests; both passed. `verify-local.sh` was NOT_RUN because it attempted an unavailable runtime directory under `var/run/cognitiva/ephemeral`.
- [x] T012 [G-Cognitiva] [Plan:3.1] Integrated and committed the 10 Cognitiva changes at SHA `24d0f98b1e8e72d62febc5906c1d1406a3c6c2e3`; staged activation and live cutover remain separate and await separate runtime authorization.
- [x] T013 [G-INICIO] [Plan:3.2] Fixed `inicio_dev_env.sh` default to `/repos/inicio`, committed at `8aae436f36d82e5655ae0af4c99e2349fdc8ac5f`. Canonical Rust/Python bridge verification passed; connector tests 7/7 passed.
- [x] T014 [G-GLOBUS] [Plan:3.3] Manifest inventory completed (Python, native Rust and test suite present); all five GLOBUS units were found inactive and no owned ports were observed.
- [ ] T015 [G-GLOBUS] [Plan:3.3] PARTIAL: Python canonical-claim tests 4/4 PASS, Rust native suites PASS, container artifact gate PASS; API/worker/PostgreSQL replay E2E remains NOT_RUN because services are inactive and live ownership was not authorized.

### Phase 4: P2 — Cross-project integration

- [ ] T016 [P] [G-Integration] [Plan:4.1] PARTIAL: Lifelong Memory targeted tests 35/35 PASS. TIDEX full suite PASS (854 passed, 0 failed, 3 ignored); complete P0 release gate PASS after replacing unmaintained `chrono` with `time`. P3 reuse remains pending: its frozen input-set binding must be refreshed and independently verified; this is not production certification.
- [x] T017 [G-Android] [Plan:4.2] Provisioned `var/state/android/mobile-access-wireguard` and canonical Android SDK; `./gradlew test` BUILD SUCCESSFUL.
- [ ] T018 [G-Integration] [Plan:4.3] Aggregate receipt remains PARTIAL until independent live E2E is explicitly authorized and observed.

### Phase 5: P3 — Documentation and duplication

- [x] T019 [P] [Cross-cutting] [Plan:5.1] Inventoried state: Cognitiva and INICIO fixes evidenced; GLOBUS, Android and TIDEX remain status observations rather than production certificates.
- [x] T020 [P] [G-Maintenance] [Plan:5.2] Corrected and committed the auditor federation slug contract; federation recheck PASS for 7 auditors.
- [ ] T021 [P] [G-Research] [Plan:5.3] NOT_CHANGED: research and benchmark projects remain in place; no retirement or archive decision was executed.

### Phase 6: Final cutover and automation

- [ ] T022 [Cross-cutting] [Plan:6.1] NOT_STARTED: legacy storage cutover remains blocked by restore/consumer/venv findings and no destructive authorization.
- [ ] T023 [P] [Cross-cutting] [Plan:6.2] PARTIAL: canonicality, federation, Git health and backup restore evidence generated; automated scheduling and certificate expiry checks remain pending.
- [x] T024 [Cross-cutting] [Plan:6.3] Aggregate receipt generated at `evidence/consolidation-20261129/consolidation-receipt.md`; it reports PARTIAL consolidation and explicitly does not certify production.

## Requirement Mapping

| REQ ID | Description | Plan Items | Implementation Evidence |
|---|---|---|---|
| REQ-001 | Complete source and legacy inventory without assumptions | 1.1, 1.2 | workspace inventory and health matrix |
| REQ-002 | Preserve data and authority until provenance is proven | 1.1, 2.1, 2.2 | discovery receipt and backup/restore receipt |
| REQ-003 | Complete canonical storage cutover | 2.2, 6.1 | canonicality gate and migration batch receipt |
| REQ-004 | Certify backup and restore | 2.1 | disposable restore PASS, migration and chain evidence |
| REQ-005 | Reconcile toolchains, paths and runtime authorities | 2.3 | environment/toolchain drift report |
| REQ-006 | Reconcile and certify Cognitiva candidate | 3.1 | clean SHA, release, cutover and rollback receipt |
| REQ-007 | Certify INICIO HTTP and bridge | 3.2 | health/restart/bridge replay receipt |
| REQ-008 | Certify GLOBUS runtime and recovery | 3.3 | PostgreSQL/worker/API recovery receipt |
| REQ-009 | Certify Android, TIDEX and Lifelong Memory integration | 4.1, 4.2 | replay and real-device integration receipts |
| REQ-010 | Maintain an aggregate health matrix | 1.2, 4.3 | workspace health matrix and aggregate receipt |
| REQ-011 | Prevent stale/current documentation drift | 5.1, 6.2 | generated status and drift checks |
| REQ-012 | Reduce duplicate auditor/plugin/research authorities | 5.2, 5.3 | authority map and archive proposals |
| REQ-013 | Preserve immutable release and rollback properties | 2.3, 3.1 | release pointer/SHA/rollback evidence |
| REQ-014 | Produce append-only audit evidence and exit criteria | 4.3, 6.2, 6.3 | aggregate evidence receipt |
