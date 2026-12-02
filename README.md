# RxJS Visual Grammar

**Understand the machine before learning the operators.**

A foundational visual language for RxJS, developed for *RxJS – Do not fear the Algebra*.

**Version 0.1 — foundational teaching vocabulary and composition conventions.** This is a grammar proposal, not yet a complete formal grammar or operational semantics.

[Explore the Visual Grammar website](https://netxpert.ch/rxjs-visual-grammar/) · [Specification](SPECIFICATION.md) · [Contributors](CONTRIBUTORS.md)

**A visual language for describing and understanding reactive dataflows.**

The blueprints are not merely illustrations of individual operators. They use reusable visual symbols, composition rules and well-defined meanings to describe the RxJS Machinery. Every arrow, label and enclosing box has a semantic purpose.

### 1. Visual vocabulary — the building blocks

The elementary signal-flow structures form the vocabulary of our visual language.

![Elementary signal-flow structures](docs/public/diagrams/visual-vocabulary.svg)

| Symbolic structure | Role | Topology | Meaning |
| --- | --- | --- | --- |
| `[0] →` | Source | 0:1 | Originate the flow |
| `→ [f] →` | Transformer | 1:1 | Modify the flow |
| `N inputs → [C] →` | Combinator | N:1 | Combine flows |
| `→ [D] → N outputs` | Distributor | 1:N | Distribute the flow |
| `→ […]` | Sink | 1:0 | Consume the flow |

These are elementary connection topologies, not counts of emitted values. The Source has no incoming Observable connection in the depicted topology; the Sink has no outgoing Observable connection. Transformers, Combinators and Distributors are Flow Modulators.

### Combinator family — fixed and flexible dataflows

![Static and Dynamic Combinators](docs/public/diagrams/static-dynamic-combinators.svg)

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

[Explore the four dynamic combination policies](docs/grammar/combinators.md).

### 2. Visual syntax — the composition rules

The grammar determines how the building blocks can be connected into valid, type-compatible dataflow descriptions.

![Source, composed pipeline and sink](docs/public/diagrams/visual-syntax.svg)

The enclosing box expresses operator composition through `pipe(...)`; it is not an additional runtime operator. A connection must respect the roles and types of its endpoints. Branches and convergences express the topology of the dataflow.

This structural expression describes the intended flow. Subscription establishes the runtime connections.

### 3. Visual semantics — the meaning of the symbols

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

![Source–Sink communication protocol](docs/public/diagrams/source-sink-duality.svg)

The arrows show the communication protocol and subscription ownership, not a guarantee that every signal is forwarded unchanged. Explicit unsubscription initiates teardown; it does not emit a downstream completion signal. Sharing introduces an ownership boundary.

### 4. Visual expressions — the Blueprints

Each blueprint is a visual expression constructed using the same grammar.

| Blueprint | Expresses |
| --- | --- |
| [Source–Sink Duality](https://github.com/hansschenker/rxjs-blueprints/blob/main/blueprints/00-source-sink-duality.svg) | Communication protocol |
| [Description](https://github.com/hansschenker/rxjs-blueprints/blob/main/blueprints/01-description.svg) | Composition before subscription |
| [Private Execution (Unicast)](https://github.com/hansschenker/rxjs-blueprints/blob/main/blueprints/02-private-execution.svg) | Independent executions |
| [Shared Execution (Multicast)](https://github.com/hansschenker/rxjs-blueprints/blob/main/blueprints/03-shared-execution.svg) | One shared upstream execution |
| [Private Cancellation](https://github.com/hansschenker/rxjs-blueprints/blob/main/blueprints/04-private-stop-execution.svg) | Teardown of an owned execution |
| [Shared Cancellation](https://github.com/hansschenker/rxjs-blueprints/blob/main/blueprints/05-shared-stop-execution.svg) | Connection ownership at a sharing boundary |

### 5. The relationship to RxJS Algebra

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

### Design principles

- **Visual simplicity** — show only what contributes to understanding.
- **Semantic precision** — every symbol and arrow has a defined meaning.
- **Consistent visual vocabulary** — reuse the same symbols and layout across blueprints.

Understand the machinery before learning the operators.

## Three complementary projects

| Project | Responsibility |
| --- | --- |
| [RxJS Visual Grammar](https://github.com/hansschenker/rxjs-visual-grammar) | Define the symbols, syntax and meaning |
| [RxJS Blueprints](https://github.com/hansschenker/rxjs-blueprints) | Apply the grammar in worked visual expressions |
| [RxJS – Do not fear the Algebra](https://github.com/hansschenker/rxjs-do-not-fear-the-algebra) | Teach the compositional and mathematical foundations |

The [original grammar proposal](https://github.com/hansschenker/rxjs-blueprints/blob/46a10b551254d04b5ebfcaeec0f3a324ab0b2dae/README.md#rxjs-visual-grammar) remains preserved in RxJS Blueprints. Its six canonical lifecycle SVGs remain there. The Source–Sink protocol SVG here is a snapshot of that project's original file, alongside grammar-specific diagrams.

## Develop and publish

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The VitePress site builds to `docs/.vitepress/dist` with base `/rxjs-visual-grammar/`. The user-site workflow in [hansschenker.github.io](https://github.com/hansschenker/hansschenker.github.io) publishes it under the portfolio domain. Dispatch or rebuild that workflow after changes to this repository.

**The domain can change. The RxJS machine stays the same.**

---

*Created with the help of **ChatGPT (OpenAI GPT-6.2)**.*
