---
aside: false
---

# Visual Syntax

The grammar determines how the building blocks can be connected into valid, type-compatible dataflow descriptions.

![Source, composed pipeline and sink](/diagrams/visual-syntax.svg)

The enclosing box expresses operator composition through `pipe(...)`; it is not an additional runtime operator. A connection must respect the roles and types of its endpoints. Branches and convergences express the topology of the dataflow.

This structural expression describes the intended flow. Subscription establishes the runtime connections.

## Fixed and flexible dataflow

A Static Combinator declares its input descriptions in the composition. A Dynamic Combinator declares an outer input, a projection and a policy; its inner connections arise during execution. Both preserve type-compatible ports and the same communication protocol.

See [Static and Dynamic Combinators](./combinators.md).

[Return to the introduction](../index.md)
