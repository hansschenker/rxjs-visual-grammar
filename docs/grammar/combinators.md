---
aside: false
---

# Static and Dynamic Combinators

**Fixed dataflow versus flexible dataflow.**

A Combinator brings multiple dataflows into one downstream dataflow. We distinguish two forms according to **when the input Observable descriptions are determined**.

| Characteristic | Static Combinator | Dynamic Combinator |
| --- | --- | --- |
| Dataflow | **Fixed dataflow** | **Flexible dataflow** |
| Input descriptions | Predetermined by the composition | Determined by outer emissions during execution |
| Structure | N:1 declared input ports | 1:1 external ports, with dynamic inner connections |
| Main responsibility | Coordinate supplied flows | Introduce and coordinate inner flows |
| Examples | `merge`, `concat`, `zip`, `combineLatest` | `mergeMap`, `concatMap`, `switchMap`, `exhaustMap` |

Fixed dataflow does not mean fixed values, fixed time, or that every input is subscribed simultaneously. It means the input descriptions are supplied directly rather than selected from outer emissions. A flexible dataflow can select an existing Observable description or construct a new one, and its active inner connections can change as it executes.

The Combinator remains one of the five elementary structural roles. Static Combinator is its basic N:1 form; Dynamic Combinator is its higher-order specialization. It is not a sixth elementary static topology.

![Static and Dynamic Combinators: fixed input descriptions and runtime-determined inner connections](/diagrams/static-dynamic-combinators.svg)

## The Combinator family

The Dynamic Combinator extends the Combinator concept from combining supplied streams to determining and coordinating inner streams while the outer stream executes.

### Static Combinator — fixed dataflow

The composition supplies the input descriptions directly.

```ts
const result$ = merge(a$, b$, c$)
```

The input structure is predetermined. The values, emission times and lifetimes remain dynamic. For example, `concat(a$, b$, c$)` subscribes sequentially rather than simultaneously.

### Dynamic Combinator — flexible dataflow

Outer values determine inner descriptions. The operator's policy manages their connections.

```ts
const result$ = outer$.pipe(
  mergeMap(value => createFlow(value))
)
```

Here `createFlow: T → R*` is a domain-specific function. It can construct or select an inner Observable. The Dynamic Combinator manages execution; it does not need to understand the values.

## The four dynamic combination policies

| Operator | Teaching policy | Connection behavior |
| --- | --- | --- |
| `mergeMap` | Allow overlap | Subscribe concurrently, subject to the concurrency limit; queue at capacity |
| `concatMap` | Queue | Subscribe to the next inner after the active inner completes |
| `switchMap` | Only latest | Unsubscribe the previous inner and subscribe to the new inner |
| `exhaustMap` | Ignore while busy | Ignore new outer values until the active inner completes |

The policies govern admission, projection, connection and cancellation. In particular, `concatMap` and bounded `mergeMap` can defer projection, and `exhaustMap` does not project ignored outer values.

## The algebraic view

A projection has type `T → R*`. Conceptually, a Dynamic Combinator maps outer values to inner descriptions and flattens the resulting higher-order stream.

```text
map(f)           : T* → (R*)*
flatten(policy)  : (R*)* → R*
dynamicCombine   : T* → R*
```

This decomposition explains the family conceptually. It is not an unrestricted operational equivalence: replacing a flattening-map operator with eager `map(f)` followed by its flattening operator can change projection timing, side effects or errors.

## The protocol does not change

Each inner connection follows the same RxJS communication protocol as the outer connection. Subscription and unsubscription control owned connections; next, error and complete are downstream signals.

The set of active inner connections may change over time. For the four policies above, downstream completion waits for outer completion and all relevant inner work. Explicit unsubscription closes owned connections without emitting completion.

**A Transformer modifies the flow.**

**A Static Combinator combines predetermined flows.**

**A Dynamic Combinator dynamically introduces and combines flows.**

[Visual vocabulary](./vocabulary.md) · [Visual semantics](./semantics.md) · [Foundational specification](../specification.md)
