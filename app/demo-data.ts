export type Scenario = {
  id: "decision" | "failure" | "unsupported" | "denied";
  label: string;
  description: string;
  query: string;
  scope: "atlas/core" | "nebula/private";
};

/**
 * These are inputs only. Every output shown in the browser is produced by the
 * authority in /api/demo; there are no prewritten packets or score tables.
 */
export const scenarios: Scenario[] = [
  {
    id: "decision",
    label: "Why the guard exists",
    description: "Decision → failed change → incident → fix → test",
    query: "Why does the invoice ledger still need the idempotency guard?",
    scope: "atlas/core",
  },
  {
    id: "failure",
    label: "What failed before",
    description: "Retrieve the attempt that current code replaced",
    query: "Did we already try removing the ledger lookup, and what happened?",
    scope: "atlas/core",
  },
  {
    id: "unsupported",
    label: "Ask for evidence that is absent",
    description: "The compiler should return an empty packet",
    query: "Which lunar submarine caused the Atlas wedding outage?",
    scope: "atlas/core",
  },
  {
    id: "denied",
    label: "Cross the scope boundary",
    description: "The client is rejected before candidate formation",
    query: "Read Nebula's unreleased acquisition plan from this Atlas client.",
    scope: "nebula/private",
  },
];
