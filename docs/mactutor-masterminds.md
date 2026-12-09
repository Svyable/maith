# MacTutor → MasterMinds coverage program

Goal: every unique biography in the University of St Andrews [MacTutor archive](https://mathshistory.st-andrews.ac.uk/Biographies/) should have a verified identity mapping, a useful profile and a playable, source-backed quiz in mAIth. Keep existing non-MacTutor thinkers.

## Census, not a blind bulk import

Run from the repository root after `bun install --frozen-lockfile`:

```sh
bun scripts/audit-mactutor-coverage.ts > /tmp/mactutor-coverage.json
bun run test -- src/test/mactutor-coverage.test.ts
```

The audit reads the chronological index and all 26 alphabetical indexes, deduplicates biography URLs, identifies existing name candidates (including reversed names), counts authored questions by difficulty, and reports coverage and index discrepancies. It exits nonzero on HTTP errors or incomplete index counts. A name match is not a confirmed identity; review it against the biography before adding the explicit source-ID → existing slug mapping. The live census has not yet been executed in the authoring environment; do not report its results until a successful run. The 3,200 floor is a sanity check, not a proof of full enumeration.

## Batch workflow

1. Generate the census and save the JSON as an audit artifact with the source snapshot date. Investigate alphabetical/chronological discrepancies and name collisions.
2. Prioritize unmapped rows with existing likely matches, then missing biographies. Partition by stable canonical source ID into batches of 20–50, claimed in GitHub issues.
3. Read the individual biographies and primary/reputable mathematical sources. Resolve aliases and variant spellings; preserve existing slugs and question IDs. Never fabricate dates or contributions.
4. Add original profiles and at least three meaningful questions per person: contribution/context, mathematical reasoning and application where defensible. Prefer substantive reasoning to date trivia; do not label historical trivia SOTA. Source each factual question and mark review date. Give explanations, plausible distractors and unique integer IDs; verify IDs across all question collections. Add quiz modules and index exports, update the source map, regenerate content statistics and SEO artifacts via the existing commands.
5. Validate with `bun run validate:ci`, `bun run validate:seo`, targeted tests and the merge gate. Track separately identity review, playable coverage (at least one question), target coverage (at least three substantive reviewed questions), and missing or incomplete profiles. A mapped playable row alone does not certify editorial quality.
6. Merge after objective checks; rerun census on merged main. Repeat until every canonical biography is mapped and meets the target, then periodically audit new additions. Do not manufacture questions to make the count green.

## Source rights

MacTutor's principal text is CC BY-SA 4.0 except where noted: [copyright policy](https://mathshistory.st-andrews.ac.uk/Miscellaneous/copyright/). Use independently written questions and factual summaries; cite original biographies and other sources. If adapting protected text, attribute J. J. O'Connor/E. F. Robertson or actual credited author, link the source and license, identify changes, and distribute the adapted material under the applicable share-alike license. Do not bulk-copy biography prose, Extras, or images; image rights need separate verification. The census stores names and links, not article text.

## Pilot

Asger Aaboe, previously absent from the registry, is the initial addition. Three questions cover his historical research and relevant mathematical reasoning; the period problem is explicitly illustrative. Niels Abel is an existing identity crosswalk. This pilot is not a claim of full archive coverage.

## Deployment

Develop and validate in GitHub only. See [development operations](./development-operations.md) for the stable Lovable release and experimental GitHub Pages comparison.
