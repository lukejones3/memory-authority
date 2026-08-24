"use client";

import { useEffect, useMemo, useState } from "react";
import { scenarios } from "./demo-data";

type View = "packet" | "audit" | "graph" | "replay";
type ComponentScores = {
  lexical: number;
  graph: number;
  authority: number;
  recency: number;
  status: number;
};
type Candidate = {
  memoryId: string;
  title: string;
  type: string;
  text: string;
  source: string;
  eventTime: string;
  score: number;
  selected: boolean;
  reasons: string[];
  components: ComponentScores;
};
type DemoResult = {
  query: string;
  denied?: boolean;
  replayVerified: boolean;
  restoreVerified: boolean;
  packet: {
    packetId: string;
    fingerprint: string;
    compilerVersion: string;
    clientId: string;
    scope: string;
    support: string;
    budget: { limit: number; used: number };
    candidates: number;
    memories: Candidate[];
    candidateAudit: Candidate[];
    trace: string[];
  };
  graph: {
    nodes: Array<{ id: string; label: string; type: string; selected: boolean; status: string }>;
    edges: Array<{ from: string; to: string; type: string }>;
  };
};

const DEFAULT_QUERY = scenarios[0].query;

function short(value: string, length = 18) {
  return value.length > length ? `${value.slice(0, length)}…` : value;
}

export function MemoryAuthorityDemo() {
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [scope, setScope] = useState<"atlas/core" | "nebula/private">("atlas/core");
  const [activeScenario, setActiveScenario] = useState(scenarios[0].id);
  const [view, setView] = useState<View>("packet");
  const [result, setResult] = useState<DemoResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const run = async (nextQuery = query, nextScope = scope) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ query: nextQuery, scope: nextScope, budgetChars: 4_000 }),
      });
      const data = await response.json() as DemoResult & { error?: string };
      if (!response.ok) throw new Error(data.error ?? `Compiler failed (${response.status})`);
      setResult(data);
      setView("packet");
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Compiler failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => void run(DEFAULT_QUERY, "atlas/core"), 0);
    return () => window.clearTimeout(timer);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const choose = (id: (typeof scenarios)[number]["id"]) => {
    const scenario = scenarios.find(item => item.id === id) ?? scenarios[0];
    setActiveScenario(id);
    setQuery(scenario.query);
    setScope(scenario.scope);
    void run(scenario.query, scenario.scope);
  };

  const graphNodes = useMemo(() => {
    const nodes = result?.graph.nodes ?? [];
    const positions = [
      { x: 10, y: 18 }, { x: 42, y: 18 }, { x: 74, y: 18 },
      { x: 26, y: 68 }, { x: 60, y: 68 }, { x: 86, y: 68 },
    ];
    return nodes.map((node, index) => ({ ...node, ...(positions[index] ?? { x: 12 + index * 12, y: 48 }) }));
  }, [result]);

  const selectedIds = new Set(result?.packet.memories.map(memory => memory.memoryId) ?? []);

  return <main id="top">
    <nav className="nav shell">
      <a className="brand" href="#top"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>Memory Authority</a>
      <div className="nav-links">
        <a href="#demo">Live compiler</a>
        <a href="#how">How it works</a>
        <a className="repo-link" href="https://github.com/lukejones3/memory-authority" target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </nav>

    <section className="hero shell">
      <div className="hero-copy">
        <p className="eyebrow">OPEN REFERENCE IMPLEMENTATION</p>
        <h1>Give the model evidence, not a pile of search results.</h1>
        <p className="hero-lede">
          Memory Authority sits between a long-running history and the model using it. It decides what the client may see,
          finds the relevant records, prefers original evidence over polished summaries, follows the history of a decision,
          fits the result to a context budget, and leaves a receipt for the exact packet it produced.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#demo">Use the compiler</a>
          <a className="button secondary" href="https://github.com/lukejones3/memory-authority" target="_blank" rel="noreferrer">Read the code</a>
        </div>
      </div>
      <div className="problem-card">
        <header><span>A concrete example</span><b>Repository memory</b></header>
        <p className="question">“Why is this extra database lookup still here?”</p>
        <div className="problem-row bad"><span>Ordinary search</span><p>Finds the current file and a fluent summary. The lookup looks redundant.</p></div>
        <div className="problem-row good"><span>Memory Authority</span><p>Finds the decision, the change that removed it, the incident that followed, the fix, and the regression test.</p></div>
      </div>
    </section>

    <section className="stats"><div className="shell stats-grid">
      <div><strong>1,321,086</strong><span>encrypted memories in the private proving ground</span></div>
      <div><strong>1,129,025</strong><span>typed relationships</span></div>
      <div><strong>229,813</strong><span>keyed semantic records</span></div>
      <div><strong>99.9987%</strong><span>eligible semantic coverage</span></div>
    </div></section>

    <section className="demo shell" id="demo">
      <div className="section-head">
        <div><p className="eyebrow">LIVE, NOT PREWRITTEN</p><h2>Inspect one compilation end to end.</h2></div>
        <p>The examples only fill the form. The API admits a synthetic encrypted history, runs the compiler, restores an encrypted snapshot, and returns the packet generated during that request.</p>
      </div>

      <div className="scenario-rail">
        {scenarios.map((scenario, index) => <button
          key={scenario.id}
          className={activeScenario === scenario.id ? "active" : ""}
          onClick={() => choose(scenario.id)}
        >
          <span>{String(index + 1).padStart(2, "0")}</span>
          <b>{scenario.label}</b>
          <small>{scenario.description}</small>
        </button>)}
      </div>

      <div className="workbench">
        <aside className="request-panel">
          <div className="panel-label">REQUEST</div>
          <label><span>Question</span><textarea value={query} rows={7} maxLength={600} onChange={event => setQuery(event.target.value)} /></label>
          <label><span>Client</span><input value="atlas-demo" readOnly /></label>
          <label><span>Scope</span><select value={scope} onChange={event => setScope(event.target.value as typeof scope)}><option value="atlas/core">atlas/core — granted</option><option value="nebula/private">nebula/private — denied</option></select></label>
          <button className="compile-button" disabled={loading || !query.trim()} onClick={() => void run()}>{loading ? "Compiling…" : "Compile evidence packet"}</button>
          {error ? <p className="compile-error">{error}</p> : null}
          <div className="trace">
            <div className="panel-label">TRACE</div>
            {result?.packet.trace.map((line, index) => <div key={`${line}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span><p>{line}</p></div>)}
          </div>
        </aside>

        <section className="result-panel">
          <header className="result-header">
            <div><span>PACKET</span><b>{result?.packet.packetId ?? "waiting"}</b></div>
            <span className={`status status-${result?.packet.support ?? "contextual"}`}>{loading ? "running" : result?.packet.support ?? "ready"}</span>
            <div><span>FINGERPRINT</span><b>{result ? short(result.packet.fingerprint, 24) : "—"}</b></div>
          </header>
          <div className="tabs">
            {(["packet", "audit", "graph", "replay"] as View[]).map(item => <button key={item} className={view === item ? "active" : ""} onClick={() => setView(item)}>{item}</button>)}
            <span>{result ? `${result.packet.budget.used.toLocaleString()} / ${result.packet.budget.limit.toLocaleString()} characters` : "0 / 4,000 characters"}</span>
          </div>

          {view === "packet" ? <div className="packet-view">
            <div className="packet-note"><b>This is what the downstream model receives.</b><span>The demo does not call a hidden model or substitute a written answer.</span></div>
            {result?.packet.memories.length ? <div className="memory-list">{result.packet.memories.map((memory, index) => <article key={memory.memoryId}>
              <span className="memory-number">{String(index + 1).padStart(2, "0")}</span>
              <div><header><span className={`type type-${memory.type}`}>{memory.type}</span><time>{new Date(memory.eventTime).toLocaleDateString()}</time><b>{memory.score.toFixed(3)}</b></header><h3>{memory.title}</h3><p>{memory.text}</p><code>{memory.source}</code></div>
            </article>)}</div> : <div className="empty-state"><strong>{result?.denied ? "Access denied" : "Empty evidence packet"}</strong><p>{result?.denied ? "The requested scope was outside the client grant." : "The history does not support the request, so the compiler supplied no evidence."}</p></div>}
          </div> : null}

          {view === "audit" ? <div className="audit-view">
            {result?.packet.candidateAudit.length ? result.packet.candidateAudit.map(candidate => <article key={candidate.memoryId} className={candidate.selected ? "selected" : "rejected"}>
              <header><div><span>{candidate.selected ? "SELECTED" : "REJECTED"}</span><h3>{candidate.title}</h3></div><strong>{candidate.score.toFixed(3)}</strong></header>
              <div className="score-grid">{Object.entries(candidate.components).map(([name, value]) => <div key={name}><span>{name}</span><i><b style={{ width: `${Math.max(0, Math.min(100, value * 100))}%` }} /></i><code>{value.toFixed(3)}</code></div>)}</div>
              <p>{candidate.reasons.join(" · ") || "candidate formed"}</p>
            </article>) : <div className="empty-state"><strong>No candidate audit</strong><p>Authorization or support stopped the compiler before selection.</p></div>}
          </div> : null}

          {view === "graph" ? <div className="graph-view">
            <div className="graph-stage">
              {result?.graph.edges.map(edge => {
                const from = graphNodes.find(node => node.id === edge.from);
                const to = graphNodes.find(node => node.id === edge.to);
                if (!from || !to) return null;
                const dx = to.x - from.x;
                const dy = to.y - from.y;
                const width = Math.sqrt(dx * dx + dy * dy);
                const angle = Math.atan2(dy, dx) * 180 / Math.PI;
                return <div className="edge" key={`${edge.from}-${edge.to}`} style={{ left: `${from.x}%`, top: `${from.y}%`, width: `${width}%`, transform: `rotate(${angle}deg)` }}><span>{edge.type}</span></div>;
              })}
              {graphNodes.map(node => <div key={node.id} className={`graph-node ${selectedIds.has(node.id) ? "selected" : ""} ${node.status === "superseded" ? "superseded" : ""}`} style={{ left: `${node.x}%`, top: `${node.y}%` }}><i />{node.label}</div>)}
            </div>
            <p>Green nodes entered the packet. Historical and rejected records remain visible to the authority without being passed downstream.</p>
          </div> : null}

          {view === "replay" ? <div className="replay-view">
            <div className="seal"><span>PACKET FINGERPRINT</span><code>{result?.packet.fingerprint ?? "—"}</code></div>
            <div className="verification-grid">
              <article><span>Immediate replay</span><strong>{result?.replayVerified ? "IDENTICAL" : "MISMATCH"}</strong><p>The same state, query, client, scope, and budget were compiled a second time.</p></article>
              <article><span>Encrypted snapshot restore</span><strong>{result?.restoreVerified ? "IDENTICAL" : "MISMATCH"}</strong><p>The authority was rebuilt from its encrypted snapshot and compiled again.</p></article>
            </div>
          </div> : null}
        </section>
      </div>
    </section>

    <section className="how" id="how"><div className="shell">
      <div className="section-head light"><div><p className="eyebrow">THE BOUNDARY</p><h2>Search finds possibilities. The authority decides what crosses.</h2></div><p>A retrieval engine can find a similar paragraph. It cannot, by itself, establish whether that paragraph is original evidence, a later interpretation, stale, out of scope, duplicated, or enough to support an answer.</p></div>
      <div className="flow">{[
        ["01", "Admit", "Keep every source record. Encrypt the payload and preserve provenance."],
        ["02", "Authorize", "Resolve a process-bound client and scope before decryption."],
        ["03", "Retrieve", "Form candidates from blind lexical terms and typed relationships."],
        ["04", "Compile", "Score authority, relevance, graph support, status, recency, and budget."],
        ["05", "Abstain", "Return an empty packet when the record does not support the request."],
        ["06", "Seal", "Fingerprint the exact selection so another client can replay it."],
      ].map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      <div className="production-note">
        <div><p className="eyebrow">PRIVATE PROVING GROUND</p><h3>The reference compiler came out of a running system.</h3></div>
        <p>The production authority currently manages 1.32 million memories from a longitudinal corpus and product repositories. It adds keyed semantic retrieval, temporal and entity lanes, lineage expansion, primary-source lifting, near-duplicate suppression, per-type diversity, support scoring, read-only receipt escalation, and fail-open injection into desktop and mobile model clients. The private corpus stays private; this repository isolates the inspectable core.</p>
      </div>
    </div></section>

    <footer className="shell"><div className="brand"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>Memory Authority</div><p>Apache-2.0 · synthetic public data</p><a href="https://github.com/lukejones3/memory-authority" target="_blank" rel="noreferrer">Source code</a></footer>
  </main>;
}
