// Generates public/embed/airport-fees.html from AIRPORT_FEES (source-transcribed data only).
// Run: node scripts/build-embed-airport-fees.mjs
import fs from "node:fs";
import { AIRPORT_FEES } from "../lib/airportDetails.js";
import { AIRPORTS } from "../lib/airports.js";

const sample = fs.readFileSync("public/embed/cdw-calculator.html", "utf8").replace(/\r\n/g, "\n");
const style = sample.slice(sample.indexOf("<style>"), sample.indexOf("</style>") + 8);

const rows = [];
for (const a of AIRPORTS) {
  if (a.status !== "ready") continue;
  const f = AIRPORT_FEES[a.slug];
  if (!f || f.vatPct != null) continue;
  const hasPct = typeof f.concessionPct === "number";
  const hasCfc = typeof f.cfcPerDay === "number";
  if (!hasPct && !hasCfc) continue;
  rows.push({
    s: a.slug,
    n: `${a.city} (${a.iata})`,
    p: hasPct ? f.concessionPct : 0,
    c: hasCfc ? f.cfcPerDay : 0,
    cap: f.cfcCapDays || 0,
    only: hasPct ? (hasCfc ? "" : "pct") : "cfc",
  });
}
rows.sort((x, y) => x.n.localeCompare(y.n));

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<title>What does your airport add to a rental car? Fee calculator</title>
${style}
</head>
<body>
<div class="widget">
  <p class="eyebrow">Airport rental car fees</p>
  <h1>What does this airport add to your rental?</h1>
  <p class="sub">Pick an airport, your daily rate and the rental length. We add the published airport facility charge and concession fee.</p>
  <div class="fields">
    <div class="field full"><label for="ap">Airport</label><select id="ap"></select></div>
    <div class="field"><label for="rate">Base rate per day</label><input id="rate" type="number" min="1" max="1000" value="50" inputmode="decimal" /></div>
    <div class="field"><label for="days">Rental days</label><input id="days" type="number" min="1" max="60" value="5" inputmode="numeric" /></div>
  </div>
  <div class="result" id="out" aria-live="polite"></div>
  <p class="sub" style="margin:14px 0 0;font-size:.78rem">
    Airport charges only, in US dollars. State and local taxes come on top and are not included. Rates come from each airport&rsquo;s published schedule where we could confirm it.
    Built by <a id="more" href="https://carpriceradar.com/car-rental-fee-index" target="_blank" rel="noopener">CarPriceRadar</a>.
  </p>
</div>
<script>
(function(){
  var D = ${JSON.stringify(rows)};
  var ap = document.getElementById("ap"), rate = document.getElementById("rate"), days = document.getElementById("days"), out = document.getElementById("out"), more = document.getElementById("more");
  D.forEach(function(r,i){ var o=document.createElement("option"); o.value=i; o.textContent=r.n; ap.appendChild(o); });
  function money(x){ return "$" + x.toFixed(2); }
  function calc(){
    var r = D[ap.value], b = Math.max(1, parseFloat(rate.value)||0), d = Math.max(1, Math.min(60, parseInt(days.value,10)||0));
    var base = b*d, conc = base*r.p/100, cd = r.cap ? Math.min(d, r.cap) : d, cfc = r.c*cd, extra = conc+cfc, tot = base+extra;
    var lines = "";
    if (r.p) lines += "<li>Concession recovery fee, "+r.p+"% of the base rate: <b>"+money(conc)+"</b></li>";
    if (r.c) lines += "<li>Customer facility charge, "+money(r.c)+" per day"+(r.cap?" (max "+r.cap+" days)":"")+": <b>"+money(cfc)+"</b></li>";
    out.innerHTML = '<div class="verdict"><p class="v-head">Airport charges add about '+money(extra)+' ('+Math.round(extra/base*100)+'%)</p>' +
      '<p>Base '+money(base)+' becomes about <b>'+money(tot)+'</b> before state and local tax.</p><ul style="margin:8px 0 0;padding-left:18px;color:var(--ink-soft);font-size:.88rem">'+lines+'</ul></div>';
    more.href = "https://carpriceradar.com/car-rental-fees/" + r.s;
    send();
  }
  function send(){ if (window.parent === window) return; var h = document.body.scrollHeight; try{ window.parent.postMessage({carpriceradarWidget:"airport-fees",height:h},"*"); }catch(e){} }
  [ap,rate,days].forEach(function(e){ e.addEventListener("input",calc); e.addEventListener("change",calc); });
  window.addEventListener("load",send); calc();
})();
</script>
</body>
</html>
`;
fs.writeFileSync("public/embed/airport-fees.html", html);
console.log("airports:", rows.length);
