// Pure guided-flow engine (no DOM). Answers are keyed by node id.
// choice node answer = option id; number node answer = finite number or 'unknown'.
// Number thresholds: branches tested in order; the `else` branch catches the rest.
// Boundary rule is explicit in data (e.g. lt:48 => 48 itself falls to `else`).

const TESTS = {
  lt: (v, t) => v < t,
  lte: (v, t) => v <= t,
  gt: (v, t) => v > t,
  gte: (v, t) => v >= t,
};

/** @returns {{bucket:string,next:string,label:string}|null} null = invalid / unanswered */
export function evaluate(node, answer) {
  if (answer === undefined || answer === null) return null;
  if (node.type === 'choice') {
    const o = node.options.find((x) => x.id === answer);
    return o ? { bucket: o.id, next: o.next, label: o.label } : null;
  }
  if (node.type === 'number') {
    if (answer === 'unknown') {
      return node.unknown ? { bucket: node.unknown.bucket, next: node.unknown.next, label: 'Unknown' } : null;
    }
    if (typeof answer !== 'number' || !Number.isFinite(answer)) return null;
    if (node.min !== undefined && answer < node.min) return null;
    if (node.max !== undefined && answer > node.max) return null;
    const label = `${answer} ${node.unit || ''}`.trim();
    for (const b of node.branches) {
      const key = Object.keys(TESTS).find((k) => k in b);
      if (TESTS[key](answer, b[key])) return { bucket: b.bucket, next: b.next, label };
    }
    return { bucket: node.else.bucket, next: node.else.next, label };
  }
  return null;
}

export function walk(flow, answers) {
  const path = [];
  const seen = new Set();
  let id = flow.start;
  while (id) {
    if (seen.has(id)) throw new Error(`Flow cycle at ${id}`);
    seen.add(id);
    const node = flow.nodes[id];
    if (!node) throw new Error(`Missing node ${id}`);
    if (node.type === 'outcome') return { path, currentId: null, outcomeId: id, outcome: node };
    const r = evaluate(node, answers[id]);
    if (!r) return { path, currentId: id, outcomeId: null, outcome: null };
    path.push({ nodeId: id, answer: answers[id], bucket: r.bucket, label: r.label });
    id = r.next;
  }
  throw new Error('Flow ended without outcome');
}

/** Set/change one answer; answers no longer on the resulting path are dropped. */
export function setAnswer(flow, answers, nodeId, value) {
  const node = flow.nodes[nodeId];
  if (!node || !evaluate(node, value)) throw new Error(`Invalid answer for ${nodeId}`);
  const next = { ...answers, [nodeId]: value };
  const { path } = walk(flow, next);
  const pruned = {};
  for (const p of path) pruned[p.nodeId] = next[p.nodeId];
  return pruned;
}

/** Questions answered "unsure" or "don't know". What a flow does next is the app's choice, unless the STG covers it (`covered`). */
export const unsureAnswers = (flow, path) => path.filter((p) => /unsure|unknown|not_available/.test(p.bucket) && !flow.nodes[p.nodeId].covered).map((p) => flow.nodes[p.nodeId].title);

/** Outcome blocks visible for this path. `when` = {nodeId: bucket | [buckets]} */
export function visibleBlocks(outcome, path) {
  return (outcome.blocks || []).filter((b) => {
    if (!b.when) return true;
    return Object.entries(b.when).every(([k, v]) => {
      const e = path.find((p) => p.nodeId === k);
      return e && (Array.isArray(v) ? v.includes(e.bucket) : e.bucket === v);
    });
  });
}

/** Structural problems (empty array = valid). */
export function validateFlow(flow) {
  const problems = [];
  const targets = (n) =>
    n.type === 'choice' ? n.options.map((o) => o.next)
    : n.type === 'number' ? [...n.branches.map((b) => b.next), n.else?.next, n.unknown?.next].filter(Boolean)
    : [];
  if (!flow.nodes[flow.start]) problems.push(`start ${flow.start} missing`);
  const reached = new Set();
  const visit = (id, stack) => {
    if (stack.includes(id)) { problems.push(`cycle via ${id}`); return; }
    if (!flow.nodes[id]) { problems.push(`dangling target ${id}`); return; }
    reached.add(id);
    for (const t of targets(flow.nodes[id])) visit(t, [...stack, id]);
  };
  if (flow.nodes[flow.start]) visit(flow.start, []);
  for (const id of Object.keys(flow.nodes)) if (!reached.has(id)) problems.push(`unreachable node ${id}`);
  for (const [id, n] of Object.entries(flow.nodes)) {
    if (n.type === 'choice') {
      const ids = n.options.map((o) => o.id);
      if (new Set(ids).size !== ids.length) problems.push(`duplicate option ids in ${id}`);
      if (!ids.some((x) => /unsure|unknown|not/.test(x))) problems.push(`${id}: no uncertain-finding route`);
    }
    if (n.type === 'number' && (!n.else || !n.unknown)) problems.push(`${id}: number node needs else + unknown`);
  }
  return problems;
}

/** Every outcome step carrying clinical text. */
export function outcomeSteps(outcome) {
  return (outcome.blocks || []).flatMap((b) => b.steps || []);
}
