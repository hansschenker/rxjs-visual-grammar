---
aside: false
---

# Visual Semantics

| Visual symbol | Meaning |
| --- | --- |
| `← s` | Establish a connection — subscribe |
| `← us` | Close an owned connection — unsubscribe |
| `n →` | Propagate a value — next |
| `e →` | Signal unsuccessful termination — error |
| `c →` | Signal successful termination — complete |
| Enclosing Pipeline box | Operator composition |
| Converging connections | Combination |
| Diverging shared connections | Distribution |
| Repeated private pipelines | Independent executions |

**Connection control operates upstream. Signals propagate downstream.**

![Source–Sink communication protocol](/diagrams/source-sink-duality.svg)

The arrows show the communication protocol and subscription ownership, not a guarantee that every signal is forwarded unchanged. Explicit unsubscription initiates teardown; it does not emit a downstream completion signal. Sharing introduces an ownership boundary.

## Dynamic inner connections

The same five protocol actions apply to each inner subscription. The Dynamic Combinator determines when connections are opened or closed. Inner completion is not necessarily result completion; the policy coordinates outer and inner lifetimes.

See [Static and Dynamic Combinators](./combinators.md).

[Return to the introduction](../index.md)
