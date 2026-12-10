import { EXTERNAL_LINKS } from './site-navigation';

// A curated subset of Atlas object metadata, copied from the pinned source below.
// This is a validation fixture, not a second authoritative Atlas registry.
export const ATLAS_SOURCE_REVISION = '9685b68feab469c96682fc02aaf71b0cbc749932';
export const ATLAS_SOURCE_URL = 'https://github.com/Svyable/geek-to-me/blob/' + ATLAS_SOURCE_REVISION + '/src/data/equationAnatomy.json';
export const ATLAS_SOURCE_BLOB = 'd0e3a6906baa82da98d4731e6c1f283f3cdaa05e';
export const ATLAS_TARGETS = [
  {
    "id": "fundamental-calculus",
    "title": "Fundamental theorem of calculus",
    "scope": "a≤b, f continuous on [a,b], F differentiable with F'=f (one-sided at endpoints as needed)."
  },
  {
    "id": "standard-normal-density",
    "title": "Standard normal density",
    "scope": "x is real; this density is not a probability at a single point."
  },
  {
    "id": "real-line-heat-kernel",
    "title": "Real-line heat kernel",
    "scope": "α>0, t>0, x∈ℝ; the initial condition is a unit point mass in the distributional sense, not a periodic ring."
  },
  {
    "id": "euler-lagrange",
    "title": "Euler-Lagrange Equation",
    "scope": "For a smooth Lagrangian and fixed-endpoint variations; one equation per generalized coordinate."
  },
  {
    "id": "logistic-map",
    "title": "Logistic map",
    "scope": "For 0≤r≤4 and x₀∈[0,1]. This discrete map is not the continuous logistic differential equation."
  },
  {
    "id": "gravitation",
    "title": "Newton's Law of Gravitation",
    "scope": "Newtonian point masses, or non-overlapping spherically symmetric bodies."
  }
] as const;
export type BridgeKind = 'context' | 'application' | 'example';
type TargetId = typeof ATLAS_TARGETS[number]['id'];
type Bridge = { conceptId: string; objectId: TargetId; kind: BridgeKind; scope: string };
export const CONCEPT_ATLAS_BRIDGES: readonly Bridge[] = [
  {
    "conceptId": "derivatives",
    "objectId": "fundamental-calculus",
    "kind": "context",
    "scope": "Connect a derivative to accumulation through the fundamental theorem, under its stated continuity assumptions."
  },
  {
    "conceptId": "antiderivatives",
    "objectId": "fundamental-calculus",
    "kind": "application",
    "scope": "See how an antiderivative evaluates a definite integral under the theorem’s assumptions."
  },
  {
    "conceptId": "expectation-variance",
    "objectId": "standard-normal-density",
    "kind": "example",
    "scope": "The standard normal is a particular distribution with mean zero and variance one."
  },
  {
    "conceptId": "expectation-variance",
    "objectId": "real-line-heat-kernel",
    "kind": "example",
    "scope": "The real-line diffusion kernel has variance 2αt for positive α and t."
  },
  {
    "conceptId": "probability-distributions",
    "objectId": "standard-normal-density",
    "kind": "example",
    "scope": "Explore one continuous probability density, not the entire class of distributions."
  },
  {
    "conceptId": "variational-mechanics",
    "objectId": "euler-lagrange",
    "kind": "application",
    "scope": "Study the stationary-action equation for smooth Lagrangians and fixed-endpoint variations."
  },
  {
    "conceptId": "classical-chaos-stability",
    "objectId": "logistic-map",
    "kind": "example",
    "scope": "Explore discrete nonlinear dynamics; this map is not a general model of classical mechanical motion."
  },
  {
    "conceptId": "force-energy-dynamics",
    "objectId": "gravitation",
    "kind": "example",
    "scope": "Explore Newtonian gravitational force for point masses or non-overlapping spherical bodies."
  }
];

export function atlasBridgesForConcept(conceptId:string) {
  return CONCEPT_ATLAS_BRIDGES.filter(b=>b.conceptId===conceptId).map(b=>{
    const target=ATLAS_TARGETS.find(t=>t.id===b.objectId)!;
    const origin=EXTERNAL_LINKS.alphabet.url;
    return {...b,id:b.conceptId+':'+b.kind+':'+b.objectId,target,
      objectHref:origin+'#/atlas/'+encodeURIComponent(b.objectId),
      graphHref:origin+'#/universe?node='+encodeURIComponent('object:'+b.objectId)};
  });
}
