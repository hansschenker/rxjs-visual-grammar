---
aside: false
---

# Visual Syntax

The grammar determines how the building blocks can be connected into valid, type-compatible dataflow descriptions.

![Source, composed pipeline and sink](/diagrams/visual-syntax.svg)

The enclosing box expresses operator composition through `pipe(...)`; it is not an additional runtime operator. A connection must respect the roles and types of its endpoints. Branches and convergences express the topology of the dataflow.

This structural expression describes the intended flow. Subscription establishes the runtime connections.

[Return to the introduction](../index.md)
