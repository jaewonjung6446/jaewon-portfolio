// node mm.mjs DIAGDIR  — diagrams/*.mmd 를 mermaid@11(CDN)로 SVG 로 굳힌다
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const dir = process.argv[2]; const only = process.argv[3];
const port = 9700 + Math.floor(Math.random()*90);
const ch = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new',`--remote-debugging-port=${port}`,`--user-data-dir=${process.env.TEMP||'/tmp'}/mmd_prof_${port}`,'--allow-file-access-from-files','--hide-scrollbars','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); let L;
for(let i=0;i<50;i++){try{L=await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();break}catch{await sleep(200)}}
const ws=new WebSocket(L.find(t=>t.type==='page').webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
let id=0; const P={}; ws.onmessage=e=>{const m=JSON.parse(e.data); if(m.id&&P[m.id]){P[m.id](m);delete P[m.id]}};
const send=(method,params={})=>new Promise(r=>{const i=++id;P[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ev=async x=>{const r=await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true}); if(r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0,800)); return r.result?.result?.value;};
await send('Emulation.setDeviceMetricsOverride',{width:1400,height:900,deviceScaleFactor:1,mobile:false});
await send('Page.navigate',{url:new URL('./render.html', import.meta.url).href});
for(let i=0;i<100;i++){ if(await ev('window.ready===true')) break; await sleep(200); }
const cls = fs.readFileSync(path.join(dir,'_classes.txt'),'utf8');
for (const f of fs.readdirSync(dir).filter(f=>f.endsWith('.mmd'))) {
  const name=f.replace('.mmd',''); if(only && !name.startsWith(only)) continue;
  const src=fs.readFileSync(path.join(dir,f),'utf8').trimEnd()+'\n'+cls+'  linkStyle default stroke-width:2.4px\n';
  const sid='mm-'+name.replace(/_/g,'-');
  try { const svg=await ev(`renderOne(${JSON.stringify(sid)}, ${JSON.stringify(src)})`); fs.writeFileSync(path.join(dir,name+'.svg'),svg); const m=svg.match(/max-width: ([\d.]+)px/); console.log(name,'ok',m&&m[1]); }
  catch(e){ console.log(name,'FAIL',e.message.slice(0,500)); }
}
ws.close(); ch.kill(); process.exit(0);
