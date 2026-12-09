const $=s=>document.querySelector(s);
let S={lang:'de',done:{},recent:[],wrong:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem('aea')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('aea',JSON.stringify(S))}catch(e){}};
const li=()=>({de:0,uk:1,ru:2})[S.lang],tr=s=>s.split('|')[li()],U=()=>UI[S.lang];
let V={t:'home',q:'',c:null,id:null},Q={list:[],i:0,ans:{}};
const topic=id=>TOP.find(x=>x[0]===id),pct=()=>Math.round(100*Object.keys(S.done).length/TOP.filter(x=>!x[4]&&x[3]||x[0]==='abs').length);
function head(){return `<header><div><b>AUTOELEKTRIK <span>ACADEMY</span></b><small>${U().sub}</small></div><div class="lang">${['de','uk','ru'].map(l=>`<button class="${S.lang===l?'on':''}" onclick="setL('${l}')">${l.toUpperCase()}</button>`).join('')}</div></header>`}
function item(x){const t=tr(x[2]),de=x[2].split('|')[0];return `<div class="li" onclick="openT('${x[0]}')"><span>${t}${S.lang!=='de'?`<br><span class="mut">${de}</span>`:''}</span><span>${S.done[x[0]]?'✓':x[4]?'<span class="tag">◇</span>':'›'}</span></div>`}
function home(){let list=TOP;const q=V.q.toLowerCase();
 if(q)list=TOP.filter(x=>x[2].toLowerCase().includes(q)||x[3].toLowerCase().includes(q));
 else if(V.c!==null)list=TOP.filter(x=>x[1]===V.c);
 let h=`<div class="card"><div class="mut">${U().prog}: ${pct()}%</div><div class="bar"><i style="width:${pct()}%"></i></div></div>
 <input id="q" placeholder="${U().search}" value="${V.q}" oninput="V.q=this.value;V.c=null;render(true)">`;
 if(!q&&V.c===null){h+=`<div class="grid">${CATS.map((c,i)=>`<button class="cat" onclick="V.c=${i};render()">${tr(c)}</button>`).join('')}</div>`;
  const r=S.recent.map(topic).filter(Boolean);if(r.length)h+=`<h3>${U().recent}</h3><div class="card">${r.map(item).join('')}</div>`}
 else{if(V.c!==null&&!q)h+=`<button class="btn" onclick="V.c=null;render()">${U().back}</button><h2>${tr(CATS[V.c])}</h2>`;
  h+=`<div class="card">${list.length?list.map(item).join(''):`<span class="mut">${V.c!==null&&![0,1,3].includes(V.c)?U().empty:U().none}</span>`}</div>`}
 return h}
function calc(){ord=[];return `<div class="card"><h3>${U().calc}</h3><p class="mut">${U().hint}</p>${['U','I','R','P'].map(k=>`<label class="mut">${U()[k]}</label><input id="c${k}" type="number" step="any" inputmode="decimal" oninput="doCalc('${k}')">`).join('')}</div>`}
let ord=[];
function doCalc(k){const K=['U','I','R','P'],g=x=>parseFloat($('#c'+x).value);
 ord=ord.filter(x=>x!==k);if($('#c'+k).value!==''&&!isNaN(g(k))){ord.push(k);if(ord.length>2)ord.shift()}
 if(ord.length<2){K.forEach(x=>{if(!ord.includes(x))$('#c'+x).value=''});return}
 const o={};ord.forEach(x=>o[x]=g(x));let{U:u,I:i,R:r,P:p}=o;const s=[...ord].sort((a,b)=>K.indexOf(a)-K.indexOf(b)).join('');
 if(s=='UI'){r=u/i;p=u*i}else if(s=='UR'){i=u/r;p=u*u/r}else if(s=='UP'){i=p/u;r=u*u/p}else if(s=='IR'){u=i*r;p=i*i*r}else if(s=='IP'){u=p/i;r=p/(i*i)}else{u=Math.sqrt(p*r);i=u/r}
 const v={U:u,I:i,R:r,P:p};K.forEach(x=>{if(!ord.includes(x))$('#c'+x).value=isFinite(v[x])?+(+v[x]).toFixed(3):''})}
function quizH(){if(Q.i>=Q.list.length){const ok=Q.list.filter(k=>Q.ans[k]===QZ[k].a).length;return `<div class="card"><h3>${U().score}: ${ok}/${Q.list.length}</h3><button class="btn" onclick="rq(1)">${U().again} (${S.wrong.length})</button><button class="btn" onclick="rq(0)">${U().all}</button></div>`}
 const k=Q.list[Q.i],q=QZ[k],a=Q.ans[k];
 return `<div class="card"><h3>${U().quiz} ${Q.i+1}/${Q.list.length}</h3><p>${tr(q.q)}</p>${q.o.map((o,j)=>`<button class="opt ${a===undefined?'':j===q.a?'ok':j===a?'no':''}" ${a===undefined?`onclick="pick(${k},${j})"`:''}>${tr(o)}</button>`).join('')}${a===undefined?'':`<p><b>${a===q.a?U().right:U().wrong}</b> ${tr(q.e)}</p><button class="btn" onclick="Q.i++;render()">→</button>`}</div>`}
function pick(k,j){Q.ans[k]=j;S.wrong=S.wrong.filter(x=>x!==k);if(j!==QZ[k].a)S.wrong.push(k);save();render(true)}
function rq(w){Q={list:w&&S.wrong.length?[...S.wrong]:QZ.map((_,i)=>i),i:0,ans:{}};render()}
function topicV(){const x=topic(V.id),de=x[2].split('|')[0];
 let h=`<button class="btn" onclick="V.t='home';render()">${U().back}</button><h2>${tr(x[2])}</h2>${S.lang!=='de'?`<p class="mut">${U().term}: ${de}</p>`:''}`;
 if(x[4])return h+`<div class="card">${U().tmpl}</div>`;
 if(x[0]==='abs'){h+=`<div class="warn">${U().warn}</div>`+ABS.map(s=>`<div class="card"><h3>${tr(s[0])}</h3><p>${tr(s[1])}</p></div>`).join('');if(!Q.list.length)Q.list=QZ.map((_,i)=>i);return h+quizH()+doneBtn(x)}
 h+=`<div class="card"><p>${tr(x[3])}</p></div>`;if(x[1]===0&&['u','i','r','p','ohm'].includes(x[0]))h+=calc();return h+doneBtn(x)}
function doneBtn(x){return `<button class="btn" onclick="S.done['${x[0]}']=1;save();render(true)">${S.done[x[0]]?U().done:U().mark}</button>`}
function openT(id){V={...V,t:'topic',id};S.recent=[id,...S.recent.filter(x=>x!==id)].slice(0,5);save();render();scrollTo(0,0)}
function setL(l){S.lang=l;save();render(true)}
function render(keep){const y=scrollY,f=document.activeElement&&document.activeElement.id==='q';
 $('#app').innerHTML=head()+`<main>${V.t==='home'?home():topicV()}<p class="mut">⚠ ${U().warn.slice(2)}</p></main>`;
 document.documentElement.lang=S.lang;scrollTo(0,keep?y:y);if(f){const e=$('#q');e.focus();e.setSelectionRange(99,99)}}
render();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('service-worker.js').catch(()=>{}));
