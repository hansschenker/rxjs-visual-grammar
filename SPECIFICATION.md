# RxJS Visual Grammar — foundational specification

Version 0.1 · Teaching proposal

## Vocabulary

A diagram contains nodes, directed signal-flow connections, optional control arrows, labels and composition boundaries.

| Node | Signal input ports | Signal output ports | Responsibility |
| --- | --- | --- | --- |
| Source | 0 | 1 | Originate |
| Transformer | 1 | 1 | Modify |
| Combinator | N | 1 | Combine |
| Distributor | 1 | N | Distribute |
| Sink | 1 | 0 | Consume |

N denotes multiple connections in the depicted topology. These elementary shapes are not a classification of every RxJS operator by API signature. Non-stream configuration arguments are not incoming Observable connections. A Subject is one producer with multiple downstream connections, not N independent source executions.

## Composition conventions

1. Connect compatible signal output and input ports, including their value types when known.
2. A Source originates the depicted flow; a Sink consumes it.
3. The Pipeline boundary encloses composition through `pipe(...)`; it is not an extra runtime operator.
4. Distinct incoming connections express combination; distinct outgoing connections express distribution.
5. A runtime fork denotes distribution from the depicted shared node. Repeated cold pipelines denote independent subscription-owned executions; reuse of a description alone does not imply sharing.
6. Structural composition links must be distinguished from active subscription connections.

These are informal well-formedness rules, not a complete graph type system.

## Communication protocol

| Label | Direction | Meaning |
| --- | --- | --- |
| s | Upstream | Establish a subscription connection |
| us | Upstream | Close an owned subscription connection |
| n | Downstream | Deliver a next value |
| e | Downstream | Deliver an error |
| c | Downstream | Deliver completion |

For an individual subscription, zero or more next signals may be followed by at most one terminal signal (error or complete). Explicit cancellation also closes the subscription; it does not itself emit completion. Teardown follows ownership and may arise through completion, error or cancellation. Arrow directions are local to connections, not a guarantee of synchronous forwarding or unchanged signals.

## Description, Connection, Execution, Distribution, Consumption

A Description specifies a computation. Connection establishes the subscription relationship. Execution is an actual instance of that computation. Distribution determines individual or shared delivery. Consumption handles incoming signals.

A cold source with ordinary non-sharing operators has one upstream execution per subscription. With default `share()` and overlapping active subscriptions, the first subscriber connects upstream, subsequent subscribers join, and the final disconnection tears down the upstream subscription if still active. Other sharing policies can differ. Cold/hot production is distinct from unicast/multicast distribution.

## Graphic conventions

Use Source–Pipeline–Sink layout, thin connectors, regular-weight labels and restrained RxJS purple/pink accents. Label ports by their semantic roles when topology is insufficient. Distinguish composition, active execution and cancellation. Use `s` in execution-start diagrams and `us` in explicit cancellation diagrams.

## Future extensions

Explicit time axes, schedulers, operator state, notifier ports, higher-order and inner subscriptions, flattening policies, termination and formal validation remain future work. The present grammar is a structural and protocol foundation, not a complete behavioral semantics.

Canonical worked expressions: [RxJS Blueprints](https://github.com/hansschenker/rxjs-blueprints).

*Created with the help of **ChatGPT (OpenAI GPT-6.2)**.*
