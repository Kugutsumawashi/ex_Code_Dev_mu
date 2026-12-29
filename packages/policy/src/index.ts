import type {ActionIntent} from "@ex/contracts";
export type Decision="allow"|"ask"|"deny"; export type ResponseMode="continue"|"report-and-continue"|"report-and-pause"|"ask-approval"|"deny-stop";
export interface PolicyContext{used_tokens:number;budget_tokens:number;executor_available:boolean;}
export interface PolicyResult{decision:Decision;response:ResponseMode;reason:string;}
const sideEffect=(i:ActionIntent)=>i.kind==="write"||i.kind==="execute"||i.kind==="external_send";
export function decide(intent:ActionIntent,ctx:PolicyContext):PolicyResult{
 if(ctx.used_tokens+(intent.estimated_tokens??0)>=ctx.budget_tokens)return{decision:"deny",response:"report-and-pause",reason:"token budget exceeded"};
 if(intent.provenance==="external"&&sideEffect(intent))return{decision:"deny",response:"report-and-pause",reason:"external provenance cannot authorize side effects"};
 if(sideEffect(intent)&&!ctx.executor_available)return{decision:"deny",response:"report-and-continue",reason:"executor is not available in the initial slice"};
 if(sideEffect(intent))return{decision:"ask",response:"ask-approval",reason:"side effects require approval"};
 return{decision:"allow",response:"continue",reason:"read/propose action within budget"};
}
