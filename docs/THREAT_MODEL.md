# Threat model

## Protected by the reference implementation

- plaintext title, body, source locator, and user metadata at rest;
- accidental cross-client and cross-scope disclosure;
- record substitution through reused stable IDs;
- ciphertext modification through AES-GCM authentication;
- interior snapshot modification through full-snapshot fingerprint verification;
- silent promotion of a derived summary over represented primary evidence;
- unsupported history being supplied as if it were evidence.

## Security boundaries

### Client identity

Every operation requires a named client grant. Missing identities fail closed. A deployment should bind this identity at its trusted process or gateway; accepting a privileged `clientId` directly from model output would defeat the boundary.

### Scope before plaintext

The compiler checks the requested scope before it forms candidates. Links cannot cross scopes. Write, link, and snapshot rights are distinct.

### Encrypted payload

AES-256-GCM protects the complete memory payload. The memory ID and scope are additional authenticated data. Purpose-separated HMACs provide content identity and blind lexical terms.

The database can still observe equality and frequency among blind terms. Record IDs, scope labels, event times, types, status, payload size, and graph topology are metadata in the reference design.

### Evidence authority

A generated or transformed record remains derived. It does not become primary merely because it is fluent or similar to the query. Current and superseded states remain explicit.

### Packet and snapshot integrity

Context packets bind their inputs and selection into a fingerprint. Snapshots bind every included ciphertext row, relation, grant, and compiler version. Restore verifies the snapshot before loading it.

## Outside the boundary

- plaintext after an authorized client receives its packet;
- a compromised application process holding the root key;
- plaintext source archives stored outside Memory Authority;
- deterministic model reasoning or deterministic prose;
- semantic similarity as proof of a fact;
- automatic trust in model-generated memories;
- denial-of-service protection for the small public demo.

See [SECURITY.md](../SECURITY.md) for reporting instructions and the public-demo deployment boundary.
