import type { GlossaryTerm } from './types';

/**
 * Independent reference cards arising from the supplied "1 to 12 Harmonics"
 * sketch. Square-number residues and physical modes are related here only
 * by their shared integer index; they obey different quantitative laws.
 */
export const squareClockAndHarmonicTerms: GlossaryTerm[] = [
  {
    id: 'perfect-square-sequence',
    field: 'math',
    topic: 'number-theory',
    term: 'Perfect Squares',
    definition: 'A perfect square is $n^2=n\\cdot n$ for an integer $n$. The first twelve positive squares are $1,4,9,16,25,36,49,64,81,100,121,144$. After $13^2=169$ comes $14^2=196$, then $15^2=225$ and $16^2=256$. They are an arithmetic sequence of values, not acoustic frequencies.',
    example: 'A square tiled with 12 rows and 12 columns contains 144 unit tiles.',
    formula: '$s(n)=n^2$',
    latex: 's(n)=n^2',
    related: ['consecutive-square-gap', 'squares-mod-twelve'],
    difficulty: 'intro',
  },
  {
    id: 'consecutive-square-gap',
    field: 'math',
    topic: 'number-theory',
    term: 'Odd Differences Between Squares',
    definition: 'Every two consecutive integer squares differ by the next odd number: $(n+1)^2-n^2=2n+1$. This follows by expanding $(n+1)^2=n^2+2n+1$ and holds for every integer $n$. It explains why gaps in the square sequence grow by two each time.',
    example: 'The step from $12^2=144$ to $13^2=169$ is $25$, and the next is $27$.',
    formula: '$(n+1)^2-n^2=2n+1$',
    latex: '(n+1)^2-n^2=2n+1',
    related: ['perfect-square-sequence', 'squares-mod-twelve'],
    difficulty: 'intro',
  },
  {
    id: 'squares-mod-twelve',
    field: 'math',
    topic: 'number-theory',
    term: 'Square Residues Modulo 12',
    definition: 'A number $r$ is a square residue modulo $12$ if $n^2\\equiv r\\pmod{12}$ for some integer $n$. Exactly four values occur: $r\\in\\{0,1,4,9\\}$. The remainders repeat after six steps because $(n+6)^2-n^2=12(n+3)$. This is an arithmetic clock pattern, not a physical frequency rule.',
    example: '$5^2=25\\equiv 1\\pmod{12}$ and $11^2=121\\equiv 1\\pmod{12}$.',
    formula: '$n^2\\bmod 12\\in\\{0,1,4,9\\}$',
    latex: 'n^2\\bmod 12\\in\\{0,1,4,9\\}',
    related: ['perfect-square-sequence', 'consecutive-square-gap', 'fixed-string-harmonic'],
    difficulty: 'intermediate',
  },
  {
    id: 'fixed-string-harmonic',
    field: 'physics',
    topic: 'waves',
    term: 'Harmonic of a Fixed String',
    definition: 'For an ideal uniform string fixed at both ends, the $n$th standing-wave mode has frequency $f_n=nf_1$, where $f_1$ is the fundamental. Its shape is proportional to $\\sin(n\\pi x/L)$. Its frequency is linear in $n$, not generally proportional to $n^2$. Other physical systems may have different mode spectra.',
    example: 'If the string fundamental is $110\\,\\mathrm{Hz}$, the third harmonic is $330\\,\\mathrm{Hz}$.',
    formula: '$f_n=nf_1$',
    latex: 'f_n=nf_1',
    related: ['standing-wave-string-node', 'squares-mod-twelve'],
    difficulty: 'intro',
  },
  {
    id: 'standing-wave-string-node',
    field: 'physics',
    topic: 'waves',
    term: 'Node of a Fixed-String Standing Wave',
    definition: 'A node is a position of zero displacement in a standing-wave mode. For the ideal fixed string, the $n$th mode has nodes at $x=kL/n$ for $k=0,\\ldots,n$. Therefore there are $n+1$ nodes including both ends, but only $n-1$ interior nodes. Counting conventions must be specified.',
    example: 'Mode $n=3$ has nodes at $0,L/3,2L/3,L$: two interior nodes and four total.',
    formula: '$x_k=\\frac{kL}{n},\\quad k=0,\\ldots,n$',
    latex: 'x_k=\\frac{kL}{n},\\quad k=0,\\ldots,n',
    related: ['fixed-string-harmonic'],
    difficulty: 'intro',
  },
];
