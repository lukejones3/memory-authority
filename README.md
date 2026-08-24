# Memory Authority

Memory Authority decides what evidence an AI agent receives before it answers.

Long-running agents collect conversations, code changes, decisions, and summaries. Search can find related text, but it does not reliably distinguish original evidence from a later summary, current information from outdated information, or records the requesting client is allowed to see.

Memory Authority handles that selection outside the model.

Suppose an agent asks why a database guard still exists. The current code makes it look unnecessary, but an earlier attempt to remove it caused a production failure. Memory Authority connects the original change, failure, restoration, and regression test, then gives that evidence to the model as a small packet.

## Live demo

[Open the live compiler](https://memory-authority.ljjones31.chatgpt.site)

The demo uses a small synthetic repository history and runs the real compiler. You can inspect:

- which records were selected and rejected
- why each decision was made
- how the records are connected
- the final packet and its fingerprint
- unsupported questions and denied access requests

## What it does

During a request, Memory Authority:

1. verifies the client and requested scope
2. finds relevant encrypted records and follows typed relationships
3. favors original evidence over generated summaries
4. accounts for records that have been replaced or withdrawn
5. returns an empty packet when the available evidence does not support the question
6. fits the selected evidence to a context budget and fingerprints the result

The same stored state and request produce the same ordered records and fingerprint. The model may answer differently, but the evidence it received can be inspected and replayed.

## Where it came from

This public repository is a smaller, inspectable version of a private system used across desktop and mobile model clients. As of August 24, 2026, that system contains:

| | Records |
| --- | ---: |
| Encrypted memories | 1,321,086 |
| Active memories | 1,315,027 |
| Canonical source events | 1,176,109 |
| Typed graph edges | 1,129,025 |
| Keyed semantic records | 229,813 |
| Eligible semantic coverage | 99.9987% |
| Compiled context packets | 1,427 |

It includes the core selection logic, encrypted ledger, relationship graph, snapshots, command-line interface, API, web demo, database schema, tests, and MCP adapter. The private corpus and larger retrieval system are kept separate.

## Run it

```bash
npm install
npm run dev
```

You can also query the compiler directly:

```bash
npm run authority:query -- "Why does the invoice ledger need the idempotency guard?"
```

Run the checks:

```bash
npm run lint
npm run test:authority
npm test
```

More detail is available in [Architecture](docs/ARCHITECTURE.md), [Threat model](docs/THREAT_MODEL.md), [Evaluation](docs/EVALUATION.md), and [Install](docs/INSTALL.md).

Apache-2.0.
