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

## Static and Dynamic Combinators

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

A projection `f: T → R*` supplies inner Observable descriptions when admitted outer work is evaluated. Here `T*` and `R*` denote Observable streams; the whole Dynamic Combinator has shape `T* → R*` for a supplied projection.

The continuation/flattening policy determines which outer values are admitted or queued, when the projection is evaluated, when an inner is subscribed, and when an active inner is cancelled.

| Operator | Policy |
| --- | --- |
| `mergeMap` | Allow overlap, up to the configured concurrency limit; queue when at capacity |
| `concatMap` | Queue outer work and process one inner at a time |
| `switchMap` | Cancel the previous active inner subscription and switch to the latest |
| `exhaustMap` | Ignore new outer values while an inner is active |

The projection is not necessarily evaluated for every outer value: queued work can be deferred and ignored outer values do not invoke the projection. The `mergeAll`, `concatAll`, `switchAll`, and `exhaustAll` operators realize the corresponding flattening policies on an already higher-order stream.

An active inner connection uses the same local protocol as every other connection: `s/us` towards its producer and `n/e/c` towards its consumer. Inner completion is not necessarily downstream completion. For these four flattening policies, successful downstream completion requires outer completion and the exhaustion of relevant active/queued inner work. An error terminates the result and tears down owned subscriptions; explicit cancellation also tears down the owned outer and inner subscriptions, without emitting completion. Underlying external work must support teardown to be physically cancelled.

**Graphic convention:** show a fixed set of input ports for a Static Combinator. For a Dynamic Combinator, show the outer stream, projection and policy boundary, and a runtime-varying set of inner connections. A diagram showing multiple simultaneous inners is an illustrative snapshot of the merge policy, not a claim that every policy permits overlap.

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

Explicit time axes, schedulers, operator state, notifier ports, detailed higher-order execution traces, termination proofs and formal validation remain future work. The present grammar is a structural and protocol foundation, not a complete behavioral semantics.

Canonical worked expressions: [RxJS Blueprints](https://github.com/hansschenker/rxjs-blueprints).

*Created with the help of **ChatGPT (OpenAI GPT-6.2)**.*
