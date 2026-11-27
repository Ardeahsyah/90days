var KEYS=["days-30","days-60","days-90"];
var P={
"days-30":{days:"Days 1–30",name:"Listen and learn",value:["Better together.","I listen and build relationships across Businesses, Functions and Process Excellence before changing anything."],
 stats:[[10,0,"<","%","delayed responses, down from 70% (CGC portal)"],[94,0,"","%","service request SLA, up from 88%, ~75,000 a month (RHB)"],[98,0,"","%","less time to prepare reports: 5 days to ~5 minutes (CGC)"]],
 dos:["Meet Global Process Owners, Process Element Owners, Domain Owners, Product Owners & Champions","Understand the current taxonomy, standards, roles and tooling, including ARIS","Baseline adoption, risks and dependencies"],
 pairs:[["Partner with Process Excellence, Global Process Owners and key stakeholders","CGC: mapped end-to-end processes in the guarantee system with business and technology owners. RHB: coached senior leaders on the CX 5-Year Roadmap."],
        ["Define and maintain taxonomy, standards and design principles","ARIS is new to me and I would learn it quickly. I have built the equivalent: a standard work repository at ZALORA and a central KPI data layer at CGC."]]},
"days-60":{days:"Days 31–60",name:"Design and align",value:["Do the right thing.","Clear ownership and controls are built in from the start, so accountability is never an afterthought."],
 stats:[[90,0,"","%","less manual report preparation (CGC Power BI)"],[16.9,1,"","%","non-value-added reporting removed (CGC)"],[95,0,"","%+","less process variation through SPC automation"]],
 dos:["Agree priorities and a roadmap with sponsors","Clarify roles for Global Process Owners, Element, Domain and Product Owners, and Champions","Draft governance routines, controls, a change request process and adoption metrics"],
 pairs:[["Operationalise Process Universe roles","RHB: led the Operations High-Performance Champions."],
        ["Establish governance, controls and change management for BAU","ZALORA: Standard Work Repository and an ISO 9001-based audit framework. CGC: controls and decision logic embedded in the core system."],
        ["Consistent metrics and accountability","CGC: one enterprise Power BI view of KPIs from application to recovery."]]},
"days-90":{days:"Days 61–90",name:"Launch and embed",value:["Never settle.","Adoption is where the work starts: I track what works, learn from what doesn’t, and keep improving in BAU."],
 stats:[[447,0,"","","ideas a year from 250+ employees (ZALORA)"],[500,0,"","+","employees trained in process improvement (RHB)"],[150,0,"","+","leaders and employees trained (CGC)"]],
 dos:["Pilot with one or two Businesses or Functions","Launch the Champions community with clear guidance and communications","Track adoption, risks and issues, escalate where needed, and hand over to BAU"],
 pairs:[["Build and engage the Process Universe community","ZALORA: Lean Champion Programme and a suggestion system that drives employee-led improvement."],
        ["Drive adoption across global teams","RHB: practices replicated in Singapore and Cambodia. ZALORA: standardised across Malaysia, Indonesia and the Philippines."],
        ["Track adoption and escalate","CGC: COO and Board performance dashboards."]]}
};
var nodes=document.getElementById("nodes"),panel=document.getElementById("panel"),prog=document.getElementById("prog");
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
KEYS.forEach(function(k,i){
  var b=el("button","node");b.setAttribute("role","tab");b.id="tab-"+k;
  b.appendChild(el("span","dot",String(i+1)));b.appendChild(el("span","d",P[k].days));b.appendChild(el("span","n",P[k].name));
  b.addEventListener("click",function(){location.hash=k;show(k)});nodes.appendChild(b);
});
function count(n,to,dec,pre,suf){
  var t0=null,dur=reduce?0:900;
  function f(ts){if(t0===null)t0=ts;var p=dur?Math.min((ts-t0)/dur,1):1,e=1-Math.pow(1-p,3);
    n.textContent=pre+(to*e).toFixed(dec)+suf;if(p<1)requestAnimationFrame(f)}
  requestAnimationFrame(f);
}
var shown=null;
function show(k){
  if(!P[k])k=KEYS[0];
  if(k===shown)return;shown=k;var p=P[k],i=KEYS.indexOf(k);
  prog.style.width="calc("+(i*33.333)+"% + 14px)";
  KEYS.forEach(function(x,j){var b=document.getElementById("tab-"+x);
    b.className="node"+(x===k?" on":"")+(j<i?" done":"");b.setAttribute("aria-selected",x===k?"true":"false");
    b.firstChild.textContent=j<i?"✓":String(j+1)});
  panel.setAttribute("aria-labelledby","tab-"+k);panel.textContent="";
  var s=el("div","stats"),n=0;
  p.stats.forEach(function(st){var d=el("div","rise");d.style.setProperty("--i",n++);var num=el("div","num",st[2]+"0"+st[3]);
    d.appendChild(num);d.appendChild(el("p","lab",st[4]));s.appendChild(d);count(num,st[0],st[1],st[2],st[3])});
  panel.appendChild(s);
  var c=el("div","cols"),l=el("div"),r=el("div");
  var h=el("h2","rise","What I’d do");h.style.setProperty("--i",n++);l.appendChild(h);
  var ul=el("ul","do");p.dos.forEach(function(x){var li=el("li","rise",x);li.style.setProperty("--i",n++);ul.appendChild(li)});l.appendChild(ul);
  var h2=el("h2","rise","How my experience fits the role");h2.style.setProperty("--i",n++);r.appendChild(h2);
  p.pairs.forEach(function(pr){var d=el("div","pair rise");d.style.setProperty("--i",n++);
    var q=el("p","req",pr[0]);d.appendChild(q);d.appendChild(el("p","proof",pr[1]));r.appendChild(d)});
  c.appendChild(l);c.appendChild(r);panel.appendChild(c);
  var f=el("div","foot rise");f.style.setProperty("--i",n++);
  var v=el("p","value");v.appendChild(el("b",null,p.value[0]+" "));v.appendChild(document.createTextNode(p.value[1]));f.appendChild(v);
  var nx=KEYS[(i+1)%3],bt=el("button","next",i<2?"Next: "+P[nx].name:"Back to the start");
  bt.addEventListener("click",function(){location.hash=nx;show(nx);});f.appendChild(bt);panel.appendChild(f);
}
panel.addEventListener("pointermove",function(e){var r=panel.getBoundingClientRect();
  panel.style.setProperty("--mx",(e.clientX-r.left)+"px");panel.style.setProperty("--my",(e.clientY-r.top)+"px")});
document.addEventListener("keydown",function(e){
  if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;
  var cur=KEYS.indexOf(location.hash.replace("#",""));if(cur<0)cur=0;
  var nx=e.key==="ArrowRight"?Math.min(cur+1,2):Math.max(cur-1,0);location.hash=KEYS[nx];show(KEYS[nx]);
});
window.addEventListener("hashchange",function(){show(location.hash.replace("#",""))});
show(location.hash.replace("#",""));
