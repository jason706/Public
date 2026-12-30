'use strict';
const IC={"menu": "<path d=\"M4 6h16M4 12h16M4 18h16\"/>", "cal": "<path d=\"M4 5.500h16v15H4zM4 10h16M8 3v4M16 3v4\"/>", "font": "<path d=\"M3 19l5.500-14L14 19M5 14h7M15 19l3-8 3 8M16 16.500h4\"/>", "minus": "<path d=\"M5 12h14\"/>", "dots": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12h.01M12 12h.01M16 12h.01\"/>", "note": "<path d=\"M5 4h14v16H5zM9 9h6M9 13h6\"/>", "imgs": "<path d=\"M8 8h12v12H8zM4 16V4h12\"/>", "folder": "<path d=\"M3 6.5h6l2 2.5h10v10H3z\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M16 16l5 5\"/>", "list": "<path d=\"M4 6h16M4 12h16M4 18h10\"/>", "pen": "<path d=\"M4 20l1-4L16 5l3 3L8 19z\"/>", "back": "<path d=\"M15 5l-7 7 7 7\"/>", "more": "<path d=\"M12 5.5v.01M12 12v.01M12 18.5v.01\" stroke-width=\"3\"/>", "right": "<path d=\"M9 5l7 7-7 7\"/>", "down": "<path d=\"M5 9l7 7 7-7\"/>", "plus": "<path d=\"M12 5v14M5 12h14\"/>", "close": "<path d=\"M6 6l12 12M18 6L6 18\"/>", "cam": "<path d=\"M3 8h4l2-3h6l2 3h4v11H3z\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/>", "img": "<path d=\"M3 5h18v14H3z\"/><path d=\"M3 16l5-5 5 5 3-3 5 5\"/><circle cx=\"16\" cy=\"9\" r=\"1\"/>", "check": "<path d=\"M4 12.5l5 5L20 7\"/>", "todo": "<path d=\"M4 4h16v16H4z\"/><path d=\"M8 12l3 3 5-6\"/>", "tag": "<path d=\"M4 4h8l8 8-8 8-8-8z\"/><path d=\"M8.5 8.5v.01\" stroke-width=\"3\"/>", "pin": "<path d=\"M8 4h8l-1 6 3 4H6l3-4zM12 14v6\"/>", "undo": "<path d=\"M8 5L4 9l4 4M4 9h10a5 5 0 010 10H9\"/>", "trash": "<path d=\"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5\"/>", "cloud": "<path d=\"M7 18a4 4 0 010-8 5.5 5.5 0 0110.6 1.2A3.5 3.5 0 0117.500 18M12 20v-8M9 15l3-3 3 3\"/>", "up": "<path d=\"M5 15l7-7 7 7\"/>", "share": "<path d=\"M8 8h12v12H8zM4 16V4h12\"/>", "bell": "<path d=\"M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4\"/>"},
ART={"shop": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22960%22%20height%3D%22600%22%20viewBox%3D%220%200%20320%20200%22%3E%3Crect%20width%3D%22320%22%20height%3D%22200%22%20fill%3D%22%23d9d3c7%22/%3E%3Cpath%20d%3D%22M0%200H320L250%2034H70Z%22%20fill%3D%22%23efebe2%22/%3E%3Cpath%20d%3D%22M0%20200L70%20142H250L320%20200Z%22%20fill%3D%22%23a98f72%22/%3E%3Cpath%20d%3D%22M0%200L70%2034V142L0%20200Z%22%20fill%3D%22%23c3baaa%22/%3E%3Cpath%20d%3D%22M320%200L250%2034V142L320%20200Z%22%20fill%3D%22%23e6e0d4%22/%3E%3Crect%20x%3D%2298%22%20y%3D%2252%22%20width%3D%2292%22%20height%3D%2266%22%20fill%3D%22%238fc0dc%22/%3E%3Cpath%20d%3D%22M98%20118V96Q120%2078%20140%2094T190%2088V118Z%22%20fill%3D%22%236d9a72%22/%3E%3Cpath%20d%3D%22M144%2052V118M98%2084H190%22%20stroke%3D%22%23fff%22%20stroke-width%3D%224%22/%3E%3Crect%20x%3D%22206%22%20y%3D%2266%22%20width%3D%2230%22%20height%3D%2276%22%20fill%3D%22%237a5a41%22/%3E%3Ccircle%20cx%3D%22231%22%20cy%3D%22106%22%20r%3D%222%22%20fill%3D%22%23f0d9a8%22/%3E%3Cpath%20d%3D%22M40%20176L62%2082M84%20176L62%2082M47%20146H77M52%20124H72M57%20104H67%22%20stroke%3D%22%23d98a1f%22%20stroke-width%3D%225%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M160%200V22M120%200V22%22%20stroke%3D%22%23444%22%20stroke-width%3D%222%22/%3E%3Ccircle%20cx%3D%22160%22%20cy%3D%2227%22%20r%3D%227%22%20fill%3D%22%23ffe9a3%22/%3E%3Ccircle%20cx%3D%22120%22%20cy%3D%2227%22%20r%3D%227%22%20fill%3D%22%23ffe9a3%22/%3E%3Cpath%20d%3D%22M232%20176l34-6%2012%2014-38%208z%22%20fill%3D%22%237b6248%22/%3E%3Crect%20x%3D%22236%22%20y%3D%22144%22%20width%3D%2234%22%20height%3D%2232%22%20fill%3D%22%23c89d6a%22/%3E%3Cpath%20d%3D%22M270%20144l10%208v32l-10-8z%22%20fill%3D%22%23a47c4e%22/%3E%3C/svg%3E", "stew": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22960%22%20height%3D%22600%22%20viewBox%3D%220%200%20320%20200%22%3E%3Crect%20width%3D%22320%22%20height%3D%22200%22%20fill%3D%22%23e8d9bd%22/%3E%3Cellipse%20cx%3D%22166%22%20cy%3D%22112%22%20rx%3D%22112%22%20ry%3D%2278%22%20fill%3D%22%23c9b48e%22/%3E%3Crect%20x%3D%2224%22%20y%3D%2284%22%20width%3D%22272%22%20height%3D%2228%22%20rx%3D%2214%22%20fill%3D%22%2323485c%22/%3E%3Cellipse%20cx%3D%22160%22%20cy%3D%22100%22%20rx%3D%22108%22%20ry%3D%2278%22%20fill%3D%22%232f5d75%22/%3E%3Cellipse%20cx%3D%22160%22%20cy%3D%2298%22%20rx%3D%2290%22%20ry%3D%2263%22%20fill%3D%22%23a8321b%22/%3E%3Cellipse%20cx%3D%22152%22%20cy%3D%2292%22%20rx%3D%2276%22%20ry%3D%2250%22%20fill%3D%22%23c5432a%22/%3E%3Cg%20fill%3D%22%236b3420%22%3E%3Crect%20x%3D%22104%22%20y%3D%2272%22%20width%3D%2236%22%20height%3D%2226%22%20rx%3D%228%22/%3E%3Crect%20x%3D%22168%22%20y%3D%2262%22%20width%3D%2238%22%20height%3D%2228%22%20rx%3D%229%22/%3E%3Crect%20x%3D%22146%22%20y%3D%22112%22%20width%3D%2240%22%20height%3D%2226%22%20rx%3D%228%22/%3E%3C/g%3E%3Cg%20fill%3D%22%23ef8a34%22%3E%3Ccircle%20cx%3D%22152%22%20cy%3D%2280%22%20r%3D%2211%22/%3E%3Ccircle%20cx%3D%22208%22%20cy%3D%22108%22%20r%3D%2212%22/%3E%3Ccircle%20cx%3D%22116%22%20cy%3D%22116%22%20r%3D%2210%22/%3E%3C/g%3E%3Cpath%20d%3D%22M176%20100q10-14%2020%200q-10%2010-20%200M128%20100q8-12%2016%200q-8%208-16%200%22%20fill%3D%22%234b8a3d%22/%3E%3C/svg%3E", "trip": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22960%22%20height%3D%22600%22%20viewBox%3D%220%200%20320%20200%22%3E%3Crect%20width%3D%22320%22%20height%3D%22200%22%20fill%3D%22%239fd0e6%22/%3E%3Ccircle%20cx%3D%22254%22%20cy%3D%2244%22%20r%3D%2220%22%20fill%3D%22%23fff3c4%22/%3E%3Cpath%20d%3D%22M0%20120Q80%2084%20160%20112T320%20100V200H0Z%22%20fill%3D%22%238fb7a5%22/%3E%3Crect%20x%3D%2270%22%20y%3D%22100%22%20width%3D%22180%22%20height%3D%2270%22%20fill%3D%22%23b8402c%22/%3E%3Cpath%20d%3D%22M44%20104Q70%2098%2084%2070H236Q250%2098%20276%20104L268%20112H52Z%22%20fill%3D%22%23d97a2b%22/%3E%3Cpath%20d%3D%22M84%2070Q160%2080%20236%2070L246%2058Q160%2072%2074%2058Z%22%20fill%3D%22%23a9521b%22/%3E%3Crect%20x%3D%22138%22%20y%3D%22116%22%20width%3D%2244%22%20height%3D%2254%22%20fill%3D%22%235a1d14%22/%3E%3Cpath%20d%3D%22M96%20112V170M124%20112V170M196%20112V170M224%20112V170%22%20stroke%3D%22%238d2c1d%22%20stroke-width%3D%227%22/%3E%3Ccircle%20cx%3D%22110%22%20cy%3D%22124%22%20r%3D%228%22%20fill%3D%22%23ffd45a%22/%3E%3Ccircle%20cx%3D%22210%22%20cy%3D%22124%22%20r%3D%228%22%20fill%3D%22%23ffd45a%22/%3E%3Cpath%20d%3D%22M0%20170H320V200H0Z%22%20fill%3D%22%23d8c9ab%22/%3E%3C/svg%3E"};
{
const $=(s,r=document)=>r.querySelector(s),app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ic=(n,s=24,f='none')=>`<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${f}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;
const fi=(c,s=22)=>`<span style="color:${c};flex:none">${ic('folder',s,c+'26')}</span>`;
const src=k=>ART[k]||'img/'+k,th=k=>ART[k]||'thumb/'+k,H=36e5,uid=()=>'x'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const COL=[['藍','#2563c9'],['橘','#c4511a'],['綠','#1f7a4d'],['紫','#7a3fb0'],['紅','#b3261e'],['灰','#5c5e68']];
const P=x=>({k:'p',x}),T=(x,d)=>({k:'todo',x,d:!!d}),G=(...s)=>({k:'img',s});
/* 第一次使用：兩個起始資料夾。id 固定，之後還原時才不會變成兩份 */
/* 舊版的 'up' 是預設值，讀進來會改成依案件日期 */
const SO={d:'案件日期，早的在上',e:'案件日期，晚的在上',m:'最近修改',t:'依名稱'};
const seed=()=>({folders:[{id:'w',n:'工作',c:COL[0][1],p:null},{id:'l',n:'記事',c:COL[1][1],p:null}],notes:[],exp:{},sort:'d',rec:[]});
/* 上方資料夾列的排法：all 全部、none 未分類、f 依序放一個最上層資料夾 */
const barOk=b=>Array.isArray(b)&&b.every(x=>x==='all'||x==='none'||x==='f')&&b.filter(x=>x==='all').length===1&&b.filter(x=>x==='none').length===1?b:['all','none'];
/* 字體大小：筆記內文的字級，其他文字照比例 */
const PR=3,prz=x=>Number.isInteger(x)&&x>=1&&x<=6?x:PR; /* 筆記裡一排放幾張圖 */
const FS=18,fsz=x=>Number.isInteger(x)?Math.max(12,Math.min(40,x)):FS;
/* 檢查並整理讀進來的資料，備份檔也走這裡：只留下認得的欄位 */
function clean(d){const id=x=>typeof x==='string'&&/^[\w-]{1,64}$/.test(x),str=x=>typeof x==='string'?x:'',num=x=>Number.isFinite(x)?x:0,arr=x=>Array.isArray(x)?x.filter(Boolean):[],seen=new Set,nw=x=>id(x)&&!seen.has(x)&&seen.add(x);
 const folders=arr(d?.folders).filter(f=>nw(f.id)).map(f=>({id:f.id,n:str(f.n)||'資料夾',c:/^#[0-9a-f]{6}$/i.test(f.c)?f.c:COL[5][1],p:id(f.p)?f.p:null})),by=new Map(folders.map(f=>[f.id,f]));
 for(const f of folders){if(!by.has(f.p))f.p=null;const u=new Set([f.id]);for(let x=f;x.p&&by.has(x.p);x=by.get(x.p)){if(u.has(x.p)){x.p=null;break}u.add(x.p)}}
 seen.clear();
 const notes=arr(d?.notes).filter(n=>nw(n.id)).map(n=>{const b=arr(n.b).map(x=>x.k==='todo'?{k:'todo',x:str(x.x),d:!!x.d,...(num(x.r)>0?{r:x.r}:{})}:x.k==='img'?G(...arr(x.s).filter(p=>typeof p==='string'&&/^[\w-]{1,64}\.jpg$/.test(p))):P(str(x.x))).filter(x=>x.k!=='img'||x.s.length);if(b.at(-1)?.k!=='p')b.push(P(''));
  return{id:n.id,t:str(n.t),f:by.has(n.f)?n.f:null,up:num(n.up),b,tags:[...new Set(arr(n.tags).map(str).filter(Boolean))],pin:!!n.pin,del:num(n.del)}});
 return{folders,notes,exp:Object.fromEntries(folders.filter(f=>d?.exp?.[f.id]).map(f=>[f.id,1])),sort:Object.keys(SO).includes(d?.sort)?d.sort:'d',rec:arr(d?.rec).filter(x=>by.has(x)),fs:fsz(d?.fs),pr:prz(d?.pr),bar:barOk(d?.bar)}}
let S,B=null,U,RS=null;
const fresh=v=>({st:[{v}],sh:[],sel:null,q:'',f:{},toast:null,car:null,un:[]});
/* ---- 存檔：停手 0.3 秒就寫入，離開 App 時立刻寫 ---- */
let full=false,seq=0,dirty=false,sv;
const svt=()=>full?'存不進去，請先清出手機空間':dirty?'儲存中…':'已自動儲存',svs=()=>{const e=$('#sv');if(e)e.textContent=svt()};
const flush=()=>{if(!sv)return;clearTimeout(sv);sv=0;Native.save(JSON.stringify({v:1,S,B}),++seq)};
const save=keep=>{if(!keep&&U?.toast?.undo){U.toast=null;$('.toast')?.remove()}dirty=true;clearTimeout(sv);sv=setTimeout(flush,300);svs()};
window.__flush=flush;document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
/* ---- data ---- */
const fo=id=>S.folders.find(f=>f.id===id),kids=p=>S.folders.filter(f=>f.p===p),no=id=>S.notes.find(n=>n.id===id);
const live=()=>S.notes.filter(n=>!n.del),under=id=>[id,...kids(id).flatMap(k=>under(k.id))];
const cnt=id=>{const u=under(id);return live().filter(n=>u.includes(n.f)).length};
const path=(id,m=9)=>{const a=[];for(let f=fo(id);f;f=fo(f.p))a.unshift(f.n);return a.slice(-m).join(' › ')};
const txt=n=>n.b.filter(b=>b.x).map(b=>b.x).join(' '),pics=n=>n.b.flatMap(b=>b.s||[]),name=n=>n.t||txt(n).slice(0,16)||(pics(n).length?'圖片筆記':'新筆記');
const blank=n=>!n.t.trim()&&!txt(n).trim()&&!pics(n).length;
/* 案件寫的日期：先看標題，再看內文，取第一個；沒寫的排最後 */
const when1=n=>{for(const l of [n.t,...n.b.filter(x=>x.x).flatMap(x=>x.x.split('\n'))]){const e=dated(l,n.up);if(e)return e.t}return null};
const order=a=>{const k=S.sort,g=k==='e'?-1:1,m=k==='d'||k==='e'?new Map(a.map(n=>[n,when1(n)])):null;return[...a].sort((x,y)=>{if(y.pin!==x.pin)return y.pin-x.pin;if(k==='t')return name(x).localeCompare(name(y),'zh-Hant');if(m){const p=m.get(x),q=m.get(y);if((p===null)!==(q===null))return p===null?1:-1;if(p!==q)return(p-q)*g}return y.up-x.up})};
const when=t=>{const d=new Date(t),n=new Date(),z=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate()),g=Math.round((z(n)-z(d))/864e5);return g===0?`今天 ${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`:g===1?'昨天':`${d.getFullYear()!==n.getFullYear()?d.getFullYear()+' 年 ':''}${d.getMonth()+1} 月 ${d.getDate()} 日`};
const tags=()=>[...new Set(live().flatMap(n=>n.tags))];
const bm=new Map,bi=s=>{if(bm.has(s))return bm.get(s);if(bm.size>5000)bm.clear();const k=s;s=s.replace(/[\s\p{P}]/gu,'');const r=new Set;for(let i=0;i<s.length-1;i++)r.add(s.slice(i,i+2));bm.set(k,r);return r};
/* 建議：看標題和哪個資料夾的名稱、舊筆記最像 */
function sug(n){const a=bi(n.t);let best=null;
 for(const f of S.folders){const hit=s=>[...bi(s)].filter(x=>a.has(x)).length;let sc=hit(f.n)*3,why=sc?'名稱相符':'';
  for(const m of live())if(m.f===f.id&&m.id!==n.id){const h=hit(m.t);if(h>sc){sc=h;why=`和「${name(m)}」相似`}}
  if(sc&&(!best||sc>best.sc))best={id:f.id,sc,why}}
 return best}
/* 提醒時間 */
const rw=t=>{const d=new Date(t),n=new Date(),z=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate()),g=Math.round((z(d)-z(n))/864e5),h=`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`;return(g===0?'今天':g===1?'明天':g===-1?'昨天':`${d.getFullYear()!==n.getFullYear()?d.getFullYear()+' 年 ':''}${d.getMonth()+1} 月 ${d.getDate()} 日（${'日一二三四五六'[d.getDay()]}）`)+' '+h};
const at=(day,h)=>{const d=new Date();d.setDate(d.getDate()+day);d.setHours(h,0,0,0);return d.getTime()};
/* 主頁停在哪個資料夾：all 全部、none 未分類，或資料夾 id */
let cur=localStorage.cur||'all';const setCur=c=>{cur=c;localStorage.cur=c},here=()=>cur==='all'||cur==='none'||fo(cur)?cur:(setCur('all'),cur),root=id=>{let f=fo(id);while(f&&f.p)f=fo(f.p);return f?.id};
const barIds=()=>{const q=kids(null).map(f=>f.id),b=barOk(S.bar),z=b.lastIndexOf('f'),at=z<0?b.indexOf('all'):z,out=[];b.forEach((x,i)=>{if(x!=='f')out.push(x);else if(q.length)out.push(q.shift());if(i===at)out.push(...q.splice(0,Math.max(0,q.length)))});return out};
const p2=x=>String(x).padStart(2,'0'),md=t=>{const d=new Date(t);return(d.getFullYear()!==new Date().getFullYear()?d.getFullYear()+'/':'')+p2(d.getMonth()+1)+'/'+p2(d.getDate())+' '+p2(d.getHours())+':'+p2(d.getMinutes())},day0=t=>{const d=new Date(t);return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()};
/* 行首寫的日期也算進日曆，例如 01/06三13：00、1月6日。沒寫年份就取離修改時間最近的一年；「1/2 杯」這種不算 */
function dated(l,up){const m=/^\s*(?:(\d{4})[\/年])?(\d{1,2})([\/月])(\d{1,2})(日?)(?![\d\/])(\s*[（(]?(?:週|星期)?[一二三四五六日][)）]?)?(?:\s*(\d{1,2})[:：](\d{2}))?(.*)$/.exec(l);if(!m)return null;
 const[,y,mo,k,d,,w,h,mi,z]=m;if(!(y||k==='月'||(mo.length===2&&d.length===2)||h||(w&&!/^\s/.test(w))||!z.trim()&&!w))return null;
 const mk=Y=>{const x=new Date(Y,mo-1,+d,h<24?+h:0,h<24&&mi<60?+mi:0);return x.getMonth()===mo-1&&x.getDate()===+d?x.getTime():null},Y=new Date(up).getFullYear();
 const c=(y?[+y]:[Y-1,Y,Y+1]).map(mk).filter(x=>x!==null).sort((a,b)=>Math.abs(a-up)-Math.abs(b-up));return c.length?{t:c[0],h:h<24&&mi<60}:null}
const rems=()=>live().flatMap(n=>n.b.map((x,i)=>({n,i,x:x.x,d:x.d,t:x.r,h:true,rem:true})).filter(e=>e.t)).sort((a,b)=>a.t-b.t);
const events=()=>[...rems(),...live().flatMap(n=>{const seen=new Set;return[n.t,...n.b.filter(x=>x.x).flatMap(x=>x.x.split('\n'))].map(l=>dated(l,n.up)).filter(e=>e&&!seen.has(day0(e.t))&&seen.add(day0(e.t))).map(e=>({...e,n}))})].sort((a,b)=>a.t-b.t);
const next=n=>Math.min(...n.b.filter(x=>x.r&&!x.d&&x.r>Date.now()).map(x=>x.r));
const top=()=>U.st.at(-1),sheet=()=>U.sh.at(-1);
/* 會改資料的動作都能復原 */
function act(msg,fn){const old=JSON.stringify(S);fn();save();say(msg,()=>{S=JSON.parse(old);save()})}
let tm;function say(m,undo){U.toast={m,undo};clearTimeout(tm);tm=setTimeout(()=>{U.toast=null;$('.toast')?.remove()},6000)}
const go=v=>{U.sel=null;U.sh=[];U.st.push(v)},open=s=>U.sh.push(s);
function move(ids,f){act(`${ids.length} 則已放到「${f?path(f,2):'未分類'}」`,()=>{ids.forEach(i=>no(i).f=f);if(f)S.rec=[f,...S.rec.filter(x=>x!==f)].slice(0,3)});U.sel=null}
/* ---- pieces ---- */
const b=(a,h,c='',x='')=>`<button type="button" data-a="${a}" class="${c}" ${x}>${h}</button>`,ib=(a,i,l,x='')=>b(a,ic(i),'ib',`aria-label="${l}" ${x}`);
const hl=(s,q)=>{s=String(s);if(!q)return esc(s);const i=s.toLowerCase().indexOf(q.toLowerCase());return i<0?esc(s):esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+q.length))+'</mark>'+esc(s.slice(i+q.length))};
function card(n,where=true,q=''){const on=U.sel?.includes(n.id),p=pics(n),td=n.b.filter(x=>x.k==='todo'),left=td.filter(x=>!x.d).length;
 let ex=txt(n);if(q){const i=ex.toLowerCase().indexOf(q.toLowerCase());if(i>18)ex='…'+ex.slice(i-10)}
 const m=[when(n.up),where&&(n.f?path(n.f,2):'未分類'),p.length&&`${p.length} 張圖片`,td.length&&(left?`${left} 項待辦`:'待辦完成'),next(n)<1/0&&'提醒 '+rw(next(n))].filter(Boolean).join(' · ');
 return b('note',`${U.sel?`<span class="ck">${on?ic('check',16):''}</span>`:''}<span class="bd"><b>${hl(name(n),q)}${n.pin?ic('pin',16,'#ffd93b'):''}</b>${ex?`<span class="ex">${hl(ex,q)}</span>`:''}<span class="mt">${m}</span>${n.tags.length?`<span class="mt">${n.tags.map(t=>hl('#'+t,q)).join(' ')}</span>`:''}</span>${p.length?`<img alt="" loading="lazy" src="${esc(th(p[0]))}">`:''}`,'nc'+(on?' on':''),`data-id="${n.id}" ${U.sel?`aria-pressed="${!!on}"`:''}`)}
function big(n){const on=U.sel?.includes(n.id),p=pics(n),ls=n.b.filter(x=>x.x?.trim()).flatMap(x=>x.x.split('\n').filter(l=>l.trim()).map(l=>(x.k==='todo'?(x.d?'☑ ':'☐ '):'')+l)).slice(0,3);
 const m=[md(n.up),cur==='all'&&(n.f?path(n.f,2):'未分類'),next(n)<1/0&&'提醒 '+rw(next(n)),...n.tags.map(t=>'#'+t)].filter(Boolean).join(' · ');
 return b('note',`${U.sel?`<span class="ck">${on?ic('check',16):''}</span>`:''}<span class="bd"><b>${esc(name(n))}</b>${ls.map(l=>`<span class="ln">${esc(l)}</span>`).join('')}<span class="mt">${esc(m)}</span></span>${p.length?`<span class="tn"><img alt="" loading="lazy" src="${esc(th(p[0]))}">${p.length>1?`<i aria-label="${p.length} 張圖片">${ic('imgs',16)}${p.length}</i>`:''}</span>`:''}${n.pin?`<span class="pn">${ic('pin',22,'#ffd93b')}</span>`:''}`,'nc bc'+(on?' on':''),`data-id="${n.id}" ${U.sel?`aria-pressed="${!!on}"`:''}`)}
function tree(o){const out=[];const w=(p,d)=>kids(p).forEach(f=>{if(o.hide?.includes(f.id))return;const k=kids(f.id).filter(x=>!o.hide?.includes(x.id)),e=o.exp[f.id];
 out.push(`<div ${o.menu?`data-row="${f.id}" `:''}class="tr${d?'':' top'}${o.on===f.id?' on':''}" style="padding-inline-start:${Math.min(d,6)*24}px">${k.length?b(o.tg,ic(e?'down':'right',18),'cv',`data-id="${f.id}" aria-expanded="${!!e}" aria-label="${e?'收合':'展開'}${esc(f.n)}"`):'<span class="cv"></span>'}${b(o.a,`${fi(f.c)}<span>${esc(f.n)}</span>${o.on===f.id?`<i class="ck on">${ic('check',16)}</i>`:`<i>${cnt(f.id)}</i>`}`,'nm',`data-id="${f.id}"`)}${o.menu?ib('fmenu','more',esc(f.n)+'的選項',`data-id="${f.id}"`):'<span style="width:12px"></span>'}</div>`);
 if(e)w(f.id,d+1)});w(null,0);return out.join('')}
const nav=on=>U.sel?`<nav class="tools">${b('selmove',ic('folder')+'搬移')}${b('seltag',ic('tag')+'標籤')}${b('selpin',ic('pin')+'置頂')}${b('seldel',ic('trash')+'刪除')}</nav>`:!on?'':`${on==='more'?'':`<div class="fabw">${b('new',ic('plus',30),'fab','aria-label="寫筆記"')}</div>`}<nav class="tabs">${[['home','note','筆記'],['rem','bell','提醒'],['cal','cal','日曆'],['more','dots','更多']].map(([v,i,l])=>b('tab',ic(i)+l,on===v?'on':'',`data-v="${v}" ${on===v?'aria-current="page"':''}`)).join('')}</nav>`;
const selhd=ids=>`<header>${ib('selend','close','結束多選')}<b class="sp">已選 ${U.sel.length} 則</b>${b('selall',U.sel.length===ids.length?'全不選':'全選','tb',`data-ids="${ids.join()}"`)}</header>`;
const empty=(t,s,x='')=>`<div class="em"><b>${t}</b><span>${s}</span>${x}</div>`;
const srt=()=>b('sort',SO[S.sort]+ic('down',14));
const tot=s=>({n:s.notes.filter(n=>!n.del).length,i:s.notes.filter(n=>!n.del).flatMap(pics).length,f:s.folders.length}),stats=o=>`<div class="st"><div><b>${o.n}</b><span>則筆記</span></div><div><b>${o.i}</b><span>張圖片</span></div><div><b>${o.f}</b><span>個資料夾</span></div></div>`;
const evrow=e=>`<div class="er">${e.rem?b('rchk',`<span class="ck sq${e.d?' on':''}">${e.d?ic('check',16):''}</span>`,'',`data-id="${e.n.id}" data-i="${e.i}" role="checkbox" aria-checked="${!!e.d}" aria-label="${esc(e.x||'待辦')}"`):`<span class="ei">${ic('note',22)}</span>`}${b('note',`<b>${esc(e.rem?e.x||'待辦':name(e.n))}</b><span class="mt${e.rem&&!e.d&&e.t<Date.now()?' red':''}">${e.rem?rw(e.t)+(name(e.n)===e.x?'':' · '+esc(name(e.n))):[e.h&&md(e.t).slice(-5),e.n.f?esc(path(e.n.f,2)):'未分類'].filter(Boolean).join(' · ')}</span>`,'',`data-id="${e.n.id}"`)}</div>`;
const V={
home(){const c=here(),f=fo(c),k=f?kids(c):[],un=live().filter(n=>!n.f),a=order(c==='all'?live():c==='none'?un:live().filter(n=>n.f===c)),rt=f?root(c):c,cb=(id,t,col)=>b('folder',esc(t),'cb'+(rt===id?' on':''),`data-id="${id}" ${rt===id?`aria-current="true" style="background:${col}"`:''}`);
 return(U.sel?selhd(a.map(n=>n.id)):`<header>${ib('folders','menu','所有資料夾')}<span class="sp"></span>${ib('search','search','搜尋')}${ib('hmenu','more','更多選項')}</header><div class="cbar" role="group" aria-label="資料夾">${barIds().map(x=>x==='all'?cb('all','全部','#1b1c20'):x==='none'?un.length||c==='none'?cb('none','未分類'+(un.length?' '+un.length:''),'#5c5e68'):'':cb(x,fo(x).n,fo(x).c)).join('')}${b('newf',ic('plus',20),'cb','aria-label="新增資料夾"')}</div>`)
 +`<main class="hm">${!U.sel&&f?.p?`<div class="crumb">${b('folder',ic('back',22),'ib',`data-id="${f.p}" aria-label="回到${esc(fo(f.p).n)}"`)}<span class="sp">${b('folder',esc(path(f.p)),'sub',`data-id="${f.p}"`)}<b>${esc(f.n)}</b></span></div>`:''}${!U.sel&&k.length?`<div class="sfs">${k.map(x=>b('folder',fi(x.c,26)+`<span><b>${esc(x.n)}</b><small>${cnt(x.id)} 則</small></span>`,'sf',`data-id="${x.id}"`)).join('')}</div>`:''}${a.length?`<div class="cards">${a.map(big).join('')}</div>`:c==='all'?empty('還沒有筆記','點右下角的 + 開始寫。'):c==='none'?empty('都整理好了','新筆記沒選資料夾時，會先放在這裡。'):empty(k.length?'這一層沒有筆記':'這個資料夾是空的','點右下角的 +，新筆記會直接放在這裡。')}</main>${nav('home')}`},
folders(){return`<header>${ib('back','back','返回')}</header><div class="hd"><h1>所有資料夾</h1></div><main>${S.folders.length?tree({exp:S.exp,tg:'tg',a:'folder',menu:1}):empty('還沒有資料夾','先直接寫筆記也可以，之後再分類。')}${b('newf',ic('plus',22)+'新增資料夾','add')}</main>`},
rem(){const a=rems().filter(e=>!e.d),now=Date.now(),d=day0(now),g=e=>e.t<now?'已過時間':day0(e.t)===d?'今天':day0(e.t)===day0(d+1.5*864e5)?'明天':'之後';let last='';return`<header style="padding-left:20px"><h1 class="sp">提醒</h1></header><main class="hm">${a.length?a.map(e=>{const k=g(e),h=k===last?'':`<h3>${k}</h3>`;last=k;return h+evrow(e)}).join(''):empty('還沒有提醒','在筆記裡加待辦，再點旁邊的鈴鐺選時間。也可以點右下角的 + 直接新增。')}</main>${nav('rem')}`},
cal(){const c=U.cal||=(d=>({m:new Date(d.getFullYear(),d.getMonth(),1).getTime(),s:day0(d)}))(new Date()),m=new Date(c.m),y=m.getFullYear(),mo=m.getMonth(),by=new Map;for(const e of events()){const k=day0(e.t);by.set(k,[...(by.get(k)||[]),e])}
 const t0=day0(Date.now()),n=new Date(y,mo+1,0).getDate(),cells=[...Array(m.getDay()).fill('<span></span>'),...Array.from({length:n},(_,i)=>{const t=new Date(y,mo,i+1).getTime(),q=by.get(t)||[];return b('csel',`<span>${i+1}</span><i>${'<u></u>'.repeat(Math.min(3,q.length))}</i>`,(t===c.s?'on ':'')+(t===t0?'td0':''),`data-t="${t}" aria-label="${mo+1} 月 ${i+1} 日${q.length?`，${q.length} 件`:''}" aria-pressed="${t===c.s}"`)})],q=by.get(c.s)||[],sd=new Date(c.s);
 return`<header style="padding-left:20px"><h1 class="sp">${y} 年 ${mo+1} 月</h1>${b('ctoday','今天','tb')}${ib('cmv','back','上個月','data-d="-1"')}${ib('cmv','right','下個月','data-d="1"')}</header><main class="hm"><div class="cg">${[...'日一二三四五六'].map(x=>`<small>${x}</small>`).join('')}${cells.join('')}</div><h3>${sd.getMonth()+1} 月 ${sd.getDate()} 日（${'日一二三四五六'[sd.getDay()]}）</h3>${q.length?q.map(evrow).join(''):'<p class="sub pad">這天沒有事情。筆記開頭寫日期（例如 01/06 13:00）或設提醒，就會出現在這裡。</p>'}</main>${nav('cal')}`},
more(){const d=S.notes.filter(n=>n.del).length,u=live().filter(n=>!n.f).length;return`<header style="padding-left:20px"><h1 class="sp">更多</h1></header><main class="pad" style="padding-top:12px">${mi('folders','folder','所有資料夾',`${S.folders.length} 個`)}${mi('organize','list','整理未分類',u?`${u} 則還沒分類`:'都整理好了')}${mi('font','font','字體大小',`現在 ${fsz(S.fs)} 號`)}${mi('perrow','img','一排幾張圖',`現在一排 ${prz(S.pr)} 張`)}${mi('backup','cloud','備份與換手機',B?`上次備份：${when(B.at)}`:'還沒有備份過')}${mi('trash','trash','最近刪除',d?`${d} 則`:'沒有刪除的筆記')}</main>${nav('more')}`},
organize(){const a=live().filter(n=>!n.f).sort((x,y)=>y.up-x.up),s=a.filter(sug);if(U.sel)return selhd(a.map(n=>n.id))+`<main>${a.map(n=>card(n,false)).join('')}</main>`+nav();
 return`<header>${ib('back','back','返回')}<span class="sp"></span>${a.length?b('selstart','多選','tb'):''}</header><div class="hd"><h1>整理未分類</h1>${a.length?'<p class="sub">建議不對的話，點資料夾名稱就能換。</p>':''}</div><main>${a.length?a.map(n=>{const g=sug(n),p=pics(n)[0];return`<div class="nc sm">${b('note',p?`<img alt="" loading="lazy" src="${esc(th(p))}">`:`<span class="th">${ic('list')}</span>`,'',`data-id="${n.id}" aria-label="打開${esc(name(n))}"`)}<span class="bd"><b>${esc(name(n))}</b>${g?b('pick1',`<span style="display:flex;gap:6px;align-items:center;font-size:14px;font-weight:500;color:${fo(g.id).c}">${ic('folder',18)}${esc(path(g.id,2))}</span><span class="mt" style="display:block">${esc(g.why)}</span>`,'',`data-id="${n.id}" style="min-height:44px"`):'<span class="ex">沒有合適的建議</span>'}</span>${g?b('put','放入','dark',`data-id="${n.id}" data-f="${g.id}" aria-label="把${esc(name(n))}放入${esc(path(g.id,2))}"`):b('pick1','自己選','line',`data-id="${n.id}"`)}</div>`}).join(''):empty('都整理好了','新筆記沒選資料夾時，會先放在這裡。',b('tab','回筆記','dark','data-v="home"'))}</main>${s.length>1?`<div class="foot">${b('putall',`${s.length} 則都照建議放入`,'pri wide')}</div>`:''}`},
note({id}){const n=no(id),g=!n.f&&n.t&&sug(n);return`<header>${ib('back','back','返回')}<span class="sub sp" id="sv" role="status">${svt()}</span>${ib('undo','undo','復原')}${b('pin',ic('pin',24,n.pin?'#ffd93b':'none'),'ib',`aria-label="${n.pin?'取消置頂':'置頂'}" aria-pressed="${n.pin}"`)}${ib('nmenu','more','筆記選項')}</header><main><div class="ed"><div class="chs">${b('pick1',(n.f?fi(fo(n.f).c,18):ic('folder',18))+`<span>${n.f?esc(path(n.f,2)):'選資料夾'}</span>`,'ch',`data-id="${id}"`)}${g?b('put',`建議：${esc(path(g.id,2))}`,'ch on',`data-id="${id}" data-f="${g.id}"`):''}</div><textarea id="ti" rows="1" enterkeyhint="next" aria-label="標題" placeholder="標題">${esc(n.t)}</textarea>${n.tags.length?`<div class="chs">${n.tags.map(t=>b('tags','#'+esc(t),'ch')).join('')}</div>`:''}${n.b.map((x,i)=>x.k==='p'?`<textarea data-i="${i}" rows="1" aria-label="內文" placeholder="${n.b.length===1?'寫點什麼…':''}">${esc(x.x)}</textarea>`:x.k==='todo'?`<div class="td${x.d?' done':''}">${b('chk',`<span class="ck sq${x.d?' on':''}">${x.d?ic('check',16):''}</span>`,'',`data-i="${i}" role="checkbox" aria-checked="${x.d}" aria-label="${esc(x.x||'待辦')}"`)}<textarea data-i="${i}" rows="1" aria-label="待辦事項" placeholder="要做的事">${esc(x.x)}</textarea>${b('rem',ic('bell',20,x.r&&!x.d?'#ffd93b':'none'),'',`data-i="${i}" aria-label="${x.r?'改提醒時間':'設定提醒'}"`)}${b('deltd',ic('close',18),'',`data-i="${i}" aria-label="刪除這項待辦"`)}</div>${x.r?b('rem',ic('bell',16)+(x.d?'<s>'+rw(x.r)+'</s>':x.r<Date.now()?'已過 '+rw(x.r):rw(x.r)),'rt'+(!x.d&&x.r<Date.now()?' red':''),`data-i="${i}"`):''}`:`${n.b[i-1]?.k==='img'?'':'<div class="pics">'}${x.s.map((s,j)=>b('view',`<img alt="筆記圖片，點一下放大" loading="lazy" src="${esc(src(s))}">`,'',`data-i="${i}" data-j="${j}"`)).join('')}${n.b[i+1]?.k==='img'?'':'</div>'}`).join('')}</div></main><nav class="tools">${b('cam',ic('cam')+'拍照')}${b('album',ic('img')+'相簿')}${b('todo',ic('todo')+'待辦')}${b('tags',ic('tag')+'標籤')}</nav>`},
search(){return(U.sel?selhd(find().map(n=>n.id)):`<header>${ib('back','back','返回')}<h1 class="sp">搜尋</h1><span id="ms" ${asked()&&find().length?'':'hidden'}>${b('selstart','多選','tb')}</span></header>`)+`<div class="pad" style="padding-top:12px;display:grid;gap:12px;flex:none"><div class="fld">${ic('search',22)}<input id="q" aria-label="搜尋所有筆記" placeholder="找標題、內容、標籤" value="${esc(U.q)}" autocomplete="off" enterkeyhint="search">${`<span id="qx" ${U.q?'':'hidden'}>${ib('qclr','close','清除')}</span>`}</div><div class="chs">${b('fimg',(U.f.img?ic('check',16):'')+'有圖片','ch'+(U.f.img?' on':''),`aria-pressed="${!!U.f.img}"`)}${b('ftodo',(U.f.todo?ic('check',16):'')+'未完成','ch'+(U.f.todo?' on':''),`aria-pressed="${!!U.f.todo}"`)}${b('ffol',(U.f.fol?esc(fo(U.f.fol).n)+ic('close',16):'資料夾'+ic('down',14)),'ch'+(U.f.fol?' on':''))}${b('ftag',(U.f.tag?'#'+esc(U.f.tag)+ic('close',16):'標籤'+ic('down',14)),'ch'+(U.f.tag?' on':''))}</div></div><main id="res">${results()}</main>${nav()}`},
trash(){const a=S.notes.filter(n=>n.del).sort((x,y)=>y.del-x.del);return`<header>${ib('back','back','返回')}<span class="sp"></span>${a.length?b('wipe','全部清空','tb red'):''}</header><div class="hd"><h1>最近刪除</h1><p class="sub">保留 30 天，之後才會真的刪掉。</p></div><main>${a.length?a.map(n=>`<div class="nc sm"><span class="bd"><b>${esc(name(n))}</b><span class="mt">還剩 ${Math.max(1,30-Math.floor((Date.now()-n.del)/864e5))} 天</span></span>${b('undel','救回','dark',`data-id="${n.id}" aria-label="救回${esc(name(n))}"`)}</div>`).join(''):empty('沒有刪除的筆記','刪掉的筆記會先放在這裡。')}</main>`},
backup(){const ch=B?live().filter(n=>n.up>B.at).length:0;return`<header>${ib('back','back','返回')}</header><div class="hd"><h1>備份與換手機</h1><p class="sub">筆記平常只存在這支手機。換手機前，或想多留一份時，再打包到雲端。</p></div><main><div class="box"><b>這次會打包</b>${stats(tot(S))}<span>${B?`上次備份：${when(B.at)}，存在「${esc(B.to)}」${ch?`。之後又改了 ${ch} 則`:''}`:'還沒有備份過。手機遺失或移除 App 時，沒備份的筆記救不回來。'}</span></div><ol><li><b>打包存到雲端</b><span class="sub">按下面的按鈕，在左上角 ☰ 選「雲端硬碟」再按儲存</span></li><li><b>新手機裝好筆記本</b><span class="sub">第一次打開時選「從備份還原」</span></li><li><b>選剛才的檔案</b><span class="sub">確認內容後一次搬回來</span></li></ol></main><div class="foot">${b('bkgo','打包並存到雲端','pri wide')}${b('rsgo','從備份還原到這支手機','sec')}</div>`},
packing(){return`<main style="display:grid;align-content:center;gap:18px;padding:0 28px"><h1>${top().t}</h1><div class="pg" role="progressbar" aria-valuenow="${top().p}" aria-valuemin="0" aria-valuemax="100" aria-label="進度"><i style="width:${top().p}%"></i></div><p class="sub">先不要關掉 App。中途停掉的話，手機裡的筆記不會受影響。</p></main><div class="foot">${b('stop','取消','sec')}</div>`},
packed(){return`<main style="display:grid;align-content:center;gap:16px;padding:0 20px"><h1>備份好了</h1><div class="box" style="margin:0">${stats(B)}<span style="overflow-wrap:anywhere">${esc(B.name)}<br>存在「${esc(B.to)}」</span></div>${top().miss?`<p class="red">有 ${top().miss} 張圖片讀不到，沒有放進備份。</p>`:''}<p class="sub">${B.to==='這支手機'?'這份備份還在這支手機裡，要自己再傳到雲端或新手機。':'雲端可能還要幾分鐘上傳，請先到雲端確認看得到檔案。'}這支手機的筆記都還在，在新手機確認還原成功後，再清掉舊手機。</p></main><div class="foot">${b('tab','完成','pri wide','data-v="home"')}</div>`},
welcome(){return`<main style="display:flex;flex-direction:column;justify-content:center;gap:20px;padding:0 24px"><div class="g3">${['shop','stew','trip'].map(k=>`<img alt="" src="${esc(src(k))}" style="height:120px">`).join('')}</div><h1>歡迎使用筆記本</h1><p>圖文一起記，資料夾想分幾層都可以。</p></main><div class="foot">${b('start','開始使用','pri wide')}${b('rsgo','從備份還原','sec')}</div>`},
restore(){return`<header>${ib('back','back','返回')}</header><div class="hd"><h1>找到你的備份了</h1><p class="sub">確認內容沒錯，再搬進這支手機。</p></div><main><div class="box" style="background:var(--soft)"><b style="overflow-wrap:anywhere">${esc(RS.name)}</b>${stats(tot(RS.S))}<span class="sub">${when(RS.at)} 備份，存在「${esc(RS.to)}」</span></div>${RS.missing?`<p class="red" style="padding:16px 20px 0">有 ${RS.missing} 張圖片不在這份備份裡，其他內容可以照常還原。</p>`:''}<p class="sub" style="padding:16px 20px">${S.notes.length?'這支手機已有的筆記會保留。同一則筆記兩邊都有時，留較新的那份。':'還原後，備份檔仍會留在原本的地方。'}</p></main><div class="foot">${b('rsdo','全部還原','pri wide')}</div>`}
};
function find(){const q=U.q.trim().toLowerCase(),f=U.f,u=f.fol&&under(f.fol);return order(live()).filter(n=>(!q||q.split(/\s+/).every(w=>(n.t+' '+txt(n)+' '+n.tags.map(t=>'#'+t).join(' ')+' '+path(n.f)).toLowerCase().includes(w)))&&(!f.img||pics(n).length)&&(!f.todo||n.b.some(b=>b.k==='todo'&&!b.d))&&(!u||u.includes(n.f))&&(!f.tag||n.tags.includes(f.tag)))}
const asked=()=>!!(U.q.trim()||Object.values(U.f).some(Boolean));
function results(){if(!asked())return tags().length?`<div class="pad" style="padding-top:20px;display:grid;gap:10px"><span class="sub">你的標籤</span><div class="chs">${tags().map(t=>b('settag','#'+esc(t),'ch',`data-t="${esc(t)}"`)).join('')}</div></div>`:empty('想找什麼？','輸入文字，或用上面的條件篩選。');
 const a=find();return a.length?`<div class="bar"><span>找到 ${a.length} 則</span></div>`+a.map(n=>card(n,true,U.q.trim())).join(''):empty('找不到符合的筆記','換個字，或拿掉一些條件。',b('qall','清除條件','dark'))}
/* ---- sheets ---- */
const head=(t,x='')=>`<div class="sh"><h2>${t}</h2>${ib('shut','close','關閉')}</div>${x}`,mi=(a,i,t,s='',c='',x='')=>b(a,ic(i)+`<span>${t}${s?`<small>${s}</small>`:''}</span>`,'mi '+c,x);
const D={
font:()=>{const n=fsz(S.fs);return head('字體大小')+`<div class="fz">${b('fset',ic('minus',28),'','data-d="-1" aria-label="縮小"'+(n<=12?' disabled':''))}<span role="status"><b>${n}</b> 號</span>${b('fset',ic('plus',28),'','data-d="1" aria-label="放大"'+(n>=40?' disabled':''))}</div><div class="fp">筆記內文會是這個大小</div>${b('fset',`恢復成 ${FS} 號`,'sec','data-d="0"'+(n===FS?' disabled':''))}${b('shut','完成','pri wide')}`},
perrow:()=>head('一排幾張圖')+`<div class="prs" role="group" aria-label="一排幾張圖">${[1,2,3,4,5,6].map(n=>b('prset',n,n===prz(S.pr)?'on':'',`data-n="${n}" aria-pressed="${n===prz(S.pr)}" aria-label="一排 ${n} 張"`)).join('')}</div><p class="sub">所有案件裡的圖片都會照這樣排，圖片還是方形。</p>${b('shut','完成','pri wide')}`,
hmenu:()=>{const f=fo(here());return head(f?esc(f.n):here()==='none'?'未分類':'選項')+`<div>${here()==='none'?mi('organize','folder','一次整理','照建議幫筆記找資料夾'):''}${mi('selstart','check','多選筆記','一次搬移、加標籤、置頂或刪除')}${mi('sort','down','排序',SO[S.sort])}${f?mi('subf','plus','在裡面新增資料夾','','',`data-id="${f.id}"`)+mi('editf','pen','改名稱、顏色或位置','','',`data-id="${f.id}"`)+mi('delf','trash','刪除資料夾','','red',`data-id="${f.id}"`):mi('newf','plus','新增資料夾')}${mi('font','font','字體大小',`現在 ${fsz(S.fs)} 號`)}</div>`},
sort:()=>head('排序')+`<div>${Object.keys(SO).map(k=>mi('setsort',S.sort===k?'check':'list',SO[k],k==='d'||k==='e'?'看案件開頭寫的日期，沒寫的排最後':'','',`data-s="${k}"`)).join('')}</div>`,
fmenu:({id})=>head(esc(fo(id).n))+`<div>${mi('subf','plus','在裡面新增資料夾','','',`data-id="${id}"`)}${mi('editf','pen','改名稱、顏色或位置','','',`data-id="${id}"`)}${mi('delf','trash','刪除資料夾','','red',`data-id="${id}"`)}</div>`,
delf:({id})=>head(`刪除「${esc(fo(id).n)}」？`)+`<p>裡面有 ${cnt(id)} 則筆記${under(id).length>1?`和 ${under(id).length-1} 個子資料夾`:''}。</p>${b('delf1','只刪資料夾，筆記留在未分類','pri wide',`data-id="${id}"`)}${cnt(id)?b('delf2','筆記也一起刪除','sec red',`data-id="${id}"`):''}${b('shut','取消','sec')}`,
editf:s=>head(s.id?'編輯資料夾':'新增資料夾')+`<div><label class="lb" for="fn">名稱</label><div class="fld"><input id="fn" value="${esc(s.n)}" maxlength="20" placeholder="例如：客戶資料" autocomplete="off"></div></div><div><span class="lb sub">顏色</span><div class="sw" style="margin-top:6px">${COL.map(([l,c])=>b('col',s.c===c?ic('check'):'','',`data-c="${c}" style="background:${c}" aria-label="${l}色" aria-pressed="${s.c===c}"`)).join('')}</div></div>${b('par',ic('folder')+`<span><small>放在</small>${s.p?esc(path(s.p)):'最上層'}</span><span class="sp"></span>${ic('right',18)}`,'mi')}<p class="sub red" id="fe" role="alert"></p>${b('savef',s.id?'儲存':'新增','pri wide',s.n.trim()?'':'disabled')}`,
pick:s=>{const g=s.ids?.length===1&&!no(s.ids[0]).f&&sug(no(s.ids[0])),q=s.q||'';return head(s.title)+`<div class="fld">${ic('search',22)}<input id="pq" aria-label="找資料夾" placeholder="找資料夾" value="${esc(q)}" autocomplete="off"></div><div class="sbody" id="pl">${picklist(s,g)}</div>${b('pickok',s.on===undefined?'先選一個資料夾':s.mode==='fol'?`只找「${esc(fo(s.on).n)}」`:`${s.mode==='par'?'放在':'搬到'} ${s.on?esc(path(s.on,2)):s.mode==='par'?'最上層':'未分類'}`,'pri wide',s.on===undefined?'disabled':'')}`},
rem:s=>{const x=no(top().id).b[s.i],o=[[Date.now()+H,'一小時後'],[at(0,20),'今天晚上'],[at(1,9),'明天早上'],[at(((8-new Date().getDay())%7)||7,9),'下週一早上']].filter(([t])=>t>Date.now());return head('什麼時候提醒？')+(x.x?`<p class="sub">${esc(x.x)}</p>`:'')+(Native.notifyOn()?'':b('nset',`<span class="sp"><b>通知還沒打開</b><small>不打開的話，時間到了不會提醒</small></span>`,'ban flat'))+`<div>${o.map(([t,l])=>mi('remset','bell',l,rw(t),'',`data-t="${t}"`)).join('')}${mi('remown','pen','自己選日期和時間',x.r?'現在設定：'+rw(x.r):'')}${x.r?mi('remoff','close','取消提醒','','red'):''}</div>`},
tags:s=>{const has=t=>s.ids.every(i=>no(i).tags.includes(t)),a=[...new Set([...tags(),...s.ids.flatMap(i=>no(i).tags)])];return head(s.ids.length>1?`幫 ${s.ids.length} 則加標籤`:'標籤')+`<div class="fld">${ic('tag',22)}<input id="tn" aria-label="新標籤" placeholder="新標籤" maxlength="12" autocomplete="off" enterkeyhint="done">${b('addtag','加入','tb')}</div><div class="chs">${a.map(t=>b('tgl',(has(t)?ic('check',16):'')+'#'+esc(t),'ch'+(has(t)?' on':''),`data-t="${esc(t)}" aria-pressed="${has(t)}"`)).join('')||'<span class="sub">還沒有標籤</span>'}</div>${b('shut','完成','pri wide')}`},
ftag:()=>head('選標籤')+`<div class="chs">${tags().map(t=>b('settag','#'+esc(t),'ch',`data-t="${esc(t)}"`)).join('')||'<span class="sub">還沒有標籤</span>'}</div>`,
nmenu:()=>head('這則筆記')+`<div>${mi('pick1','folder','搬到其他資料夾','','',`data-id="${top().id}"`)}${mi('perrow','img','一排幾張圖',`現在一排 ${prz(S.pr)} 張`)}${mi('font','font','字體大小',`現在 ${fsz(S.fs)} 號`)}${mi('dup','list','複製一份')}${mi('copy','share','複製文字','可以貼到 LINE 或信件')}${mi('deln','trash','刪除','可以從最近刪除救回','red')}</div>`,
wipe:()=>head('全部清空？')+`<p>${S.notes.filter(n=>n.del).length} 則筆記和裡面的圖片會永久刪除，不能復原。</p>${b('wipe1','永久刪除','sec red')}${b('shut','取消','sec')}`,
};
function picklist(s,g){const q=(s.q||'').trim(),r=(id,n,c,sub='')=>`<div class="tr${s.on===id?' on':''}">${b('pk',(c?fi(c):`<span style="flex:none">${ic('folder')}</span>`)+`<span>${n}</span>${s.on===id?`<i class="ck on">${ic('check',16)}</i>`:sub}`,'nm',`data-id="${id??''}" style="padding:0 16px 0 20px"`)}</div>`,ok=S.folders.filter(f=>!s.hide?.includes(f.id));
 const nf=b('pknew',ic('plus',22)+`<span>${q?`新增「${esc(q)}」`:s.on?`在「${esc(fo(s.on).n)}」裡新增資料夾`:'新增資料夾'}</span>`,'add','style="padding-left:20px"');
 if(q){const a=ok.filter(f=>path(f.id).toLowerCase().includes(q.toLowerCase()));return a.map(f=>r(f.id,esc(path(f.id)),f.c)).join('')+(a.length?'':'<p class="sub pad" style="padding-block:10px">沒有這個資料夾</p>')+(s.mode==='fol'?'':nf)}
 const rec=S.rec.filter(i=>fo(i)&&!s.hide?.includes(i)),ch=(id,t)=>b('pk',t,'ch'+(s.on===id?' on':''),`data-id="${id}"`);
 return(s.mode!=='notes'||!(g||rec.length)?'':`<div class="chs pad" style="padding-bottom:10px">${g?ch(g.id,'建議：'+esc(path(g.id,2))):''}${rec.filter(i=>i!==g?.id).map(i=>ch(i,esc(fo(i).n))).join('')}</div>`)+(s.mode==='par'?r(null,'最上層'):s.mode==='notes'&&s.ids.some(i=>no(i).f)?r(null,'未分類'):'')+tree({exp:s.exp,tg:'ptg',a:'pk',on:s.on,hide:s.hide})+(s.mode==='fol'?'':nf)}
const picker=(o)=>open({k:'pick',mode:'notes',title:'搬到哪裡？',exp:{...S.exp},on:undefined,...o});
/* ---- render ---- */
let key='',cbx=0;const grow=()=>{if(!CSS.supports('field-sizing','content'))app.querySelectorAll('.ed textarea').forEach(t=>{t.style.height='auto';t.style.height=t.scrollHeight+'px'})};
function render(foc){vz={k:1,x:0,y:0};dgEnd();app.classList.remove('dg');const v=top(),s=sheet(),k=v.v+(v.id||(v.v==='home'?here():'')),y=$('main')?.scrollTop,cx=$('.cbar')?.scrollLeft??cbx,sy=$('.sbody')?.scrollTop,sk=app.dataset.sk;
 let h=V[v.v](v);
 if(s)h+=s.k==='view'?viewer(s):`${b('shut','','scrim','aria-label="關閉" tabindex="-1"')}<section class="sheet${s.k==='pick'?' full':''}" role="dialog" aria-modal="true">${D[s.k](s)}</section>`;
 if(U.toast&&(!s||s.k==='view'))h+=`<div class="toast" role="status"><span>${esc(U.toast.m)}</span>${U.toast.undo?b('tundo','復原'):''}</div>`;
 document.documentElement.style.setProperty('--n',fsz(S.fs)+'px');document.documentElement.style.setProperty('--pr',prz(S.pr));app.innerHTML=h;if(s)for(const e of app.children)if(!e.matches('.scrim,.sheet,.vw,.toast'))e.inert=true;if(k===key)$('main').scrollTop=y;{const c=$('.cbar'),o=$('.cbar .on');cbx=cx;if(c){c.scrollLeft=cx;if(o&&k!==key)c.scrollLeft=Math.max(Math.min(cx,o.offsetLeft-16),o.offsetLeft+o.offsetWidth+16-c.clientWidth);cbx=c.scrollLeft}}key=k;const nk=s?s.k+U.sh.length:'';if(s&&sk===nk&&$('.sbody'))$('.sbody').scrollTop=sy;app.dataset.sk=nk;
 if(!s){const t=$('.toast'),n=$('#app>nav,#app>.foot');if(t&&n){t.classList.add('in');n.before(t)}}
 grow();if(foc){const e=$(foc);if(e){e.focus();const p=U.car?.pos;if(e.value!==undefined&&foc.includes('data-i')&&p!=null)e.setSelectionRange(p,p);else e.setSelectionRange?.(e.value.length,e.value.length)}}
}
function viewer(s){const n=no(top().id),g=n.b[s.i].s,all=pics(n),at=n.b.slice(0,s.i).flatMap(b=>b.s||[]).length+s.j;
 return`<section class="vw" role="dialog" aria-modal="true" aria-label="圖片"><header>${ib('shut','close','關閉')}<span class="sp" style="text-align:center">${at+1} / ${all.length}</span><span class="ib"></span></header><div class="im"><img alt="放大的圖片" data-a="zoom" src="${esc(src(g[s.j]))}"></div><p style="text-align:center;padding:8px;font-size:14px">點一下或兩指撥開可以放大，左右滑看下一張</p><nav class="tools">${b('vgo',ic('back')+'上一張','','data-d="-1"')}${b('vgo',ic('right')+'下一張','','data-d="1"')}${b('vmv',ic('up')+'往上移','','data-d="-1"')}${b('vmv',ic('down')+'往下移','','data-d="1"')}${b('vdel',ic('trash')+'刪除')}</nav></section>`}
/* ---- actions ---- */
const N=()=>no(top().id),touch=n=>{n.up=Date.now();save()},snap=()=>{const n=N();U.un.push(JSON.stringify([n.t,n.b]));if(U.un.length>60)U.un.shift()};
function tidy(n){for(let i=n.b.length-1;i>0;i--)if(n.b[i].k==='p'&&n.b[i-1].k==='p'){n.b[i-1].x=[n.b[i-1].x,n.b[i].x].filter(Boolean).join('\n');n.b.splice(i,1)}if(n.b.at(-1)?.k!=='p')n.b.push(P(''))}
/* 插在游標的位置，前後文字分開 */
function insert(bl){const n=N(),c=U.car;snap();if(!c||!n.b[c.i]){const l=n.b.at(-1);if(l.k==='p'&&!l.x)n.b.splice(-1,0,bl);else n.b.push(bl);}
 else{const x=n.b[c.i];if(x.k==='p'){const a=x.x.slice(0,c.pos).replace(/\n$/,''),z=x.x.slice(c.pos).replace(/^\n/,'');n.b.splice(c.i,1,...(a?[P(a)]:[]),bl,...(z?[P(z)]:[]))}else n.b.splice(c.i+1,0,bl)}
 tidy(n);touch(n);return n.b.indexOf(bl)}
/* 插完圖片，游標接到圖片後面 */
const after=i=>{U.car={i:i+1,pos:0}};
function leave(){const v=top();if(v.v==='note'){const n=N();if(n&&blank(n)){S.notes=S.notes.filter(x=>x!==n);save();say('空白筆記沒有儲存')}U.un=[];U.car=null}}
window.__back=()=>{const f=fo(cur),v=top().v;if(U.sh.length||U.sel||U.st.length>1)back();else if(v==='rem'||v==='cal'||v==='more')U.st=[{v:'home'}];else if(v==='home'&&f?.p)setCur(f.p);else return false;render();return true};
function back(){if(top().v==='packing')return A.stop();if(U.sh.length){U.sh.pop();return}if(U.sel){U.sel=null;return}if(U.st.length>1){leave();U.st.pop()}}
const A={
 back,shut(){U.sh.pop()},tab({v}){leave();U.st=[{v}];U.sel=null;U.sh=[]},
 hmenu(){open({k:'hmenu'})},font(){U.sh=[];open({k:'font'})},perrow(){U.sh=[];open({k:'perrow'})},prset({n}){S.pr=prz(+n);save()},fset({d}){S.fs=+d?fsz(fsz(S.fs)+ +d):FS;save()},folders(){go({v:'folders'})},search(){U.q='';U.f={};go({v:'search'});return'#q'},trash(){go({v:'trash'})},backup(){go({v:'backup'})},
 organize(){go({v:'organize'})},tg({id}){S.exp[id]=!S.exp[id];save(1)},folder({id}){U.sel=null;U.sh=[];U.st=[{v:'home'}];setCur(id)},
 new(){const v=top().v,c=here(),n={id:uid(),t:'',f:v==='home'&&fo(c)?c:null,up:Date.now(),b:[P('')],tags:[],pin:false,del:0},td=v==='rem'||v==='cal';
  if(td){const x=T('');if(v==='cal'&&U.cal.s+9*H>Date.now()){x.r=U.cal.s+9*H;if(!Native.notifyOn()){asked1=1;Native.askNotify()}}n.b=[x,P('')]}
  S.notes.push(n);go({v:'note',id:n.id});U.un=[];U.car=td?{i:0,pos:0}:null;if(td)say(n.b[0].r?`${rw(n.b[0].r)} 會提醒，點鈴鐺可以改時間`:'寫下要做的事，再點鈴鐺選時間');return td?'textarea[data-i="0"]':'#ti'},
 rchk({id,i}){const x=no(id).b[i],d=!x.d;act(d?'已完成':'改回未完成',()=>{const n=no(id);n.b[i].d=d;n.up=Date.now()})},
 csel({t}){U.cal.s=+t},cmv({d}){const m=new Date(U.cal.m),x=new Date(m.getFullYear(),m.getMonth()+ +d,1);U.cal={m:x.getTime(),s:day0(Date.now())>=x&&day0(Date.now())<new Date(x.getFullYear(),x.getMonth()+1,1)?day0(Date.now()):x.getTime()}},ctoday(){U.cal=null},
 note({id}){if(U.sel){U.sel=U.sel.includes(id)?U.sel.filter(x=>x!==id):[...U.sel,id];return}go({v:'note',id});U.un=[];U.car=null},
 selstart(){U.sh=[];U.sel=[]},selend(){U.sel=null},selall({ids}){const a=ids?ids.split(','):[];U.sel=U.sel.length===a.length?[]:a},
 selmove(){if(!U.sel.length)return say('先點選要搬的筆記');picker({ids:U.sel,title:`${U.sel.length} 則筆記搬到哪裡？`})},
 seltag(){if(!U.sel.length)return say('先點選筆記');open({k:'tags',ids:U.sel})},
 selpin(){if(!U.sel.length)return say('先點選筆記');const a=U.sel,p=!a.every(i=>no(i).pin);act(p?`${a.length} 則已置頂`:`${a.length} 則取消置頂`,()=>a.forEach(i=>no(i).pin=p));U.sel=null},
 seldel(){if(!U.sel.length)return say('先點選要刪的筆記');const a=U.sel;act(`${a.length} 則已移到最近刪除`,()=>a.forEach(i=>no(i).del=Date.now()));U.sel=null},
 sort(){U.sh=[];open({k:'sort'})},setsort({s}){S.sort=s;save();U.sh=[]},
 put({id,f}){move([id],f)},putall(){const a=live().filter(n=>!n.f).map(n=>[n,sug(n)]).filter(x=>x[1]);act(`${a.length} 則已照建議放好`,()=>a.forEach(([n,g])=>n.f=g.id))},
 pick1({id}){U.sh=[];picker({ids:[id],title:`「${esc(name(no(id)))}」放哪裡？`,on:no(id).f||undefined})},
 pk({id}){sheet().on=id||null},ptg({id}){const e=sheet().exp;e[id]=!e[id]},
 pknew(){const s=sheet(),q=(s.q||'').trim(),p=q?null:s.on||null;open({k:'editf',n:q,p,c:p?fo(p).c:COL[0][1],from:s});return'#fn'},
 pickok(){const s=sheet();U.sh.pop();if(s.mode==='par')sheet().p=s.on;else if(s.mode==='fol')U.f.fol=s.on;else move(s.ids,s.on)},
 newf(){U.sh=[];open({k:'editf',n:'',p:null,c:COL[0][1],go:top().v==='home'});return'#fn'},subf({id}){U.sh=[];open({k:'editf',n:'',p:id,c:fo(id).c});return'#fn'},
 fmenu({id}){open({k:'fmenu',id})},editf({id}){U.sh=[];open({k:'editf',...fo(id)});sheet().k='editf'},
 col({c}){sheet().c=c},par(){const s=sheet();picker({mode:'par',title:'放在哪個資料夾裡？',on:s.p,hide:s.id?under(s.id):[]})},
 savef(){const s=sheet(),n=s.n.trim();if(!n)return;if(!s.p&&n==='未分類'){render('#fn');$('#fe').textContent='沒選資料夾的筆記本來就會放在「未分類」，不用另外新增';return false}
  if(S.folders.some(f=>f.p===s.p&&f.n===n&&f.id!==s.id)){render('#fn');$('#fe').textContent='同一層已經有這個名稱的資料夾';return false}
  let id=s.id;act(id?`「${n}」已更新`:`「${n}」已新增`,()=>{if(id)Object.assign(fo(id),{n,c:s.c,p:s.p});else{id=uid();S.folders.push({id,n,c:s.c,p:s.p})}for(let f=fo(s.p);f;f=fo(f.p))S.exp[f.id]=1});
  U.sh.pop();if(s.go)setCur(id);if(s.from){s.from.on=id;s.from.q='';Object.assign(s.from.exp,S.exp)}},
 delf({id}){U.sh=[];if(!cnt(id)&&under(id).length===1)return A.delf1({id});open({k:'delf',id})},
 delf1({id}){rm(id,false)},delf2({id}){rm(id,true)},
 undo(){const l=U.un.pop();if(!l)return say('沒有可以復原的了');const n=N();[n.t,n.b]=JSON.parse(l);U.car=null;touch(n)},
 pin(){const n=N();n.pin=!n.pin;save();say(n.pin?'已置頂':'已取消置頂')},nmenu(){open({k:'nmenu'})},
 dup(){const n=JSON.parse(JSON.stringify(N()));n.id=uid();n.t=name(n)+'（複本）';n.b.forEach(x=>delete x.r);n.up=Date.now();n.pin=false;S.notes.push(n);save();U.sh=[];U.st.pop();go({v:'note',id:n.id});say('已複製一份')},
 copy(){const n=N(),t=[name(n),...n.b.filter(b=>b.x).map(b=>b.k==='todo'?(b.d?'[完成] ':'[待辦] ')+b.x:b.x)].join('\n');U.sh=[];Native.copy(t);say('文字已複製')},
 deln(){const id=top().id;U.sh=[];U.st.pop();act('已移到最近刪除',()=>no(id).del=Date.now())},
 wipe(){open({k:'wipe'})},wipe1(){S.notes=S.notes.filter(n=>!n.del);save();U.sh=[];U.toast=null;say('已清空')},
 undel({id}){const n=no(id);act(n.f&&!fo(n.f)?'已救回，放在未分類':`已救回到「${n.f?path(n.f,2):'未分類'}」`,()=>{n.del=0;if(!fo(n.f))n.f=null})},
 chk({i}){snap();const n=N();n.b[i].d=!n.b[i].d;touch(n)},deltd({i}){snap();const n=N();n.b.splice(i,1);tidy(n);U.car=null;touch(n)},
 todo(){const c=U.car,n=N();const i=insert(T(''));U.car={i,pos:0};return`textarea[data-i="${i}"]`},
 cam(){want();Native.camera()},album(){want();Native.pick()},
 rem({i}){open({k:'rem',i:+i})},remset({t}){remind(sheet().i,+t);U.sh=[]},remoff(){const n=N();snap();delete n.b[sheet().i].r;touch(n);U.sh=[];say('已取消提醒')},
 remown(){const x=N().b[sheet().i];Native.pickTime(String(x.r>Date.now()?x.r:Math.ceil((Date.now()+6e4)/H)*H));return false},nset(){asked1?Native.notifySettings():(asked1=1,Native.askNotify());return false},
 view({i,j}){open({k:'view',i:+i,j:+j})},zoom(){return false},
 vgo({d}){const n=N(),s=sheet(),a=n.b.flatMap((b,i)=>(b.s||[]).map((_,j)=>[i,j])),p=a.findIndex(x=>x[0]===s.i&&x[1]===s.j),t=a[(p+ +d+a.length)%a.length];[s.i,s.j]=t},
 vmv({d}){const n=N(),s=sheet(),t=s.i+ +d;if(t<0||t>=n.b.length||(t===n.b.length-1&&n.b[t].k==='p'&&!n.b[t].x))return say(+d<0?'已經在最上面':'已經在最下面');snap();const[x]=n.b.splice(s.i,1);n.b.splice(t,0,x);tidy(n);s.i=n.b.indexOf(x);U.car=null;touch(n);say(+d<0?'已往上移':'已往下移')},
 vdel(){const n=N(),s=sheet();snap();const g=n.b[s.i].s;g.splice(s.j,1);if(!g.length)n.b.splice(s.i,1);tidy(n);touch(n);U.sh=[];U.car=null;say('圖片已刪除',()=>{A.undo()})},
 tags(){open({k:'tags',ids:[top().id]})},addtag(){const v=$('#tn').value.replace(/^#/,'').trim();if(!v)return'#tn';sheet().ids.forEach(i=>{const n=no(i);if(!n.tags.includes(v))n.tags.push(v)});save();return'#tn'},
 tgl({t}){const a=sheet().ids.map(no),on=a.every(n=>n.tags.includes(t));a.forEach(n=>n.tags=on?n.tags.filter(x=>x!==t):[...new Set([...n.tags,t])]);save()},
 qclr(){U.q='';return'#q'},qall(){U.q='';U.f={}},fimg(){U.f.img=!U.f.img},ftodo(){U.f.todo=!U.f.todo},
 ffol(){if(U.f.fol)U.f.fol=null;else picker({mode:'fol',title:'只找哪個資料夾？'})},ftag(){if(U.f.tag)U.f.tag=null;else open({k:'ftag'})},settag({t}){U.sh=[];U.f.tag=t},
 tundo(){const u=U.toast.undo;U.toast=null;u();if(top().id&&!(top().v==='note'?no(top().id):fo(top().id)))U.st=[{v:'home'}]},
 bkgo(){flush();const d=new Date(),p=x=>String(x).padStart(2,'0');Native.backup(`筆記本備份-${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}.zip`);return false},stop(){Native.cancel();top().t='正在取消…'},
 start(){S=seed();save();setCur('all');U=fresh('home')},rsgo(){Native.restore();return false},
 rsdo(){if(!Native.commitRestore())return say('手機空間不足，圖片搬不進來');const k=RS.S,had=S.notes.length;let c=0;for(const f of k.folders)if(!fo(f.id))S.folders.push(f);for(const n of k.notes){const o=no(n.id);if(!o){S.notes.push(n);c+=!n.del}else if(n.up>o.up){Object.assign(o,n);c+=!n.del}}S=clean({...S,exp:{...k.exp,...S.exp},rec:[...S.rec,...k.rec].slice(0,3),sort:had?S.sort:k.sort,fs:had?S.fs:k.fs,pr:had?S.pr:k.pr,bar:had?S.bar:k.bar});RS=null;setCur('all');U=fresh('home');save();flush();
  say(c?`還原完成，搬回 ${c} 則筆記`:'筆記都已經在這支手機裡了');if(S.notes.some(n=>!n.del&&next(n)<1/0)&&!Native.notifyOn())Native.askNotify()}
};
function rm(id,all){const u=under(id),nm=fo(id).n,pa=fo(id).p||'all';act(`「${nm}」已刪除`,()=>{S.notes.forEach(n=>{if(u.includes(n.f)){if(all&&!n.del)n.del=Date.now();else n.f=null}});S.folders=S.folders.filter(f=>!u.includes(f.id))});U.sh=[];if(u.includes(cur))setCur(pa);if(u.includes(U.f.fol))U.f.fol=null}
/* ---- events ---- */
let press,held=0;
app.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t){if(e.target.matches('.ed,main')&&top().v==='note')[...app.querySelectorAll('textarea[data-i]')].at(-1)?.focus();return}if(t.disabled)return;if(held){held=0;return}const r=A[t.dataset.a]({...t.dataset});if(r!==false)render(typeof r==='string'?r:null)});
app.addEventListener('pointerdown',e=>{held=0;const t=e.target.closest('.nc[data-a=note]');if(!t||U.sel)return;press=setTimeout(()=>{held=1;U.sel=[t.dataset.id];render()},500)});
for(const x of['pointerup','pointercancel','pointermove'])app.addEventListener(x,e=>{if(x!=='pointermove'||Math.abs(e.movementX)+Math.abs(e.movementY)>4)clearTimeout(press)});
app.addEventListener('contextmenu',e=>{if(e.target.closest('.nc,.cb,.sf,.tr'))e.preventDefault()});
/* 按住 0.4 秒後拖曳改資料夾順序。還沒按滿就移動，當成一般滑動。
   x：上方資料夾列；g：子資料夾格子；y：所有資料夾清單（只在同一層裡換） */
let dg=null,dgt,dg0;const dgEnd=()=>{clearTimeout(dgt);if(dg)cancelAnimationFrame(dg.raf);dg=null};
function dgItems(t){const box=(id,els)=>{const a=els[0].getBoundingClientRect(),z=els.at(-1).getBoundingClientRect();return{id,els,l:a.left,t:a.top,w:a.width,h:z.bottom-a.top}};
 if(t.matches('.cb'))return{m:'x',sc:$('.cbar'),its:[...app.querySelectorAll('.cb[data-id]')].map(e=>box(e.dataset.id,[e]))};
 if(t.matches('.sf'))return{m:'g',sc:$('main'),its:[...app.querySelectorAll('.sf')].map(e=>box(e.dataset.id,[e]))};
 const p=fo(t.dataset.row).p,rows=[...app.querySelectorAll('.tr[data-row]')];return{m:'y',sc:$('main'),its:kids(p).map(f=>{const u=under(f.id);return box(f.id,rows.filter(e=>u.includes(e.dataset.row)))})}}
const dgPut=(o,x,y,big)=>{for(const e of o.els)e.style.transform=x||y||big?`translate(${x}px,${y}px)${big?' scale(1.04)':''}`:''};
function dgLay(){const {m,sc,its,i}=dg,e=its[i],z=its.at(-1);let dx=dg.x-dg.x0+sc.scrollLeft-dg.sl,dy=dg.y-dg.y0+sc.scrollTop-dg.st,to=i;
 if(m==='g'){const d=o=>Math.hypot(o.l+o.w/2-e.l-e.w/2-dx,o.t+o.h/2-e.t-e.h/2-dy);to=its.reduce((b,o,j)=>d(o)<d(its[b])?j:b,i);
  its.forEach((o,j)=>{if(j===i)return;const k=j>i&&j<=to?j-1:j<i&&j>=to?j+1:j;dgPut(o,its[k].l-o.l,its[k].t-o.t)})}
 else{const L=m==='x'?'l':'t',W=m==='x'?'w':'h',gap=m==='x'?10:0,v=Math.max(its[0][L]-e[L],Math.min(z[L]+z[W]-e[W]-e[L],m==='x'?dx:dy));if(m==='x'){dx=v;dy=0}else{dy=v;dx=0}
  its.forEach((o,j)=>{if(j===i)return;const c=o[L]+o[W]/2,q=j>i&&e[L]+e[W]+v>c?-1:j<i&&e[L]+v<c?1:0;to-=q;const n=q*(e[W]+gap);dgPut(o,m==='x'?n:0,m==='y'?n:0)})}
 dg.to=to;dgPut(e,dx,dy,m!=='y')}
function dgScroll(){const {sc,m,x,y}=dg,q=sc.getBoundingClientRect(),X=m==='x',v=X?x<q.left+48?-6:x>q.right-48?6:0:y<q.top+48?-6:y>q.bottom-48?6:0;if(v&&dg.moved){if(X)sc.scrollLeft+=v;else sc.scrollTop+=v;dgLay()}dg.raf=requestAnimationFrame(dgScroll)}
app.addEventListener('touchstart',e=>{dgEnd();dg0=null;const t=e.target.closest('.cb[data-id],.sf,.tr[data-row]');if(!t||e.touches.length>1||sheet()||U.sel||e.target.closest('[data-a=fmenu],[data-a=tg]'))return;const x=e.touches[0].clientX,y=e.touches[0].clientY;dg0={x,y};
 dgt=setTimeout(()=>{if(!t.isConnected)return;const q=dgItems(t),id=t.dataset.id||t.dataset.row;dg={...q,i:q.its.findIndex(o=>o.id===id),x,y,x0:x,y0:y,sl:q.sc.scrollLeft,st:q.sc.scrollTop,moved:false};dg.to=dg.i;app.classList.add('dg');dg.its[dg.i].els.forEach(o=>o.classList.add('mv'));Native.buzz();dgLay();dg.raf=requestAnimationFrame(dgScroll)},400)},{passive:true});
app.addEventListener('touchmove',e=>{const p=e.touches[0];if(!dg){if(dg0&&Math.hypot(p.clientX-dg0.x,p.clientY-dg0.y)>8)clearTimeout(dgt);return}e.preventDefault();dg.x=p.clientX;dg.y=p.clientY;if(Math.hypot(dg.x-dg.x0,dg.y-dg.y0)>4)dg.moved=true;dgLay()},{passive:false});
/* 同一層的資料夾照 ids 重排，其他層不動 */
function reorder(p,ids){const q=ids.map(fo);S.folders=S.folders.map(f=>f.p===p?q.shift():f)}
app.addEventListener('touchend',e=>{if(!dg){dgEnd();return}e.preventDefault();const {m,its,i,to}=dg,ids=its.map(o=>o.id);dgEnd();
 if(to!==i){const [v]=ids.splice(i,1);ids.splice(to,0,v);act('資料夾順序已更新',()=>{if(m!=='x')return reorder(fo(v).p,ids);
  const old=barIds();reorder(null,ids.filter(fo));if(!ids.includes('none'))ids.splice(old.at(-1)==='none'?ids.length:old.indexOf('none'),0,'none');S.bar=ids.map(x=>fo(x)?'f':x)})}
 render()},{passive:false});
app.addEventListener('touchcancel',()=>{const d=dg;dgEnd();if(d)render()});
/* 看大圖：兩指縮放、拖動看細節、點一下放大或還原、沒放大時左右滑換張 */
let vz={k:1,x:0,y:0},vt=null;
function vPut(k,x,y){const e=$('.vw .im img'),a=$('.vw .im');if(!e)return;k=Math.max(1,Math.min(6,k));const mx=Math.max(0,(e.offsetWidth*k-a.clientWidth)/2),my=Math.max(0,(e.offsetHeight*k-a.clientHeight)/2);vz={k,x:Math.max(-mx,Math.min(mx,x)),y:Math.max(-my,Math.min(my,y))};e.style.transform=k===1?'':`translate(${vz.x}px,${vz.y}px) scale(${k})`}
const vAt=t=>{const q=$('.vw .im').getBoundingClientRect(),a=t[0],c=t[1]||a;return{x:(a.clientX+c.clientX)/2-q.left-q.width/2,y:(a.clientY+c.clientY)/2-q.top-q.height/2,d:Math.hypot(a.clientX-c.clientX,a.clientY-c.clientY)}};
app.addEventListener('click',e=>{if(!e.target.closest('.vw .im'))return;const p=vAt([e]);if(vz.k>1)vPut(1,0,0);else vPut(2.5,-p.x*1.5,-p.y*1.5)});
app.addEventListener('touchstart',e=>{vt=e.target.closest('.vw .im')?{...vAt(e.touches),n:e.touches.length,z:{...vz},multi:e.touches.length>1||!!vt?.multi&&e.touches.length>0}:null},{passive:true});
app.addEventListener('touchmove',e=>{if(!vt)return;const p=vAt(e.touches),z=vt.z;if(!vt.go&&vt.n===1&&Math.hypot(p.x-vt.x,p.y-vt.y)<8)return;e.preventDefault();vt.go=true;vt.dx=p.x-vt.x;vt.dy=p.y-vt.y;
 if(vt.n>1&&e.touches.length>1){const k=Math.max(1,Math.min(6,z.k*p.d/vt.d)),f=k/z.k;vPut(k,p.x-(vt.x-z.x)*f,p.y-(vt.y-z.y)*f)}else if(vz.k>1)vPut(z.k,z.x+vt.dx,z.y+vt.dy)},{passive:false});
app.addEventListener('touchend',e=>{if(!vt)return;if(e.touches.length){vt={...vAt(e.touches),n:e.touches.length,z:{...vz},multi:true};return}
 const v=vt;vt=null;if(v.go||v.multi)e.preventDefault();if(v.go&&!v.multi&&vz.k===1&&Math.abs(v.dx)>50&&Math.abs(v.dx)>Math.abs(v.dy)&&pics(N()).length>1){A.vgo({d:v.dx<0?1:-1});render()}},{passive:false});
app.addEventListener('touchcancel',()=>{vt=null});
let last=0;
app.addEventListener('input',e=>{const t=e.target;
 if(t.id==='q'){U.q=t.value;$('#res').innerHTML=results();$('#qx').hidden=!U.q;$('#ms').hidden=!(asked()&&find().length);return}
 if(t.id==='pq'){sheet().q=t.value;$('#pl').innerHTML=picklist(sheet());return}
 if(t.id==='fn'){sheet().n=t.value;$('[data-a=savef]').disabled=!t.value.trim();$('#fe').textContent='';return}
 if(top().v!=='note'||t.id==='tn')return;const n=N();if(Date.now()-last>900)snap();last=Date.now();
 if(t.id==='ti'){const[a,...r]=t.value.split('\n'),z=r.join(' ').trim();n.t=a;if(r.length){t.value=a;let i=n.b.findIndex(x=>x.k==='p');if(z)n.b[i].x=z+(n.b[i].x?'\n'+n.b[i].x:'');U.car={i,pos:z.length};touch(n);render(`textarea[data-i="${i}"]`);return}}else{const i=+t.dataset.i,x=n.b[i];
  if(x.k==='todo'&&t.value.includes('\n')){const[a,...r]=t.value.split('\n');x.x=a;if(!a&&!r.join('')){n.b.splice(i,1,P(''));tidy(n);U.car={i:Math.min(i,n.b.length-1),pos:0}}else{n.b.splice(i+1,0,T(r.join('')));U.car={i:i+1,pos:0}}touch(n);render(`textarea[data-i="${U.car.i}"]`);return}
  x.x=t.value;U.car={i,pos:t.selectionStart}}
 touch(n);grow()});
app.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){if(e.target.id==='ti'){e.preventDefault();app.querySelector('textarea[data-i]')?.focus()}else if(e.target.id==='tn'){A.addtag();render('#tn')}else if(e.target.id==='fn')$('[data-a=savef]').click()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){back();render()}});
document.addEventListener('selectionchange',()=>{const t=document.activeElement;if(t?.dataset?.i&&top().v==='note')U.car={i:+t.dataset.i,pos:t.selectionStart}});
/* ---- 手機那邊傳來的事 ---- */
/* 拍照時 App 可能被系統關掉，先記住要插在哪則筆記 */
let asked1=0;const want=()=>{localStorage.want=JSON.stringify({id:top().id,car:U.car,f:N().f})};
function remind(i,t){if(t<=Date.now())return say('這個時間已經過了，請選晚一點');const n=N();if(n?.b[i]?.k!=='todo')return;snap();n.b[i].r=t;n.b[i].d=false;touch(n);say(`${rw(t)} 會提醒你`);if(!Native.notifyOn()){asked1=1;Native.askNotify()}}
const show=id=>{if(top().v==='note'&&top().id===id){U.sh=[];return}leave();U=Object.assign(fresh('home'),{toast:U.toast});go({v:'note',id})};
const EV={
 saved({ok,seq:q}){full=!ok;if(q===seq&&!sv)dirty=!ok;svs();return false},
 say({m}){say(m)},resume(){if(top().v==='note'&&!U.sh.length)return false},
 images({files,failed}){if(files.length){let w={};try{w=JSON.parse(localStorage.want)}catch{}let n=no(w.id);if(!n||n.del){n={id:uid(),t:'',f:fo(w.f)?w.f:null,up:Date.now(),b:[P('')],tags:[],pin:false,del:0};S.notes.push(n);w.car=null}show(n.id);U.car=w.car;after(insert(G(...files)))}
  say(files.length?`已插入 ${files.length} 張`+(failed?`，${failed} 張打不開`:''):'這張圖片打不開，請換一張');flush()},
 time({t}){const s=sheet();if(s?.k!=='rem')return;remind(s.i,t);U.sh=[]},
 notify({ok}){if(!ok)say('通知沒有打開，時間到了不會提醒')},
 open({id}){const n=no(id);if(!n||n.del)return say('這則筆記已經刪除了');show(id)},
 backup(e){job(e,'正在打包…',()=>{B={at:e.at,to:e.to,name:e.name,...tot(S)};save();U.st=[{v:'home'},{v:'packed',miss:e.missing}]},'備份沒有完成，請再試一次或換個位置')},
 restore(e){job(e,'正在讀取備份…',()=>{RS={S:clean(e.S),at:e.at,to:e.to,name:e.name,missing:e.missing};go({v:'restore'})},'這個檔案打不開，請選「筆記本備份」開頭的檔案')}
};
function job(e,t,done,bad){const on=top().v==='packing';if(e.s==='start'){U.sh=[];U.toast=null;U.st.push({v:'packing',t,p:3})}else if(e.s==='p'){if(on)top().p=e.p}else{if(on)U.st.pop();if(e.s==='done')done();else say(e.s==='cancel'?'已取消':e.m||bad)}}
window.__native=(k,o)=>{if(EV[k](o)!==false)render()};
/* ---- 開始 ---- */
{const d=JSON.parse(Native.load());let m='';
 if(d.data){S=clean(d.data.S);const x=d.data.B;B=x&&typeof x==='object'&&x.at?{at:+x.at,to:String(x.to),name:String(x.name),n:+x.n||0,i:+x.i||0,f:+x.f||0}:null;
  const k=S.notes.length;S.notes=S.notes.filter(n=>!blank(n)&&!(n.del&&Date.now()-n.del>30*864e5));if(S.notes.length!==k)save();
  if(d.state==='bak')m='上次的資料沒有存好，已改用前一次開啟時的內容';else Native.sweep()}
 else{S={folders:[],notes:[],exp:{},sort:'d',rec:[]};if(d.state==='bad')m='筆記資料讀不出來，原始檔案有保留。請從備份還原'}
 U=fresh(d.data?'home':'welcome');if(m)say(m)}
window.__t={dated,S:()=>S,U:()=>U,B:()=>B};
render();Native.ready();
}
