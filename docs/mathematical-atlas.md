# Mathematical Atlas — typed, sourced knowledge graph

The Atlas is a semantic layer, not a replacement for the topic registry, concept mastery graph or reference pages. Begin with Git-tracked TypeScript and deterministic validation. A graph database, embeddings or an AI generation service are unnecessary for the pilot.

## Data contract

A node has a stable namespaced ID, kind, label and optional internal route. Reuse canonical thinker slugs and challenge pools. The pilot adds local mathematical objects, definitions, formulas, results, publications, algorithms and applications. Future nodes include proofs, formalizations, computational experiments and open problems, but no placeholders are claimed as content.

An edge is a directed assertion with a stable ID, typed endpoints, human-readable rationale, evidence source IDs, review state and review date. Review means editorial source checking, not machine-certified mathematics. Candidate links must not appear as verified in the learner-facing graph. Heuristic related-topic links remain recommendations, not assertions. Reverse traversal is navigation, not reversal of the predicate.

## Pilot

Three grounded neighborhoods: conics (Apollonius, ellipse/parabola/hyperbola, Kepler, orbital application, formulas and quiz); conformal mapping (Ahlfors, local holomorphic derivative criterion, quiz); convergence acceleration (Aitken, delta-squared algorithm and formula, quiz). Entry points appear on participating MasterMind detail pages. Select any node to traverse its nearby edges; open existing profiles or challenges and inspect the citation on each relationship.

## Expansion

Add a small set of reviewed assertions per MacTutor batch where historical attribution is specific and supportable. Avoid blanket “discovered by” claims. Connect standard concepts and canonical formula/glossary entries by ID instead of copying definitions once identity is reconciled. Add inverse browsing on formula/glossary surfaces, graph-wide search and object deep links only after the identity model is stable. Connect formal-conjectures and Project 100 by exact theorem statement, versioned artifact, proof status and source; don't conflate experimental observations with a proof.

Future predicates should express prerequisites, special cases/generalization, equivalence under explicit assumptions, proof dependencies, counterexamples, historical influence, applications, challenges, experiments, conjecture status and formalization. Add a predicate only when its endpoint signature and semantics are defined; distinguish reviewed educational claims from formal certification. For assessment, preserve existing concept mastery IDs and question IDs; do not treat traversing a node as mastery.

## Acceptance

`bun run test -- src/test/mathematical-atlas.test.ts` plus normal merge gate. Tests reject unknown endpoints, wrong relation kinds, duplicate edges and missing evidence; pilot challenges must exist. The pilot is deliberately limited and is not a complete graph of mathematics.
