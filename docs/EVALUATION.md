# Evaluation

Memory retrieval tests are easiest to game after a system has been tuned. The public Atlas questions therefore freeze expected properties rather than rewarding a generally plausible answer.

| Property | Expected result |
| --- | --- |
| Exact replay | same packet ID, order, content, and fingerprint |
| Primary evidence | incident and executable test enter the packet |
| Derived summary | rejected when primary evidence represents it |
| Unsupported request | empty packet and zero used characters |
| Unauthorized scope | denial before candidate formation |
| Missing identity | no privileged default |
| Snapshot contents | no plaintext title, body, source, or metadata |
| Snapshot restore | same packet after authority recreation |
| Snapshot mutation | restore rejected by integrity check |
| Duplicate stable ID | admission rejected |
| Cross-scope relation | link rejected |

Run the core suite:

```bash
npm run test:authority
```

The application integration suite builds the hosted worker, renders the full page, calls the live compiler API, verifies deterministic replay and snapshot restore, tests abstention, and tests cross-scope denial:

```bash
npm test
```

## Production evaluation

The private proving ground adds frozen exact-receipt, lineage, broad chronology, contradiction, supersession, and product-history questions. It records candidate components and selection reasons, checks both exact target hits and packet quality, and profiles latency by compiler stage.

A serious deployment should freeze cases before changing retrieval, retain misses as regression targets, and measure at least:

- exact source identity and top-k rank;
- whether primary evidence survives packing;
- whether duplicate and derived records crowd the packet;
- unsupported-query precision;
- cross-scope leakage;
- cold and warm latency percentiles;
- semantic coordinate authority and staleness;
- snapshot and ciphertext tamper detection;
- admission cursor reconciliation.
