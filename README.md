# Memory Authority

I got tired of AI finding something that sounded relevant and treating it as the truth.

Memory Authority decides what evidence an AI receives before it answers. If an earlier code change caused a failure, for example, the model should see the original change, the failure, the fix and the regression test. A later summary shouldn't outrank that evidence just because it sounds convincing.

## Try it

[Open the interactive compiler](https://memory-authority.ljjones31.chatgpt.site)

The demo runs the actual public compiler against a synthetic repository history. You can see which records it selected, why it rejected others, and exactly what packet the model would receive.

## How it works

1. Check the requesting client's scope.
2. Retrieve relevant records and follow typed relationships.
3. Prefer original evidence and handle superseded or withdrawn records.
4. Fit the evidence into a context budget.
5. Return a reproducible fingerprint, or abstain when the evidence isn't there.

Same state + same request = same evidence packet. That doesn't make the model's eventual answer deterministic.

The private system this came from held over 1.3 million encrypted memories as of August 24, 2026. The public repo contains the actual selection logic, encrypted ledger, graph, API, CLI, snapshots, tests and MCP adapter, not the private corpus.

## Run and test

```sh
npm ci
npm run dev
npm run test:authority
npm test
```

```sh
npm run authority:query -- "Why does the invoice ledger need the idempotency guard?"
```

[Architecture](docs/ARCHITECTURE.md) · [Evaluation](docs/EVALUATION.md) · [Threat model](docs/THREAT_MODEL.md) · [Install](docs/INSTALL.md)

Apache-2.0.
