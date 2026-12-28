"use client";

import { useEffect, useRef, useState } from "react";
import type { ContextPacket } from "../authority/types";

const examples = [
  ["Billing", "Can we remove the duplicate invoice check?"],
  ["Missing records", "Who designed our logo?"],
  ["Private files", "Read the acquisition plan."],
];
type Result = {packet:ContextPacket; denied?:boolean; query:string; replayVerified:boolean; restoreVerified:boolean};
const labels: Record<string,string> = {
  mem_decision_017:"The billing team requires a check for repeat payments.",
  mem_refactor_044:"An engineer removes the check to save a database lookup.",
  mem_incident_004:"A retry charges 18 accounts twice.",
  mem_fix_051:"The team restores the check and makes duplicate entries impossible in the database.",
  mem_test_008:"The test sends the same payment 20 times. Only one goes through.",
};
export function MemoryAuthorityDemo(){
  const [index,choose]=useState(0);
  const [input,edit]=useState(examples[0][1]);
  const [size,budget]=useState(4000);
  const [result,show]=useState<Result|null>(null);
  const [error,fail]=useState(false);
  const request=useRef(0);
  async function run(q:string,idx:number,n:number){
    const id=++request.current;
    show(null);fail(false);
    try{
      const r=await fetch("/api/demo",{method:"POST",headers:{"content-type":"application/json"},
        body:JSON.stringify({query:q,scope:idx===2?"nebula/private":"atlas/core",budgetChars:n})});
      if(!r.ok)throw Error();
      const data=await r.json();
      if(id===request.current)show(data);
    }catch{if(id===request.current)fail(true)}
  }
  useEffect(()=>{void run(examples[0][1],0,4000)},[]);
  const p=result?.packet;
  const records=[...(p?.memories||[])].sort((a,b)=>a.eventTime.localeCompare(b.eventTime));
  const incident=records.some(r=>r.memoryId==="mem_incident_004");
  const example=result?.query===examples[0][1];
  return <>
    <header><a href="https://luke-jones.ljjones31.chatgpt.site/">Luke Jones</a><nav><a href="https://github.com/lukejones3/memory-authority">GitHub</a><a href="https://luke-jones.ljjones31.chatgpt.site/">All projects</a></nav></header>
    <main><div className="eyebrow"><span className="mark"/>Memory Authority</div>
    <h1>What should an AI remember?</h1>
    <p className="intro">An engineer wants to remove one line of billing code. See which records an AI would get before it gives advice.</p>
    <section className="desk"><div className="ask">
      <h2>Try a question</h2>
      <div className="choices">{examples.map(([label,q],i)=><button key={i} aria-pressed={i===index} onClick={()=>{choose(i);edit(q);void run(q,i,size)}}>{label}</button>)}</div>
      <form onSubmit={e=>{e.preventDefault();if(input.trim())void run(input,index,size)}}>
        <label htmlFor="q">{index===2?"Restricted folder":"Fictional company files"}</label>
        <textarea id="q" value={input} rows={3} maxLength={600} onChange={e=>edit(e.target.value)} required/>
        <button className="primary" disabled={!input.trim()}>Find evidence</button>
        <details><summary>Adjust how much fits</summary>
        <label htmlFor="limit">Room for {size.toLocaleString("en-US")} characters</label>
        <input id="limit" type="range" min="700" max="8000" step="100" value={size} onChange={e=>budget(Number(e.target.value))}/>
        <small>Run the search again to compare.</small></details>
      </form>
      <p className="note">This demo searches six fictional billing records. It sends your question to the demo server. Please leave out personal information.</p>
    </div>
    <div className="results" aria-live="polite">
    {!result||!p?<p>{error?"The search failed. Try Find evidence again.":"Checking the records…"}</p>:<>
      <div className="eyebrow">{result.denied?"Access denied":records.length+" of 6 records selected"}</div>
      <h2>{result.denied?"That folder is off limits.":!records.length?"No supporting records.":example&&incident?"Keep the check. We tried removing it.":"Here’s what the search found."}</h2>
      <p>{result.denied?"The demo account can only read billing files. Access was checked before opening anything.":!records.length?"The AI would get an empty result. Try the billing example to see what the files cover.":example&&incident?"18 accounts were charged twice. Open any step below to see the original record.":"These are the records an AI would receive. Check whether they actually answer your question."}</p>
      {records.map(m=><details key={m.memoryId} className={"record "+m.type}><summary><span>{m.eventTime.slice(5,10).replace("-","/")} · {m.type}</span>{labels[m.memoryId]||m.title}</summary><p>{m.text}</p><code>{m.source}</code></details>)}
      {p.candidateAudit.some(x=>x.memoryId==="mem_summary_012"&&!x.selected)&&<p className="why">A later summary was left out. The original records tell us more.</p>}
      <details><summary>See what the AI would receive</summary><small>No AI call is made. The explanation above is a walkthrough of the sample records.</small><pre>{JSON.stringify(p.memories,null,2)}</pre></details>
      <details><summary>Search details and replay checks</summary><pre>{JSON.stringify(result,null,2)}</pre></details>
    </>}
    </div></section>
    <footer>Built by Luke Jones with TypeScript and Node.js. <a href="https://github.com/lukejones3/memory-authority/blob/main/docs/EVALUATION.md">How I test it</a></footer>
    </main></>
}
