# Architecture

Memory Authority is a boundary between durable history and a model context window.

```text
source records
      │
      ▼
encrypted ledger ─── typed relationships
      │                       │
      └──── candidate retrieval
                         │
client identity + scope ─┤
                         ▼
             deterministic compiler
                         │
              support and budget gate
                         │
                         ▼
               fingerprinted packet
                         │
                         ▼
                    model client
```

The boundary matters because retrieval and authority are different jobs. Search can say that a record is similar to a question. It cannot establish that the record is original evidence, current, in scope, adequately supported, or the right version to place in a limited context window.

## Admission

The reference ledger admits a complete memory payload—title, body, source locator, and metadata—into an AES-256-GCM ciphertext. Record ID and scope are authenticated data. A purpose-separated HMAC binds the content and creates a blind lexical index.

Stable IDs are append-only. Reusing an existing ID is rejected; a changed fact must arrive as a new revision and may be linked to its predecessor.

## Authorization

Every operation names a client. A grant contains explicit scope patterns and independent write, link, and snapshot capabilities. The compiler intersects the client grant with the requested scope before it reads candidate ciphertext. Edges cannot connect memories across scopes.

The demo's `atlas-demo` client is granted `atlas/*`. A request for `nebula/private` stops before candidate formation and decrypts nothing.

## Candidate formation

The public compiler uses two deterministic lanes:

1. HMAC-blinded lexical overlap;
2. one-hop expansion through typed relationships.

The production authority adds keyed semantic vectors, entity matches, time ranges, exact identifiers, continuity, lineage neighborhoods, and behavioral-day topology. Those lanes still create candidates; none is allowed to declare the final context by itself.

## Selection

Each public candidate receives separate components for lexical coverage, graph support, evidence authority, recency, and status. Scores and reasons remain visible in `candidateAudit`.

Selection then applies rules that are easier to audit than a single similarity number:

- primary records beat near-duplicate generated summaries;
- retracted records are excluded;
- superseded records remain historical and receive a penalty;
- unsupported questions emit empty packets;
- the context budget is enforced before output;
- ties use stable memory IDs.

The production compiler adds duplicate-content and near-duplicate suppression, parent/derived lineage rules, per-day, per-channel, per-thread, per-type, and historical-era caps, and query-specific retrieval routes.

## Packet identity

The packet fingerprint binds the compiler version, client, scope, HMAC query identity, support status, budget, candidate count, selected evidence, candidate audit, and trace. The packet ID is derived from that fingerprint.

Compilation is deterministic over an existing ledger state. Encryption admission uses random nonces, but replay and snapshot restore operate over the already-admitted state and produce the same context packet.

## Snapshot restore

An encrypted snapshot contains the visible ledger rows, edges, and client grants in stable order. Its fingerprint covers the entire snapshot. Restore recomputes that fingerprint first and rejects any interior mutation. A successful restore recreates the authority and compiles the same packet.

The production snapshot is broader: it also binds semantic authority, vector hashes, relation and grant manifests, compiler artifacts, schema versions, and one repeatable-read database instant.

## Model interface

`authority/mcp-adapter.ts` exposes the compiler and snapshot contract as transport-neutral functions suitable for an MCP server. The transport does not rank or summarize. Production uses MCP for explicit follow-up operations and invokes the compiler automatically before inference so baseline memory use does not depend on a model deciding to call a tool.
