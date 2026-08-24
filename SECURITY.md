# Security

Please report a vulnerability privately through GitHub Security Advisories for this repository. Do not open a public issue containing exploit details, credentials, private corpus data, or a working cross-scope disclosure.

## Public demo boundary

The hosted demo contains synthetic records and a public synthetic encryption key. It is an executable reference surface, not a place to store private data. It has no write endpoint and does not persist submitted questions.

## Deployment checklist

- replace the synthetic key with a secret-managed 32-byte root key;
- bind client identity outside model-controlled input;
- use least-privilege scope and capability grants;
- keep snapshot and write tools away from ordinary model clients;
- add authenticated transport, request limits, and audit logging;
- validate persistent adapters against the frozen evaluation suite;
- rotate keys and compiler artifacts with explicit versions.
