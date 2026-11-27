"use client";

import { useEffect } from "react";
import { initScentora } from "@/lib/scentora";

export default function ScentoraApp() {
  useEffect(() => {
    const el = document.getElementById("beads");
    if (!el || el.dataset.ready) return; // guards React strict-mode double mount
    el.dataset.ready = "1";
    initScentora();
  }, []);

  return (
    <>
<header className="top"><span className="logo">SCENTORA</span><span className="nfc"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 8a8 8 0 0 1 0 8M10 5a13 13 0 0 1 0 14M14 3a17 17 0 0 1 0 18"/></svg>Digital bead passport · opened via NFC</span></header>
<nav className="tabs" id="tabs" aria-label="Choose a bead"></nav>
<nav className="toolnav" aria-label="Tools"><a href="#" data-go="t-rituals">Scent rituals</a><a href="#" data-go="t-mix">Build your bracelet</a><a href="#" data-go="t-quiz">Find your scent</a><a href="#" data-go="t-refill">Refill tracker</a></nav>
<main id="beads"></main>
<div className="tools">
 <section className="band" id="t-rituals">
  <h2>Scent rituals</h2>
  <p className="lead">Short guided routines that use your bracelet as an anchor. Pick a bead, then choose a ritual inside: calm breathing, a desk reset, an evening wind-down or a gratitude moment.</p>
  <div className="pick" id="ritpick"></div>
 </section>
 <section className="band" id="t-mix">
  <h2>Build your bracelet</h2>
  <p className="lead">Tap beads to add them to your bangle (up to 3). Tap a bead on the bangle to remove it. See how your mix will smell.</p>
  <div className="tbox">
   <div className="pick" id="mixpick"></div>
   <svg className="bangle" id="bangle" viewBox="0 0 520 170" role="img" aria-label="Your bangle"></svg>
   <div className="mixres" id="mixres" aria-live="polite"></div>
  </div>
 </section>
 <section className="band" id="t-quiz">
  <h2>Find your scent</h2>
  <p className="lead">Four quick questions — for yourself or when choosing a gift.</p>
  <div className="tbox" id="quiz"></div>
 </section>
 <section className="band" id="t-refill">
  <h2>Refill tracker</h2>
  <p className="lead">Enter when you put in a new scent insert and see roughly how much scent is left. Saved only in this browser.</p>
  <div className="tbox">
   <div className="rf"><label>Bead<select id="rbead"></select></label><label>Insert started on<input type="date" id="rdate" /></label></div>
   <div id="rout" aria-live="polite"></div>
  </div>
 </section>
</div>
<div id="moment" role="dialog" aria-modal="true" aria-labelledby="mtitle">
 <div className="mhead"><h2 id="mtitle">Scent ritual</h2><button className="x" id="mclose" aria-label="Close">×</button></div>
 <div className="modes" id="modes"></div>
 <p className="mdesc" id="mdesc"></p>
 <div className="stage"><div className="ring"></div><div className="orb" id="orb"></div><span className="phase" id="phase">Ready</span></div>
 <div className="clock" id="clock">3:00</div>
 <p className="cap" id="cap" aria-live="polite"></p>
 <p className="who">Your SCENTORA guide</p>
 <div className="durs" id="durs" aria-label="Length"><button data-m="1">1 min</button><button data-m="3" aria-pressed="true">3 min</button><button data-m="5">5 min</button><button data-m="10">10 min</button></div>
 <div className="ctl"><button className="main" id="mstart">Start</button><button id="mreset">Reset</button><button id="mvoice" aria-pressed="true">Voice: on</button></div>
 <p className="mnote">Bring the bracelet close to your face and follow the bead’s rhythm. A calm break for everyday life — not a medical treatment.</p>
</div>
<footer className="foot"><b>SCENTORA</b> — Wear your colours. Create your scent. Make it yours.<br />Prototype passport for a student concept (Sustainable Value Creation). Ingredient, material and origin details are illustrative until verified by suppliers and safety testing.</footer>
    </>
  );
}
