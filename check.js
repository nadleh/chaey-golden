const {chromium,devices}=require('playwright');const fs=require('fs');
const B='https://nadleh.github.io/chaey-golden/';
(async()=>{fs.mkdirSync('out',{recursive:true});
const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 14'],defaultBrowserType:undefined,locale:'en-US',timezoneId:'America/Chicago'});
const p=await c.newPage();const seen={},pages=[],q=['austin-houston.html'],done=new Set();
while(q.length){const u=q.shift();if(done.has(u))continue;done.add(u);
 const r=await p.goto(B+u,{waitUntil:'load',timeout:45000});
 const x=await p.evaluate(()=>({l:[...document.querySelectorAll('a[href]')].map(a=>[a.href.baseVal!==undefined?new URL(a.href.baseVal,location).href:a.href,a.textContent.trim().slice(0,40)]),bad:[...document.images].filter(i=>i.complete&&!i.naturalWidth&&i.offsetParent).map(i=>i.src)}));
 pages.push({u,status:r.status(),bad:x.bad});
 for(const[h,t]of x.l){const n=h.split('#')[0];if(n.startsWith(B)){const s=n.slice(B.length);if(s.startsWith('austin-houston')&&/html$/.test(s))q.push(s)}else (seen[h]=seen[h]||[]).push(u+': '+t)}}
const res=[];let i=0;
await Promise.all(Object.keys(seen).map(async h=>{if(!/^http/.test(h)){res.push({h,skip:1});return}
 const o={h,from:seen[h],n:++i};const t=await c.newPage();
 try{let dl=null;t.on('download',d=>dl=d.suggestedFilename());
  try{const r=await t.goto(h,{waitUntil:'domcontentloaded',timeout:45000});o.status=r&&r.status();}catch(e){if(dl||/Download/.test(e.message)){const r=await c.request.get(h);o.status=r.status();o.type=r.headers()['content-type'];o.dl=1}else throw e}
  if(!o.dl){await t.waitForTimeout(/tickets\.|terryblacks|casaema/.test(h)?15000:5000);o.final=t.url();o.title=await t.title();o.text=(await t.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(0,/tickets\.|terryblacks|casaema/.test(h)?2500:350);
  if(!/google\.com|wikimedia|creativecommons/.test(h))await t.screenshot({path:`out/${o.n}.jpg`,type:'jpeg',quality:60})}
 }catch(e){o.err=e.message.slice(0,200)}
 await t.close();res.push(o)}))
fs.writeFileSync('out/r.json',JSON.stringify({pages,res},null,1));await b.close()})();
