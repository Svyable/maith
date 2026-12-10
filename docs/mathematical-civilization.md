# Mathematical Civilization — ecosystem charter

**Status:** proposed long-range architecture and investment priorities; not a shipped-capability inventory.

Geek to Me maps public mathematical knowledge. mAIth maps observed learner understanding. The strategic objective is to make mathematical knowledge addressable, interconnected, inspectable, executable, teachable and progressively verifiable, for humans and software alike. Retain two independent brands, deployments and security boundaries. Do not treat a mathematical navigation path as a derivation, or quiz accuracy as universal mastery.

## Eight capabilities

1. **Universal mathematical address space.** Stable versioned identifiers for objects, symbols, contextual occurrences, definitions, statements, proof artifacts, sources, people, applications, and open problems. Resolve aliases, preserve old links, distinguish syntactic equality from semantic equivalence. Public machine-readable graph snapshots; documented schemas; reproducible builds. Prioritize connectivity and identifier continuity over node count.
2. **Executable mathematics.** Every suitable statement can have a scoped experiment or exact computation: parameter domains, boundary conditions, assumptions, units, reproducible inputs, error bounds or exact witness, code version and export. A notebook combines experiments, definitions and source citations. Never imply a numeric experiment establishes a theorem.
3. **Mathematical investigation.** Query typed edges by direction, assumptions and evidence; save and replay an investigation against a pinned graph revision. Compare formulations, explore counterexamples, distinguish search exhaustion from absence, and identify missing assertions. Use actual graph retrieval rather than free-form invented connections.
4. **Formal evidence and proof archaeology.** Import exact statements and dependency information from pinned formal repositories. Maintain proof artifact identity, theorem statement hash, environment/toolchain, assumptions, replay result and known axioms. Show theorem/lemma dependencies and reductions in correct logical direction. A pinned URL is not certification. Failed, conditional and incomplete attempts remain explicitly qualified.
5. **Personal mastery graph.** mAIth maintains learner-controlled concept-level evidence: recent retrieval, spaced retention, transfer to unfamiliar tasks, explanation quality where defensibly assessed, and calibration. Separate pedagogical prerequisites from formal logical prerequisites. Show confidence, coverage and uncertainty; never infer an individual's mastery solely from a related topic or a small sample.
6. **Adaptive expeditions.** Connect curiosity, relevant learning concepts, a diagnostic, targeted practice, an executable experiment, reflection and later retrieval. Choose routes by declared goal and evidence gaps. Learners can inspect and override a recommendation. Begin with deterministic, explainable ranking; compare it with a simple baseline before adding AI or opaque models.
7. **Open research workbench.** Sourced exact conjecture statements, known partial results, qualified reductions, candidate lemmas, bounded counterexample searches, linked formal attempts and reproducible observations. Agents may propose hypotheses and proof steps; only an actual checked artifact changes certified status. Negative results are first-class. Never announce a solved conjecture for a conditional result.
8. **Interoperable knowledge infrastructure.** Versioned public exports, stable deep links, offline portable investigations, accessible embeddings, and eventually a read-only query interface for educators, scientific software and AI agents. Public contributions undergo schema checks and provenance validation; content licensing and source attribution are part of ingestion. Do not scrape or redistribute protected texts without permission.

## Execution order and acceptance gates

| Milestone | Observable deliverable | Gate |
|---|---|---|
| M0: canonical graph | Unify all live relationship consumers; migrate legacy edges, preserve URLs and exports. | Stable ID and relation coverage tests, no unexplained dangling links, mobile/keyboard checks. |
| M1: portable investigation | Save a graph path as a versioned dossier with exact edges, query constraints, provenance, revision and deterministic replay. | Round-trip, reject tampered or incompatible records, distinguish absent path and bound exhaustion. |
| M2: concept bridge | A versioned mapping from existing mAIth concepts/topics to public Atlas IDs, each with scope and explicit mapping kind. | Both endpoint registries checked from pinned snapshots; no inferred equivalence; all previous links work. |
| M3: mastery evidence | Read-only local projection of existing concept evidence; adaptive path prototype for one journey. | Compare to existing placement baseline; test cold start, sparse evidence, stale evidence, override and deletion. No score forecasts or claims without calibration. |
| M4: executable notebooks | One complete experiment-to-practice-to-investigation workflow, with a portable witness. | Repeat exact cases; state tolerances for numeric cases; reproducible replay; accessible interaction. |
| M5: formal proof ingestion | One exact theorem with pinned statement, dependencies, replay trace and qualified evidence status. | Replay in a clean environment; reject incorrect statement/assumption/reduction direction; no admitted proof placeholder counted. |
| M6: frontier dossier | One sourced open problem connected to precise missing obligations and bounded experiments. | Independent verification of statement and scope; separate checked partials and conjectural ideas. |
| M7: public interface | Stable graph exports, embeddings and a small read-only query service if needed. | Measure load, latency and maintenance cost against static baseline before introducing service infrastructure. |

M1 and M2 can proceed independently; M3 depends on valid mappings, M5 on a rigorous certificate contract, M6 on correct frontier semantics. Stop expanding the catalogue if identity, evidence, or accessibility gates regress. The smallest end-to-end vertical slice wins over broad disconnected features.

## First vertical slice: from Euler to Brownian motion

Use the existing rotation, Fourier, heat, Gaussian and Brownian route. Explicitly label contextual links, not assumed formal prerequisites. Make it possible to explore the route, practice relevant topics, return to the exact graph object, save a reproducible record, and inspect the evidence supporting a selected connection. Later compare a learner-selected path with a transparent recommended path using retained and transfer assessment, not time spent or click counts.

## First-principles engineering

Continue with statically built public graph snapshots and independent app deployments. Do not introduce a central graph database, shared login, identity broker, model provider, or mandatory account to solve a problem that immutable exports and explicit links can solve. Revisit when measured corpus size, update frequency or query latency exceeds the simpler architecture. Keep learner data private by default: do not send scores, identity or account records across sites via URLs; explicit user-controlled export/import precedes any optional authenticated synchronization. Preserve backward compatibility and reversible migrations.

## Scorecard, not vanity metrics

Track evidence-backed assertion coverage by type; unresolved and duplicate identity rates; graph traversal correctness; reproducible experiment/statement replay rate; genuine route completion and delayed retrieval/transfer performance (consented, aggregate); accessibility; build and query cost; and useful independent contributions. Baseline before setting numeric targets. No synthetic benchmark results or implied adoption. Keep the public knowledge layer useful without requiring payment; explore optional institutional integrations, advanced learning tools and research collaboration only after validating utility, demand, privacy and economics.

## Agent operating principle

Spec-first, definition-first, truth-first. Scan → spec → define → attack → concentrate → certify → reduce. Rank work by bottleneck removal and expected value, not number of pages. Use evidence, deterministic checks, and reversible commits. An agent proposing a connection must provide the exact claim, source, assumptions, and evidence status; certification requires actual reproducible verification. Publish uncertainty rather than silently promoting conjecture.

## mAIth implementation boundary

Existing topic and concept registries, learning journeys, placement diagnostics and quiz evidence are the starting point. Keep `src/config/content-registry.ts`, `src/config/concepts.ts`, `src/config/learning-journeys.ts` and canonical routes authoritative. M2 should build on `src/config/atlas-exploration.ts` rather than introduce a second cross-link table; keep exact topic and concept mappings distinct. Pin a public Atlas snapshot for validation; do not add a runtime dependency to quiz scoring. M3 should use existing evidence before any schema change. AGENTS.md governs GitHub-only changes, validation, privacy and CI. No extra identity integration is approved by this charter.

## Pinned companion-link validation

`src/test/fixtures/geek-atlas-contract.json` is a test-only projection of Geek to Me's equation registry and reading relation registry at an immutable revision. It includes object IDs (the established `euler` → `euler-identity` route alias), scope notes, reading-list object IDs, and both source blob hashes. The contract tests cover formula, concept and six practice-topic links without a runtime network dependency. Refresh from both pinned source files when adding or changing an Atlas target; do not invent destination IDs or read from an unpinned live site inside CI. This fixture validates that links existed at the pinned revision, not live uptime or semantic equivalence.
