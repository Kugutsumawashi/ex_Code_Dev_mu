import type {Usage} from "@ex/contracts";
export interface ChatMessage{role:"system"|"user"|"assistant";content:string;}
export interface ProviderEnv{MODEL_PROVIDER?:string;MODEL_BASE_URL?:string;MODEL_NAME?:string;MODEL_API_KEY?:string;}
const estimate=(s:string)=>Math.max(1,Math.ceil(s.length/4));
export async function* streamCompletion(env:ProviderEnv,messages:ChatMessage[]):AsyncGenerator<string,Usage>{
 if((env.MODEL_PROVIDER??"mock")==="mock"){
  const last=[...messages].reverse().find(m=>m.role==="user")?.content??"";
  const text=`モック応答です。依頼「${last}」を受け取りました。\n\n初期版ではローカルファイルへの書き込みやコマンド実行は行わず、コード案とdiff案の提示までを行います。\n\n\`\`\`diff\n+ // proposed change (not applied)\n\`\`\``;
  for(const chunk of text.match(/.{1,24}/gs)??[]) yield chunk;
  const p=messages.reduce((a,m)=>a+estimate(m.content),0),c=estimate(text); return{prompt_tokens:p,completion_tokens:c,total_tokens:p+c,estimated:true};
 }
 if(!env.MODEL_BASE_URL||!env.MODEL_NAME||!env.MODEL_API_KEY) throw new Error("MODEL_BASE_URL, MODEL_NAME and MODEL_API_KEY secret are required for a real provider");
 const res=await fetch(`${env.MODEL_BASE_URL.replace(/\/$/,"")}/chat/completions`,{method:"POST",headers:{"content-type":"application/json",authorization:`Bearer ${env.MODEL_API_KEY}`},body:JSON.stringify({model:env.MODEL_NAME,messages,stream:true})});
 if(!res.ok||!res.body) throw new Error(`provider request failed: ${res.status}`);
 const reader=res.body.getReader(),dec=new TextDecoder(); let buf="",out="";
 for(;;){const{done,value}=await reader.read(); if(done)break; buf+=dec.decode(value,{stream:true}); const lines=buf.split("\n"); buf=lines.pop()??""; for(const line of lines){if(!line.startsWith("data:"))continue; const data=line.slice(5).trim(); if(data==="[DONE]")continue; try{const j=JSON.parse(data); const delta=j.choices?.[0]?.delta?.content??""; if(delta){out+=delta; yield delta;}}catch{/* ignore keepalive */}}}
 const p=messages.reduce((a,m)=>a+estimate(m.content),0),c=estimate(out); return{prompt_tokens:p,completion_tokens:c,total_tokens:p+c,estimated:true};
}
