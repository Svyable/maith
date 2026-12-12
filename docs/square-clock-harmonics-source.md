# Square clocks and fixed-string harmonics: source boundary

**Evidence date:** 2026-12-12
**Origin:** User-supplied screenshot labeled "1 to 12 Harmonics / Nodes and HRZ / 1 to 144". This repository does not copy the underlying image or assert its ownership.

## Reconstructed arithmetic

The image contains the squares from 1² to 12²: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144. The continuation 169, 225, 256 skips the consecutive square 14² = 196.

The exact step identity is

\[
(n+1)^2-n^2=2n+1.
\]

On a twelve-position clock the possible square remainders are exactly 0, 1, 4 and 9. It is enough to test n modulo six; the residues for n = 0, 1, 2, 3, 4, 5 are 0, 1, 4, 9, 4, 1. The full pattern repeats after six positions because

\[
(n+6)^2-n^2=12(n+3).
\]

The separate 3–6–9–12 positions are clock landmarks, not evidence of a privileged physical frequency or a new theorem.

## Physical model and evidence limit

On an **ideal uniform string fixed at both ends**, the n-th standing wave has shape proportional to \(\sin(n\pi x/L)\), frequency \(f_n=n f_1\), and nodes at \(x=kL/n\) for integers \(0\le k\le n\). This counts n + 1 nodes including the endpoints and n − 1 interior nodes. The quadratic sequence \(n^2\) has no corresponding generic frequency law.

Reference: [CMU Introduction to Computer Music, §12.0](https://www.cs.cmu.edu/~15322/book/ch12/00.html). More complex systems may have different spectra.

The screenshot's "HRZ" label is not a verified physical unit; its unlabeled lower scatterplot cannot be reconstructed from the crop without inventing axes or data.

## Cross-repository learning path

The five glossary cards are sourced from src/content/glossary/square-clock-harmonics.ts. The paired [Geek to Me feature PR #64](https://github.com/Svyable/geek-to-me/pull/64) develops the responsive clock and standing-wave explorer. The intended deep link after **verified merge and deployment**, not an assertion that it is already live, is:

https://svyable.github.io/geek-to-me/#/lab?panel=harmonics

Neither repository claims Lean verification of these illustrative exercises. All arithmetic identities above are elementary exact proofs, while the wave model requires the stated physical assumptions.
