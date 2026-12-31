// The case being worked through in a guided flow. Memory only: never stored, sent or named.
// Each step is what was on screen, so Back can return to the question before.
import { EXPIRY_MS } from './patient.js';

let current = null; // {id, flowId, topicId, steps: [{answers, editing}], at, used}
let made = 0;
const started = (c) => c.steps.length > 1;
const expired = (now) => current && now - current.used > EXPIRY_MS;

export function newCase(flow, now = Date.now()) {
  // The time in the id keeps it different from cases before a reload, which browser history still names.
  current = { id: `${now}-${made++}`, flowId: flow.id, topicId: flow.topic, steps: [{ answers: {}, editing: null }], at: 0, used: now };
  return current;
}

/** The case for this flow. A new one if there is none, or the last one has not been used for 15 minutes. */
export function openCase(flow, now = Date.now()) {
  const lapsed = caseLapsed(now) && current.flowId === flow.id;
  if (!current || current.flowId !== flow.id || expired(now)) newCase(flow, now);
  return { kase: current, lapsed };
}

export const step = () => current.steps[current.at];

/** Shows something new: a later step, or in place of the one on screen. Steps ahead of it are dropped. */
export function addStep(next, { replace = false, now = Date.now() } = {}) {
  if (!replace) current.at += 1;
  current.steps = [...current.steps.slice(0, current.at), next];
  current.used = now;
}

/** Goes to a step named in browser history. False when it belongs to another case. */
export function goToStep(mark, now = Date.now()) {
  if (!current || !mark || mark.id !== current.id || !current.steps[mark.at] || expired(now)) return false;
  current.at = mark.at;
  current.used = now;
  return true;
}

/** True when answers have been left unused for 15 minutes. */
export const caseLapsed = (now = Date.now()) => Boolean(expired(now) && started(current));

/** Counts as use. False, and nothing changes, when the case has already lapsed. */
export function touchCase(now = Date.now()) {
  if (!current) return true;
  if (caseLapsed(now)) return false;
  current.used = now;
  return true;
}

/** Leaving the topic ends its case, so its answers can never be shown for the next patient. */
export function leaveTopic(topicId) { if (current && current.topicId !== topicId) current = null; }
