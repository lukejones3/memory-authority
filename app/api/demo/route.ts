import { MemoryAuthority } from "../../../authority/authority";
import { ATLAS_KEY, atlasEdges, atlasMemories, createAtlasAuthority } from "../../../authority/atlas";
import type { ContextPacket } from "../../../authority/types";

export const dynamic = "force-dynamic";

type DemoRequest = { query?: unknown; scope?: unknown; budgetChars?: unknown };

const commonHeaders = {
  "cache-control": "no-store",
  "content-security-policy": "default-src 'none'; frame-ancestors 'none'",
  "referrer-policy": "no-referrer",
  "x-content-type-options": "nosniff",
};

function graph(packet: ContextPacket) {
  const selected = new Set(packet.memories.map(memory => memory.memoryId));
  const nodes = atlasMemories
    .filter(memory => memory.scope === packet.scope)
    .map(memory => ({
      id: memory.id,
      label: memory.title,
      type: memory.type,
      selected: selected.has(memory.id),
      status: memory.status ?? "active",
    }));
  const nodeIds = new Set(nodes.map(node => node.id));
  const edges = atlasEdges
    .filter(edge => nodeIds.has(edge.source) && nodeIds.has(edge.target))
    .map(edge => ({ from: edge.source, to: edge.target, type: edge.type }));
  return { nodes, edges };
}

function response(packet: ContextPacket, query: string, replayVerified: boolean, restoreVerified: boolean) {
  return {
    query,
    packet,
    replayVerified,
    restoreVerified,
    graph: graph(packet),
  };
}

export async function POST(request: Request) {
  let body: DemoRequest;
  try {
    body = await request.json() as DemoRequest;
  } catch {
    return Response.json({ error: "Request body must be JSON." }, { status: 400, headers: commonHeaders });
  }

  const query = typeof body.query === "string" ? body.query.trim().slice(0, 600) : "";
  if (!query) {
    return Response.json({ error: "Enter a memory question." }, { status: 400, headers: commonHeaders });
  }

  const scope = body.scope === "nebula/private" ? "nebula/private" : "atlas/core";
  const requestedBudget = typeof body.budgetChars === "number" ? body.budgetChars : 4_000;
  const budgetChars = Math.max(700, Math.min(8_000, Math.round(requestedBudget)));
  const authority = createAtlasAuthority();

  try {
    const packet = authority.compile(query, "atlas-demo", scope, budgetChars);
    const replay = authority.compile(query, "atlas-demo", scope, budgetChars);
    const restored = MemoryAuthority.restore(ATLAS_KEY, authority.snapshot("atlas-demo"));
    const afterRestore = restored.compile(query, "atlas-demo", scope, budgetChars);
    return Response.json(response(
      packet,
      query,
      replay.fingerprint === packet.fingerprint,
      afterRestore.fingerprint === packet.fingerprint,
    ), { headers: commonHeaders });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Access denied";
    if (/not granted scope/.test(message)) {
      return Response.json({
        query,
        denied: true,
        packet: {
          packetId: "no-packet-issued",
          fingerprint: "denied-before-retrieval",
          compilerVersion: "memory-authority-1.0.0",
          clientId: "atlas-demo",
          scope,
          queryHash: "not-computed",
          support: "denied",
          budget: { limit: budgetChars, used: 0 },
          candidates: 0,
          memories: [],
          candidateAudit: [],
          trace: [
            "explicit client identity received",
            "requested scope is outside the client grant",
            "candidate formation was not started",
            "zero evidence decrypted",
          ],
        },
        replayVerified: true,
        restoreVerified: true,
        graph: {
          nodes: [
            { id: "atlas-demo", label: "atlas-demo", type: "client", selected: true, status: "active" },
            { id: "nebula/private", label: "nebula/private", type: "denied", selected: false, status: "denied" },
          ],
          edges: [{ from: "atlas-demo", to: "nebula/private", type: "DENIED" }],
        },
      }, { headers: commonHeaders });
    }
    return Response.json({ error: "The compiler could not complete this request." }, {
      status: 500,
      headers: commonHeaders,
    });
  }
}
