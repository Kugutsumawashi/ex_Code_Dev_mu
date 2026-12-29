export const SCHEMA_VERSION = 1 as const;
export type Provenance = "user" | "system" | "model" | "external";
export interface TaskMandate { schema_version: typeof SCHEMA_VERSION; task_id: string; session_id: string; objective: string; max_sessions: number; budget_tokens: number; }
export type ActionKind = "read" | "propose" | "write" | "execute" | "external_send";
export interface ActionIntent { schema_version: typeof SCHEMA_VERSION; intent_id: string; session_id: string; kind: ActionKind; summary: string; provenance: Provenance; estimated_tokens?: number; }
export type SessionEvent =
 | { schema_version: typeof SCHEMA_VERSION; type: "user_message"; session_id: string; content: string }
 | { schema_version: typeof SCHEMA_VERSION; type: "assistant_delta"; session_id: string; content: string }
 | { schema_version: typeof SCHEMA_VERSION; type: "assistant_message"; session_id: string; content: string; usage: Usage }
 | { schema_version: typeof SCHEMA_VERSION; type: "done"; session_id: string };
export interface Usage { prompt_tokens: number; completion_tokens: number; total_tokens: number; estimated: boolean; }
export class ContractError extends Error {}
function record(v: unknown): Record<string, unknown> { if (!v || typeof v !== "object" || Array.isArray(v)) throw new ContractError("object required"); return v as Record<string, unknown>; }
function version(r: Record<string, unknown>) { if (r.schema_version !== SCHEMA_VERSION) throw new ContractError(`unsupported schema_version: ${String(r.schema_version)}`); }
function str(r: Record<string, unknown>, k: string): string { const v=r[k]; if (typeof v!=="string"||!v) throw new ContractError(`${k} required`); return v; }
function num(r: Record<string, unknown>, k: string): number { const v=r[k]; if (typeof v!=="number"||!Number.isFinite(v)||v<0) throw new ContractError(`${k} must be a non-negative number`); return v; }
export function parseTaskMandate(v: unknown): TaskMandate { const r=record(v); version(r); const max=num(r,"max_sessions"); if(!Number.isInteger(max)||max<1) throw new ContractError("max_sessions must be a positive integer"); return {schema_version:SCHEMA_VERSION,task_id:str(r,"task_id"),session_id:str(r,"session_id"),objective:str(r,"objective"),max_sessions:max,budget_tokens:num(r,"budget_tokens")}; }
export function parseActionIntent(v: unknown): ActionIntent { const r=record(v); version(r); const kinds=["read","propose","write","execute","external_send"]; if(!kinds.includes(String(r.kind))) throw new ContractError(`unsupported action kind: ${String(r.kind)}`); const prov=["user","system","model","external"]; if(!prov.includes(String(r.provenance))) throw new ContractError(`unsupported provenance: ${String(r.provenance)}`); return {schema_version:SCHEMA_VERSION,intent_id:str(r,"intent_id"),session_id:str(r,"session_id"),kind:r.kind as ActionKind,summary:str(r,"summary"),provenance:r.provenance as Provenance,...(r.estimated_tokens===undefined?{}:{estimated_tokens:num(r,"estimated_tokens")})}; }
