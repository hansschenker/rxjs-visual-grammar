---
aside: false
---

# Visual Expressions

Each blueprint is a visual expression constructed using the same grammar.

| Blueprint | Expresses |
| --- | --- |
| [Source–Sink Duality](https://github.com/hansschenker/rxjs-blueprints/blob/main/blueprints/00-source-sink-duality.svg) | Communication protocol |
| [Description](https://github.com/hansschenker/rxjs-blueprints/blob/main/blueprints/01-description.svg) | Composition before subscription |
| [Private Execution (Unicast)](https://github.com/hansschenker/rxjs-blueprints/blob/main/blueprints/02-private-execution.svg) | Independent executions |
| [Shared Execution (Multicast)](https://github.com/hansschenker/rxjs-blueprints/blob/main/blueprints/03-shared-execution.svg) | One shared upstream execution |
| [Private Cancellation](https://github.com/hansschenker/rxjs-blueprints/blob/main/blueprints/04-private-stop-execution.svg) | Teardown of an owned execution |
| [Shared Cancellation](https://github.com/hansschenker/rxjs-blueprints/blob/main/blueprints/05-shared-stop-execution.svg) | Connection ownership at a sharing boundary |

## Dynamic dataflow expression

![Static and Dynamic Combinators](/diagrams/static-dynamic-combinators.svg)

The comparison is an additional grammar diagram illustrating fixed versus flexible dataflow. The six canonical lifecycle Blueprints remain in their original repository. See [Combinator family](./combinators.md).

[Return to the introduction](../index.md)
