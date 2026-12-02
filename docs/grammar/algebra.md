---
aside: false
---

# Grammar and Algebra

The visual grammar complements the algebraic approach of [RxJS – Do not fear the Algebra](https://github.com/hansschenker/rxjs-do-not-fear-the-algebra).

| Algebra | Visual Grammar |
| --- | --- |
| Building blocks | Symbols |
| Operations | Flow Modulators |
| Composition rules | Connection rules |
| Expressions | Blueprints |
| Evaluation | Execution after connection |
| Semantics | Observable behavior |

We have two complementary representations of the same machinery:

- **RxJS Algebra** — the compositional and mathematical representation.
- **RxJS Visual Grammar** — the graphical and intuitive representation.

The visual grammar establishes the structural and communication foundation. Scheduling, time, higher-order concurrency and additional lifecycle policies are natural extensions; the current symbols are not yet a complete formal semantics of RxJS.

## Higher-order combination

A Static Combinator combines supplied Observable descriptions. A Dynamic Combinator introduces a projection `T → R*` and a flattening policy, transforming an outer `T*` into `R*`. This is a conceptual map-and-flatten decomposition, with the actual operator controlling when projection and subscription take place.

See [Static and Dynamic Combinators](./combinators.md).

[Return to the introduction](../index.md)
