---
aside: false
---

# Visual Vocabulary

The elementary signal-flow structures form the vocabulary of our visual language.

![Elementary signal-flow structures](/diagrams/visual-vocabulary.svg)

| Symbolic structure | Role | Topology | Meaning |
| --- | --- | --- | --- |
| `[0] →` | Source | 0:1 | Originate the flow |
| `→ [f] →` | Transformer | 1:1 | Modify the flow |
| `N inputs → [C] →` | Combinator | N:1 | Combine flows |
| `→ [D] → N outputs` | Distributor | 1:N | Distribute the flow |
| `→ […]` | Sink | 1:0 | Consume the flow |

These are elementary connection topologies, not counts of emitted values. The Source has no incoming Observable connection in the depicted topology; the Sink has no outgoing Observable connection. Transformers, Combinators and Distributors are Flow Modulators.

## The Combinator family

- **Static Combinator — fixed dataflow:** combine predetermined input descriptions.
- **Dynamic Combinator — flexible dataflow:** determine inner descriptions during execution and coordinate their subscriptions.

![Static and Dynamic Combinators](/diagrams/static-dynamic-combinators.svg)

The five elementary topologies remain unchanged. See [Static and Dynamic Combinators](./combinators.md) for the higher-order specialization.

[Return to the introduction](../index.md)
