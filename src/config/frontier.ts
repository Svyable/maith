export type FrontierEvidence = 'established-result' | 'kernel-certified' | 'source-inspected' | 'open-obligation' | 'research-link';
export interface FrontierClaim {
  id: string;
  status: FrontierEvidence;
  title: string;
  statement: string;
  limit: string;
  source: string;
  sourceLabel: string;
}
export const PRINCIPIA_COMMIT = '11eed2df36508618af4ec2a3df933af752e8d6d2';
const lean = (file: string) => 'https://github.com/PrincipiaMathOrg/collatz-low-clocks/blob/' + PRINCIPIA_COMMIT + '/Collatz/Community/Ledger/' + file + '.lean';
export const COLLATZ_DOSSIER = {
  id: 'collatz',
  title: 'The Collatz conjecture',
  status: 'open' as const,
  reviewedAt: '2026-12-10',
  statement: 'Every positive integer eventually reaches 1 under the ordinary Collatz iteration.',
  claims: [
    { id: 'tao', status: 'established-result', title: 'Almost bounded orbit minima', statement: 'For any function f(n) tending to infinity, almost all starting integers (in logarithmic density) have an orbit minimum below f(n).', limit: 'An almost-all theorem, not a proof of universal termination.', source: 'https://arxiv.org/abs/1909.03562', sourceLabel: 'Terence Tao, Forum of Mathematics, Pi (2022)' },
    { id: 'profile214', status: 'source-inspected', title: 'One-family reduction · profile (2;1,4)', statement: 'collatz_iff_profile214 states that universal Collatz is equivalent to ∀ k ≥ 0, Term(10 + 144k) ↔ Term(89 + 1296k).', limit: 'The declaration and proof text are present in the pinned external PR. Independent Lean compilation, import-closure and transitive axiom checks have not been performed. The comparison is still an obligation.', source: lean('OneFamilyReduction'), sourceLabel: 'Principia · OneFamilyReduction.lean' },
    { id: 'normal', status: 'source-inspected', title: 'Normal form and adjacent comparison', statement: 'For shortcut-invariant P and ξ = 15 + 216k, the family comparison is equivalent to P(1+ξ) ↔ P(1+256ξ). On k = 22+32j, assuming the smaller-parent comparison at 10+144(2+3j), it reduces to P(4525+6561j) ↔ P(4526+6561j).', limit: 'The smaller-parent hypothesis is essential; these declarations are source-inspected, not independently certified.', source: lean('OneFamilyNormalForm'), sourceLabel: 'Principia · OneFamilyNormalForm.lean' },
    { id: 'residual11', status: 'source-inspected', title: 'Sparse residual reduction', statement: 'collatz_iff_stepOn_residual11 states equivalence to OneFamilyResidual.StepOn Residual11, with Residual11 B = Residual4 B ∧ ¬ Class11 B. Class11 requires B = 10+144(12374+19683t) and both gateA(t), gateB(t) in S.', limit: 'StepOn is a specific induction obligation, not pointwise termination on an arbitrary finite sample. The source also does not decide whether Class11 is nonempty. No independent certification yet.', source: lean('OneFamilyStepBridge'), sourceLabel: 'Principia · OneFamilyStepBridge.lean' },
    { id: 'm6-descent', status: 'kernel-certified', title: '222 finite descent certificates and conditional payment theorem', statement: 'Lean verifies both shortcut orbit endpoints and the paid bound for each listed parent. comparison_of_valid transports both labels through P(1), assuming shortcut invariance and paid interval agreement.', limit: 'The 223 named results passed the transitive axiom audit. The result is conditional; no exhaustive sparse residual coverage or universal descent theorem is certified.', source: 'https://github.com/Svyable/collatz/blob/450640b5c3ab049934c46c88f8d1c539930c1f2f/Collatz/PrincipiaDescent.lean', sourceLabel: 'Svyable/collatz · pinned Lean source and PR #23' },
    { id: 'coalescence', status: 'open-obligation', title: 'Adjacent orbit coalescence', statement: 'Investigate whether the adjacent comparisons can be closed uniformly by a common orbit point or a sound reduction to smaller admitted parents.', limit: 'Finite orbit meetings do not establish a uniform proof. Rank descent and coverage must be proved.', source: lean('OneFamilyNormalForm'), sourceLabel: 'Exact adjacent comparison and hypothesis' },
    { id: 'svyable', status: 'research-link', title: 'mAIth research connection', statement: 'Follow the Svyable Collatz repository for formal research artifacts and the PP-0008 coalescence investigation.', limit: 'Repository link only; no claim about a certified PP-0008 result is made in this dossier.', source: 'https://github.com/Svyable/collatz', sourceLabel: 'Svyable/collatz' },
  ] satisfies FrontierClaim[],
};
