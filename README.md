# Memory Authority

[Try the billing example](https://memory-authority.ljjones31.chatgpt.site/) · [More projects by Luke Jones](https://luke-jones.ljjones31.chatgpt.site/)

An engineer spots a database check that looks unnecessary. Should they delete it?

The last time someone did, 18 customers got charged twice. I built Memory Authority so an AI working on that code could find the incident, the fix and the test before suggesting the same edit.

## Give it a minute

Open **Billing** and expand the records. Try **Missing records** to see a search come up empty. Then try **Private files** to see what happens when the application lacks permission.

The billing story is fictional. The TypeScript code that chooses which records to share is running on each request. You can inspect the exact results without an AI account.

## Inside the project

- [The selection code](authority/authority.ts) checks access, ranks original records and fits them into the space available.
- [The sample history](authority/atlas.ts) connects a decision to the change, incident, repair and test.
- [The tests](authority/authority.test.ts) check which records get through and whether the same search gives the same evidence.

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
