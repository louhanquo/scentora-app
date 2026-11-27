// @ts-nocheck
/* DOM-driven runtime ported verbatim from the SCENTORA prototype. */
export function initScentora(): void {
const B=[
{id:"sunrise",name:"SUNRISE",fam:"Fresh · Citrus",col:"#F2D36B",dark:"#C99A22",tint:"light-dark(#fcf5dc,#2b2716)",shape:"oval",
 tag:"Bright, fresh and energetic — like the first open window of the morning.",
 mood:["Daytime","Office-friendly","Spring & summer","Light"],
 notes:[["Top","Bergamot, lemon zest","The sparkling first impression when you put the bracelet on."],["Heart","Neroli, green mandarin","A softer, juicy citrus that carries the scent through the day."],["Base","Light white musk","A clean finish so the citrus does not feel sharp."]],
 inten:2,long:2,
 pairs:[["ocean","Morning Coast","Citrus meets sea breeze: the freshest combination in the collection.","2 Sunrise + 1 Ocean"],["bloom","Garden Light","Bergamot lifts the rose and makes it feel lighter and younger.","1 Sunrise + 2 Bloom"],["earth","Citrus Grove","Woody notes anchor the citrus so it lasts and feels more grown-up.","2 Sunrise + 1 Earth"]],
 img:["Imagine opening a window on a bright morning. Cool air and the smell of fresh citrus come in.","Picture sunlight on your face. With each breath in, the bergamot feels a little brighter.","Imagine peeling a fresh orange. Let that clear, simple scent fill your attention."],
 allerg:"Limonene, Linalool, Citral",shellc:"Milky yellow, oval",
 insert:"Approx. 3–4 weeks (citrus notes are the most volatile)"},
{id:"bloom",name:"BLOOM",fam:"Floral",col:"#E8A8B8",dark:"#B9667C",tint:"light-dark(#fbe9ee,#2c1a20)",shape:"round",
 tag:"Soft, floral and expressive — a bouquet you wear rather than spray.",
 mood:["Day to evening","Romantic","All year","Medium"],
 notes:[["Top","Pink pepper, pear","A gentle sparkle that opens the flowers."],["Heart","Rose, jasmine","The character of the bead: rounded, soft and feminine-to-neutral."],["Base","Soft musk, light amber","Makes the floral feel warm and close to the skin."]],
 inten:3,long:3,
 pairs:[["sunrise","Garden Light","Citrus freshness makes the rose feel airy and daytime-ready.","2 Bloom + 1 Sunrise"],["earth","Rose Wood","Cedarwood gives the flowers depth — great for evenings.","1 Bloom + 1 Earth"],["ocean","Petal Breeze","A clean, powdery mix for people who like florals subtle.","1 Bloom + 2 Ocean"]],
 img:["Imagine walking slowly through a garden in early summer. Roses are opening around you.","Picture soft petals in your hand. Breathe in the rose and jasmine, gently, without hurry.","Imagine warm evening light over the flowers. Everything around you is quiet and soft."],
 allerg:"Citronellol, Geraniol, Linalool",shellc:"Blush pink, round",
 insert:"Approx. 4–5 weeks"},
{id:"earth",name:"EARTH",fam:"Woody · Green",col:"#5E8B6E",dark:"#2F5A41",tint:"light-dark(#e6efe8,#17251d)",shape:"capsule",
 tag:"Warm, earthy and grounded — a walk through a forest after the rain.",
 mood:["Evening","Calm & understated","Autumn & winter","Warm"],
 notes:[["Top","Green leaves, cardamom","Fresh and green before the woods come through."],["Heart","Cedarwood, vetiver","Dry, clean woods — the backbone of the bead."],["Base","Amber accord, moss","A warm, lasting base that holds the other beads together."]],
 inten:3,long:4,
 pairs:[["ocean","Driftwood","Woods and sea air: relaxed, modern and gender-neutral.","1 Earth + 2 Ocean"],["bloom","Rose Wood","Floral softness on a woody base — elegant for evenings.","1 Earth + 1 Bloom"],["sunrise","Citrus Grove","Citrus brightens the woods for a fresh daytime version.","1 Earth + 2 Sunrise"]],
 img:["Imagine standing in a forest just after the rain. The air smells of wet leaves and wood.","Picture tall cedar trees around you. Your feet are steady on the soft ground.","Imagine moss under your hand, cool and quiet. Let the woody scent ground you."],
 allerg:"Limonene, Linalool, Coumarin",shellc:"Sage to forest green, capsule",
 insert:"Approx. 5–6 weeks (woody notes last longest)"},
{id:"ocean",name:"OCEAN",fam:"Fresh · Clean",col:"#7FB3D5",dark:"#3D6F95",tint:"light-dark(#e5f0f8,#15212b)",shape:"sphere",
 tag:"Clean, airy and understated — like fresh laundry drying in the sea breeze.",
 mood:["Every day","Office-friendly","Summer","Light"],
 notes:[["Top","Sea salt, cucumber","Cool and airy, never sweet."],["Heart","Water lily, cotton accord","The “clean skin” heart of the bead."],["Base","Clean musk, driftwood","Soft and close to the skin; easy to combine."]],
 inten:2,long:3,
 pairs:[["sunrise","Morning Coast","Adds energy and sparkle to the clean sea notes.","2 Ocean + 1 Sunrise"],["earth","Driftwood","A woody base makes Ocean last longer and feel deeper.","2 Ocean + 1 Earth"],["bloom","Petal Breeze","A hint of rose for a soft, powdery clean scent.","2 Ocean + 1 Bloom"]],
 img:["Imagine sitting on a beach early in the morning. A light breeze comes in from the sea.","Picture slow waves rolling in and out — the same rhythm as your breath.","Imagine fresh linen drying in the wind by the water. Clean, light, and calm."],
 allerg:"Linalool, Limonene, Hexyl cinnamal",shellc:"Ocean blue, smooth sphere",
 insert:"Approx. 4–5 weeks"}
];
const byId=Object.fromEntries(B.map(b=>[b.id,b]));
const lvl=["","Very soft","Soft","Medium","Strong","Very strong"];
const lng=["","Short","Short–medium","Medium","Long","Very long"];

function beadSvg(b,uid){
  const g=`g${uid}`,h=`h${uid}`,s=`s${uid}`;
  let body;
  if(b.shape==="oval") body=`<ellipse cx="160" cy="150" rx="118" ry="92" fill="url(#${g})"/>`;
  else if(b.shape==="capsule") body=`<rect x="58" y="78" width="204" height="144" rx="72" fill="url(#${g})"/>`;
  else body=`<circle cx="160" cy="150" r="${b.shape==="round"?102:108}" fill="url(#${g})"/>`;
  return `<svg viewBox="0 0 320 300" role="img" aria-label="${b.name} bead">
  <defs><radialGradient id="${g}" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="${b.col}"/><stop offset="1" stop-color="${b.dark}"/></radialGradient>
  <radialGradient id="${s}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="${h}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
  <ellipse cx="160" cy="268" rx="120" ry="16" fill="url(#${s})"/>
  <path d="M0 150 H320" stroke="#b9bcc0" stroke-width="10" stroke-linecap="round" opacity=".9"/>
  <path d="M0 147 H320" stroke="#fff" stroke-width="2" opacity=".7"/>
  ${body}
  <ellipse cx="122" cy="104" rx="46" ry="22" fill="url(#${h})" transform="rotate(-18 122 104)"/>
  <circle cx="160" cy="150" r="13" fill="${b.dark}" opacity=".35"/>
  <g transform="translate(222 196)" opacity=".9"><circle r="22" fill="#1F3D33"/><path d="M-8 -6a10 10 0 0 1 0 12M-2 -10a16 16 0 0 1 0 20M4 -13a21 21 0 0 1 0 26" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></g>
  </svg>`;
}
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

document.getElementById("tabs").innerHTML=B.map(b=>`<a href="#${b.id}" data-id="${b.id}"><span class="dot" style="background:${b.col}"></span>${b.name}</a>`).join("");

document.getElementById("beads").innerHTML=B.map((b,i)=>`
<section class="bead" id="bead-${b.id}" style="--a:${b.col};--a2:${b.dark};--tint:${b.tint}">
 <div class="ptop"><span class="logo">SCENTORA</span><span>Digital bead passport · ${b.name}</span></div>
 <div class="hero">
  <div>${beadSvg(b,i)}</div>
  <div>
   <p class="fam">Scent family · ${b.fam}</p>
   <h1>${b.name}</h1>
   <p class="tag">${b.tag}</p>
   <div class="chips">${b.mood.map(m=>`<span class="chip">${m}</span>`).join("")}</div>
   <button class="go" data-moment="${b.id}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg>Start a scent ritual</button>
   <p class="ponly">Scent moment: tap the bead to start a guided breathing break with ${b.name} on your phone.</p>
  </div>
 </div>

 <div class="band grid2">
  <div>
   <h2>How it smells</h2>
   <div class="notes">${b.notes.map(n=>`<div class="note"><div><b>${n[0]} notes</b></div><div>${n[1]}<br><span>${n[2]}</span></div></div>`).join("")}</div>
  </div>
  <div>
   <h2>What it does</h2>
   <p style="margin-top:0">A small scent insert inside the bead slowly releases the fragrance. You notice it when you move your wrist or bring it close — subtle enough for the office, no spraying or reapplying needed.</p>
   <div class="meter"><div class="lab"><span>Intensity</span><b>${lvl[b.inten]}</b></div><div class="bar"><i style="width:${b.inten*20}%"></i></div></div>
   <div class="meter"><div class="lab"><span>Longevity per insert</span><b>${lng[b.long]}</b></div><div class="bar"><i style="width:${b.long*20}%"></i></div></div>
   <p class="small">${b.insert}. Target values for the prototype; real performance will be confirmed in wear tests.</p>
  </div>
 </div>

 <div class="band">
  <h2>Works best with</h2>
  <div class="pairs">${b.pairs.map(p=>{const o=byId[p[0]];return `<article class="pair"><div class="duo"><span class="dot" style="background:${b.col}"></span><span aria-hidden="true">+</span><span class="dot" style="background:${o.col}"></span><b style="margin-left:4px">${o.name}</b></div><h3>${p[1]}</h3><p>${p[2]}</p><span class="ratio">Try: ${p[3]}</span></article>`}).join("")}</div>
  <p class="small" style="margin-top:10px">Tip: use up to 3 scented beads at once. More beads of one family make that family lead the mix.</p>
 </div>

 <div class="band grid2">
  <div>
   <h2>Product passport</h2>
   <table class="facts"><tbody>
    <tr><th>Bead</th><td>${b.name} · ${b.shellc}</td></tr>
    <tr><th>Bead shell</th><td>Recycled polymer<span class="status pend">recycled share under verification</span></td></tr>
    <tr><th>Scent insert</th><td>Replaceable, sealed carrier — separable from the shell</td></tr>
    <tr><th>NFC tag</th><td>Passive NFC tag, no battery; designed to be removable for recycling</td></tr>
    <tr><th>Origin</th><td>Moulding and filling partner<span class="status pend">under verification</span></td></tr>
    <tr><th>Declared allergens</th><td>${b.allerg}<span class="status ok">EU-labelled</span></td></tr>
    <tr><th>Batch</th><td>SC-${b.name.slice(0,3)}-2026-PROTO</td></tr>
   </tbody></table>
   <p class="small">We only publish claims we can prove. Anything not yet verified is labelled as such.</p>
  </div>
  <div>
   <h2>Care, refill & end of life</h2>
   <ol class="steps">
    <li><b>Care:</b> keep away from water, sunlight and heat; do not spray perfume onto the bead. Store in the pouch.</li>
    <li><b>Refill:</b> when the scent fades, twist the bead open and swap the insert (refill approx. €3.90–6.90 or by subscription).</li>
    <li><b>Skin:</b> stop wearing if irritation occurs; check the allergen list above if you have sensitive skin.</li>
    <li><b>End of life:</b> send old inserts and beads back free of charge — we separate shell, insert and NFC tag for reuse or recycling.</li>
   </ol>
  </div>
 </div>
</section>`).join("");

const tabs=[...document.querySelectorAll(".tabs a")];
function show(){
  const id=byId[location.hash.slice(1)]?location.hash.slice(1):"sunrise";
  document.querySelectorAll(".bead").forEach(s=>s.classList.toggle("on",s.id==="bead-"+id));
  tabs.forEach(a=>a.setAttribute("aria-current",a.dataset.id===id));
}
window.addEventListener("hashchange",show);show();

/* ---- Scent moment ---- */
const M=document.getElementById("moment"),orb=document.getElementById("orb"),ph=document.getElementById("phase"),
 clk=document.getElementById("clock"),cap=document.getElementById("cap"),bStart=document.getElementById("mstart"),
 bReset=document.getElementById("mreset"),bVoice=document.getElementById("mvoice");
const synth=("speechSynthesis" in window)?window.speechSynthesis:null;
if(!synth){bVoice.style.display="none"}
let cur=B[0],mins=3,total=180,left=180,el=0,tick=null,running=false,voice=!!synth,said=new Set(),actx=null,lastFocus=null;
const fmt=t=>`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`;
const MODES={
 calm:{label:"Calm breathing",min:3,pat:[4,6],desc:"Slow breathing with your scent as an anchor.",
  start:b=>[[0,"Welcome. Sit comfortably, let your shoulders drop, and rest your hands in your lap."],[12,`Lift your wrist close to your face. Notice the scent of ${b.name}: ${nn(b)}.`],[30,"Follow the bead. Breathe in through your nose for four\u2026 and slowly out for six."],[55,b.img[0]]],
  rot:b=>[b.img[1],"If your mind wanders, that is fine. Gently come back to the scent and your breath.",b.img[2],"Notice how the scent changes a little with every breath. Just observe it.","Let each breath out be a little longer than the breath in."],
  close:"Slowly come back. Move your fingers and toes. Notice the room around you.",end:b=>`Your scent moment is complete. Take ${b.name} with you into the rest of your day.`},
 desk:{label:"Desk reset",min:2,pat:[4,4],desc:"A quick stretch-and-breathe break between tasks.",
  start:b=>[[0,"Time for a short reset. Sit up tall and put both feet flat on the floor."],[10,`Bring your wrist up and take one slow breath of ${b.name}.`],[24,"Roll your shoulders back, slowly, three times."],[42,"Gently tilt your head to the right\u2026 and then to the left."],[62,"Stretch both arms up above your head as you breathe in."],[80,"Let your arms float down as you breathe out."]],
  rot:b=>["Look away from your screen and find something far away. Rest your eyes on it.","Open and close your hands a few times.",`One more slow breath of ${b.name}.`,"Turn gently to the right in your chair, then to the left."],
  close:"Shake out your hands. Notice how you feel now.",end:b=>"Reset done. Back to it \u2014 fresh and ready."},
 evening:{label:"Evening wind-down",min:5,pat:[4,7],desc:"Slow down at the end of the day.",
  start:b=>[[0,"Welcome to your evening wind-down. If you can, dim the lights and put your phone face down after starting."],[14,`Bring your wrist close and breathe in ${b.name}. Let it mark the end of your day.`],[32,"Breathe in for four\u2026 and let a long, slow breath out for seven."],[60,"Notice the weight of your body. Let the chair or bed hold you."]],
  rot:b=>["Think of one thing from today that you can let go of now. Breathe it out.",b.img[1],"Relax your forehead, your jaw, your shoulders.",b.img[2],"There is nothing else you need to do right now."],
  close:"Stay with the scent for a few more breaths, as slowly as you like.",end:b=>"Your wind-down is complete. Have a good evening."},
 thanks:{label:"Gratitude moment",min:3,pat:[4,6],desc:"Reflection prompts \u2014 let your scent mark the memory.",
  start:b=>[[0,"Welcome. Sit comfortably and take one slow breath."],[12,`Breathe in ${b.name}. We will use this scent to remember this moment.`],[30,"Think of one good moment from today, however small. Stay with it."],[60,"Who made you smile recently? Picture them for a moment."]],
  rot:b=>["Name one thing you are looking forward to.","Think of something your body did for you today.","Remember a place where you felt at home.",`Breathe in ${b.name} and connect it with that feeling.`],
  close:"Pick one of these thoughts to take with you.",end:b=>"Your gratitude moment is complete. Next time you smell this scent, remember it."}
};
const nn=b=>{const n=b.notes.map(x=>x[1].split(",")[0].trim().toLowerCase());return `${n[0]}, ${n[1]} and ${n[2]}`};
let mode="calm";
function plan(b,T){
  const m=MODES[mode],c=m.start(b).filter(([t])=>t<T-30),rot=m.rot(b);
  let t=(c.length?c[c.length-1][0]:0)+40,i=0;while(t<T-35){c.push([t,rot[i%rot.length]]);t+=Math.max(35,Math.round((T-130)/5));i++}
  c.push([Math.max(T-25,T*0.8|0),m.close]);c.push([T,m.end(b)]);return c;
}
let cues=[];
function say(t){cap.textContent=t;if(voice&&synth){synth.cancel();const u=new SpeechSynthesisUtterance(t);u.rate=.88;u.pitch=1;u.lang="en-GB";
  const v=synth.getVoices().find(v=>/en(-|_)GB/i.test(v.lang))||synth.getVoices().find(v=>/^en/i.test(v.lang));if(v)u.voice=v;synth.speak(u)}}
function chime(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain();
  o.type="sine";o.frequency.value=528;g.gain.setValueAtTime(.0001,actx.currentTime);g.gain.exponentialRampToValueAtTime(.25,actx.currentTime+.05);
  g.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+2.4);o.connect(g).connect(actx.destination);o.start();o.stop(actx.currentTime+2.5)}catch(e){}}
function breathe(){const [a,o]=MODES[mode].pat,k=el%(a+o);orb.style.setProperty("--ti",a+"s");orb.style.setProperty("--to",o+"s");
  if(k===0){orb.classList.remove("out");orb.classList.add("in");ph.textContent="Breathe in"}else if(k===a){orb.classList.remove("in");orb.classList.add("out");ph.textContent="Breathe out"}
  else if(!orb.classList.contains("in")&&!orb.classList.contains("out")){orb.classList.add(k<a?"in":"out");ph.textContent=k<a?"Breathe in":"Breathe out"}}
function step(){el++;left=total-el;clk.textContent=fmt(Math.max(left,0));breathe();
  for(const [t,txt] of cues){if(el>=t&&!said.has(t)){said.add(t);say(txt)}}
  if(left<=0){stop();chime();ph.textContent="Done";orb.classList.remove("in","out");bStart.textContent="Start again";el=0;said.clear()}}
function start(){if(running){pause();return}running=true;bStart.textContent="Pause";
  if(el===0){cues=plan(cur,total);chime();for(const [t,txt] of cues){if(t===0){said.add(0);say(txt)}}}
  breathe();tick=setInterval(step,1000)}
function pause(){running=false;clearInterval(tick);bStart.textContent="Resume";ph.textContent="Paused";if(synth)synth.cancel()}
function stop(){running=false;clearInterval(tick);if(synth)synth.cancel()}
function reset(){stop();el=0;said.clear();left=total;clk.textContent=fmt(total);bStart.textContent="Start";ph.textContent="Ready";
  orb.classList.remove("in","out");const m=MODES[mode];document.getElementById("mdesc").textContent=`${m.desc} Breathe in ${m.pat[0]}, out ${m.pat[1]}.`;
  cap.textContent=`${m.label} with ${cur.name}. Choose a length and press Start.`}
const modesEl=document.getElementById("modes");
modesEl.innerHTML=Object.entries(MODES).map(([k,m])=>`<button data-mode="${k}" aria-pressed="${k==="calm"}">${m.label}</button>`).join("");
function setMode(k){mode=k;modesEl.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.mode===k));
  const d=MODES[k].min;document.querySelectorAll("#durs button").forEach(x=>x.setAttribute("aria-pressed",+x.dataset.m===d));mins=d;total=d*60;reset()}
modesEl.addEventListener("click",e=>{const b=e.target.closest("button");if(b)setMode(b.dataset.mode)});
function open(id){cur=byId[id];M.style.setProperty("--mc",cur.col);M.style.setProperty("--md",cur.dark);
  document.getElementById("mtitle").textContent=`Scent moment · ${cur.name}`;lastFocus=document.activeElement;
  M.classList.add("open");document.body.style.overflow="hidden";setMode(mode);bStart.focus()}
function close(){stop();M.classList.remove("open");document.body.style.overflow="";if(lastFocus)lastFocus.focus()}
document.querySelectorAll("[data-moment]").forEach(b=>b.addEventListener("click",()=>open(b.dataset.moment)));
document.getElementById("mclose").addEventListener("click",close);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&M.classList.contains("open"))close()});
bStart.addEventListener("click",start);bReset.addEventListener("click",reset);
bVoice.addEventListener("click",()=>{voice=!voice;bVoice.textContent=`Voice: ${voice?"on":"off"}`;bVoice.setAttribute("aria-pressed",voice);if(!voice&&synth)synth.cancel()});
document.querySelectorAll("#durs button").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll("#durs button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  mins=+b.dataset.m;total=mins*60;reset()}));


/* ---- tool nav ---- */
document.querySelectorAll("[data-go]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();document.getElementById(a.dataset.go).scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}));
document.getElementById("ritpick").innerHTML=B.map(b=>`<button data-moment="${b.id}"><span class="dot" style="background:${b.col}"></span>${b.name}</button>`).join("");
document.querySelectorAll("#ritpick [data-moment]").forEach(b=>b.addEventListener("click",()=>open(b.dataset.moment)));

/* ---- builder ---- */
let mix=["sunrise","ocean"];
const pairName=(x,y)=>{const a=byId[x].pairs.find(p=>p[0]===y);return a?a[1]:null};
const mp=document.getElementById("mixpick"),bg=document.getElementById("bangle"),mr=document.getElementById("mixres");
mp.innerHTML=B.map(b=>`<button data-add="${b.id}"><span class="dot" style="background:${b.col}"></span>+ ${b.name}</button>`).join("")+`<button data-clear="1">Clear</button>`;
mp.addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;if(t.dataset.clear)mix=[];else if(mix.length<3)mix.push(t.dataset.add);drawMix()});
bg.addEventListener("click",e=>{const g=e.target.closest(".slot");if(g){mix.splice(+g.dataset.i,1);drawMix()}});
bg.addEventListener("keydown",e=>{const g=e.target.closest(".slot");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();mix.splice(+g.dataset.i,1);drawMix()}});
function drawMix(){
  const xs=[150,260,370];
  let svg=`<defs>${B.map(b=>`<radialGradient id="mg-${b.id}" cx="36%" cy="30%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".28" stop-color="${b.col}"/><stop offset="1" stop-color="${b.dark}"/></radialGradient>`).join("")}</defs>
  <ellipse cx="260" cy="150" rx="220" ry="10" fill="#000" opacity=".08"/>
  <path d="M20 85 Q260 40 500 85" fill="none" stroke="#b9bcc0" stroke-width="9" stroke-linecap="round"/>
  <path d="M20 82 Q260 37 500 82" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>`;
  xs.forEach((x,i)=>{const y=62+Math.abs(i-1)*8,id=mix[i];
    svg+=id?`<g class="slot" data-i="${i}" tabindex="0" role="button" aria-label="Remove ${byId[id].name}"><circle cx="${x}" cy="${y}" r="40" fill="url(#mg-${id})"/><ellipse cx="${x-12}" cy="${y-16}" rx="15" ry="7" fill="#fff" opacity=".5"/><text x="${x}" y="${y+64}" text-anchor="middle" font-size="18" fill="currentColor">${byId[id].name}</text></g>`
           :`<circle cx="${x}" cy="${y}" r="38" fill="none" stroke="#b9bcc0" stroke-dasharray="5 6" stroke-width="2"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" fill="#8a948f">empty</text>`});
  bg.innerHTML=svg;
  if(!mix.length){mr.innerHTML=`<p class="small">Add beads to see your scent profile.</p>`;return}
  const cnt={};mix.forEach(i=>cnt[i]=(cnt[i]||0)+1);
  const ord=Object.entries(cnt).sort((a,b)=>b[1]-a[1]),lead=byId[ord[0][0]];
  let name;
  if(ord.length===1)name=`Pure ${lead.name}`;
  else if(ord.length===2)name=pairName(ord[0][0],ord[1][0])||`${lead.name} Blend`;
  else name=ord.every(o=>o[1]===1)?"Custom Trio":`${lead.name} Signature Blend`;
  const inten=mix.reduce((s,i)=>s+byId[i].inten,0)/mix.length,lon=Math.max(...mix.map(i=>byId[i].long));
  const words=[...new Set(mix.flatMap(i=>byId[i].mood.slice(0,2)))].slice(0,4);
  mr.innerHTML=`<h3>${name}</h3><p style="margin:0">${lead.tag}</p>
   <div class="prof">${ord.map(([i,n])=>`<div class="row"><span>${byId[i].name}</span><div class="bar"><i style="width:${n/mix.length*100}%;background:${byId[i].dark}"></i></div><span>${Math.round(n/mix.length*100)}%</span></div>`).join("")}</div>
   <div class="chips">${words.map(w=>`<span class="chip">${w}</span>`).join("")}<span class="chip">Intensity: ${lvl[Math.round(inten)]}</span><span class="chip">Lasts: ${lng[lon]}</span></div>
   <p class="price">${mix.length===3?"Your mix fits the <b>starter set</b>: bangle + 3 beads, \u20ac29.90\u201339.90 (concept price).":`Add ${3-mix.length} more bead${mix.length===2?"":"s"} to complete a starter set.`}</p>
   <button class="btn pri" data-moment="${lead.id}">Start a ritual with this mix</button>`;
  mr.querySelector("[data-moment]").addEventListener("click",()=>open(lead.id));
}
drawMix();

/* ---- quiz ---- */
const Q=[["Who is it for?",[["Me",{}],["A gift for someone",{}]]],
 ["Pick a place you'd love to be right now.",[["A sunny terrace in the morning",{sunrise:2}],["A rose garden",{bloom:2}],["A quiet forest",{earth:2}],["A windy beach",{ocean:2}]]],
 ["Which style fits best?",[["Bright and energetic",{sunrise:2,ocean:1}],["Soft and romantic",{bloom:2}],["Calm and understated",{earth:1,ocean:2}],["Warm and grounded",{earth:2,bloom:1}]]],
 ["When will it be worn most?",[["At work or university",{ocean:1,sunrise:1}],["Evenings out",{bloom:1,earth:2}],["Weekends outdoors",{sunrise:1,earth:1}],["Every day, all day",{ocean:2}]]],
 ["Which colour catches the eye?",[["Sunny yellow",{sunrise:2}],["Blush pink",{bloom:2}],["Forest green",{earth:2}],["Ocean blue",{ocean:2}]]]];
let qi=0,score={},gift=false;const qz=document.getElementById("quiz");
function quiz(){
  if(qi<Q.length){const [q,os]=Q[qi];
    qz.innerHTML=`<div class="qbar"><i style="width:${qi/Q.length*100}%"></i></div><p class="qstep">Question ${qi+1} of ${Q.length}</p><p class="qq">${q}</p><div class="opts">${os.map((o,i)=>`<button class="opt" data-o="${i}">${o[0]}</button>`).join("")}</div>`;
    qz.querySelectorAll(".opt").forEach(b=>b.addEventListener("click",()=>{const o=os[+b.dataset.o];if(qi===0)gift=b.dataset.o==="1";
      for(const k in o[1])score[k]=(score[k]||0)+o[1][k];qi++;quiz()}));return}
  const r=B.map(b=>[b.id,score[b.id]||0]).sort((a,b)=>b[1]-a[1]),top=byId[r[0][0]],sec=byId[r[1][0]];
  const pn=pairName(top.id,sec.id);
  qz.innerHTML=`<div class="qbar"><i style="width:100%"></i></div><p class="qstep">${gift?"Our gift suggestion":"Your match"}</p>
   <p class="qq"><span class="dot" style="display:inline-block;width:20px;height:20px;vertical-align:-2px;background:${top.col}"></span> ${top.name} \u2014 ${top.fam}</p>
   <p style="margin-top:0">${top.tag}</p>
   <p>Complete the set with <b>${sec.name}</b>${pn?` for the \u201c${pn}\u201d combination`:""}.${gift?" Tip: the gift box includes a spare insert and an easy scent exchange.":""}</p>
   <div class="pick"><a class="btn pri" href="#${top.id}">See ${top.name}</a><button class="btn" id="qmix">Put in my bracelet</button><button class="btn" id="qagain">Start again</button></div>`;
  document.getElementById("qmix").addEventListener("click",()=>{mix=[top.id,top.id,sec.id];drawMix();document.getElementById("t-mix").scrollIntoView()});
  document.getElementById("qagain").addEventListener("click",()=>{qi=0;score={};quiz()});
  qz.querySelector("a.btn").addEventListener("click",()=>setTimeout(()=>window.scrollTo(0,0),0));
}
quiz();

/* ---- refill ---- */
const LIFE={sunrise:25,bloom:32,earth:39,ocean:32};
const rb=document.getElementById("rbead"),rd=document.getElementById("rdate"),ro=document.getElementById("rout");
rb.innerHTML=B.map(b=>`<option value="${b.id}">${b.name}</option>`).join("");
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const today=()=>{const d=new Date();return d.toISOString().slice(0,10)};
function loadR(){rd.value=store.get("scentora-refill-"+rb.value)||today();drawR()}
function drawR(){
  const b=byId[rb.value],start=new Date(rd.value+"T12:00:00"),now=new Date();
  if(isNaN(start)){ro.innerHTML="";return}
  const used=Math.max(0,Math.floor((now-start)/864e5)),life=LIFE[b.id],left=Math.max(0,life-used),pct=Math.round(left/life*100);
  const end=new Date(start.getTime()+life*864e5).toLocaleDateString("en-GB",{day:"numeric",month:"long"});
  ro.innerHTML=`<div class="days">${left} days</div><p style="margin:4px 0 8px">of ${b.name} scent left (about ${pct}%). Estimated refill date: <b>${end}</b>.</p>
   <div class="bar"><i style="width:${pct}%;background:${b.dark}"></i></div>
   <p class="small">${left===0?"Time for a new insert \u2014 twist the bead open and swap it. Send the old one back with the free take-back label.":left<=7?"Running low. Order a refill insert (approx. \u20ac3.90\u20136.90) or check your subscription.":"Estimate based on the prototype target of "+b.insert.toLowerCase()+"."}</p>`;
}
rb.addEventListener("change",loadR);rd.addEventListener("change",()=>{store.set("scentora-refill-"+rb.value,rd.value);drawR()});
loadR();

}
