// QuickLift Pro (iPhone 15 PM safe-area + 4-week program)
const $ = (s,el=document)=> el.querySelector(s);
const $$ = (s,el=document)=> [...el.querySelectorAll(s)];
const store = { get(k, def){ try{ return JSON.parse(localStorage.getItem(k)) ?? def } catch{ return def } }, set(k,v){ localStorage.setItem(k, JSON.stringify(v)) } };

const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const PRESET_VIDEOS = {
  "Back Squat": {
    "youtube": "https://www.youtube.com/watch?v=gcNh17Ckjgg"
  },
  "Bench Press": {
    "youtube": "https://www.youtube.com/watch?v=4Y2ZdHCOXok"
  },
  "Deadlift": {
    "youtube": "https://www.youtube.com/watch?v=MBbyAqvTNkU"
  },
  "Romanian Deadlift": {
    "youtube": "https://www.youtube.com/watch?v=_oyxCn2iSjU"
  },
  "Front Squat": {
    "youtube": "https://www.youtube.com/watch?v=uQeCK1vfj4E"
  },
  "Hip Thrust": {
    "youtube": "https://www.youtube.com/watch?v=LM8XHLYJoYs"
  },
  "Bulgarian Split Squat": {
    "youtube": "https://www.youtube.com/watch?v=hPlKPjohFS0"
  },
  "Weighted Dips": {
    "youtube": "https://www.youtube.com/watch?v=KoS_NMmuxMM"
  },
  "Weighted Pull-Ups": {
    "youtube": "https://www.youtube.com/watch?v=9aA0-FbxK9E"
  },
  "Chin-Ups": {
    "youtube": "https://www.youtube.com/watch?v=qV7vOUcUfD4"
  },
  "Row (BB/Chest-Supported)": {
    "youtube": "https://www.youtube.com/watch?v=djKXLt7kv7Q"
  },
  "Chest-Supported/Seal Row": {
    "youtube": "https://www.youtube.com/watch?v=djKXLt7kv7Q"
  },
  "Lateral Raises": {
    "youtube": "https://www.youtube.com/watch?v=IdNOahFD450"
  },
  "Face Pulls / Y-Raise": {
    "youtube": "https://www.youtube.com/watch?v=eIq5CB9JfKE"
  },
  "Ab-Wheel": {
    "youtube": "https://www.youtube.com/watch?v=9ZCoAbI7uX0"
  },
  "Calf Raises": {
    "youtube": "https://www.youtube.com/watch?v=MAMzF7iZNkc"
  },
  "Farmer’s Carry": {
    "youtube": "https://www.youtube.com/watch?v=VBobkldqqvk"
  },
  "Ring Push-Ups": {
    "youtube": "https://www.youtube.com/watch?v=FRiiZRhapeU"
  },
  "Push Press": {
    "youtube": "https://www.youtube.com/watch?v=yklSQG1_Ovc"
  },
  "Hang Power Clean / MB Heave": {
    "youtube": "https://www.youtube.com/watch?v=QCQuZITCnPk"
  },
  "Acceleration Sprints 20m": {
    "youtube": "https://www.youtube.com/watch?v=lKqQBk-xsjo"
  },
  "Flying 20s (20m build + 20m fly)": {
    "youtube": "https://www.youtube.com/watch?v=IvXNw4B3lqI"
  },
  "Broad Jumps": {
    "youtube": "https://www.youtube.com/watch?v=GTjndpflm_I"
  },
  "Bounds": {
    "youtube": "https://www.youtube.com/watch?v=zegHQw9HWNY"
  },
  "Pogo Hops": {
    "youtube": "https://www.youtube.com/watch?v=lz6BM6WyJ0k"
  },
  "Depth Jumps (low box)": {
    "youtube": "https://www.youtube.com/watch?v=GeN0S3XCZnM"
  },
  "Hill Sprints 8–12s": {
    "youtube": "https://www.youtube.com/watch?v=t62tRpLCBaA"
  },
  "Pro-Agility 5-10-5": {
    "youtube": "https://www.youtube.com/watch?v=qYDXaXRodWc"
  },
  "3-Cone (L-Drill)": {
    "youtube": "https://www.youtube.com/watch?v=_KtUvR2zcNU"
  },
  "Nordic Hamstring": {
    "youtube": "https://www.youtube.com/watch?v=_e9vFU9-tkc"
  }
};

// Program derived from your PDF (simplified targets + rest hints)
const P = (t, rest, muscles=[]) => ({ name:t[0], target:t[1] + (rest?` (rest ${rest})`:""), muscles });
const W = (week)=> ({
  Mon:{ AM:[
      P(["Hang Power Clean / MB Heave","5x2 @RPE7"], 150, ["Power"]),
      P(["Back Squat","5x3 @80–85%"], 180, ["Quads","Glutes"]),
      P(["Romanian Deadlift","3x5 @75–80%"], 150, ["Hamstrings","Glutes"]),
      P(["DB Walking Lunge","2–3x8/leg"], 90, ["Quads","Glutes"]),
      P(["Nordic Hamstring","3x5"], 120, ["Hamstrings"]),
      P(["Ab-Wheel","3x8–12"], 60, ["Core"])
    ],
    PM:[
      P(["Acceleration Sprints 20m","6–8 reps"], 120, ["Speed"]),
      P(["Broad Jumps","3x5"], 120, ["Power"]),
      P(["Split Jumps","3x5/side"], 120, ["Power"]),
      P(["Tempo Runs 60m @~70%","6x60m"], 60, ["Endurance"]),
      P(["Nordic Hamstring","2x6"], 120, ["Hamstrings"])
    ]},
  Tue:{ AM:[
      P(["Bench Press","5x3 @80–87%"], 180, ["Chest","Triceps"]),
      P(["Weighted Pull-Ups","+lb 4x4–6"], 150, ["Back","Biceps"]),
      P(["Overhead Press","3x5"], 150, ["Shoulders","Triceps"]),
      P(["Row (BB/Chest-Supported)","3x6–10"], 120, ["Back"]),
      P(["Weighted Dips","+lb 3x6–10"], 120, ["Chest","Triceps"]),
      P(["Arms (EZ Curl/Pressdown)","2x10–12 each"], 60, ["Arms"]),
      P(["Face Pulls / Y-Raise","2x12–15"], 60, ["Shoulders"])
    ],
    PM:[
      P(["Pro-Agility 5-10-5","6 reps"], 150, ["Agility"]),
      P(["3-Cone (L-Drill)","3–4 reps"], 150, ["Agility"]),
      P(["Zone-2 Run","20–25 min"], 0, ["Endurance"]),
      P(["Pallof + Hip Flexor Mob","3x10/side"], 60, ["Core","Mobility"])
    ]},
  Wed:{ AM:[
      P(["Deadlift","5x2 @85–90%"], 210, ["Posterior Chain"]),
      P(["Front Squat","3x3 @75–80%"], 150, ["Quads","Core"]),
      P(["Hip Thrust","3x6–8"], 120, ["Glutes"]),
      P(["Nordic Hamstring","3x5"], 120, ["Hamstrings"]),
      P(["Single-Leg Box Squat/Step-Down","2x6–8/leg"], 90, ["Quads"]),
      P(["Calf Raises","3x8–12"], 60, ["Calves"])
    ],
    PM:[
      P(["Flying 20s (20m build + 20m fly)","6 reps"], 210, ["Speed"]),
      P(["Bounds","2x30m"], 120, ["Power"]),
      P(["Pogo Hops","3x20"], 90, ["Elastic"]),
      P(["Nordic Hamstring","3x5"], 120, ["Hamstrings"])
    ]},
  Thu:{ AM:[
      P(["Push Press","5x2 @RPE7–8"], 150, ["Power","Shoulders"]),
      P(["Chin-Ups","+lb 4x5–8"], 150, ["Back","Biceps"]),
      P(["Incline DB Bench","3x6–10"], 120, ["Chest"]),
      P(["Chest-Supported/Seal Row","3x6–10"], 120, ["Back"]),
      P(["Lateral Raises","2–3x12–15"], 60, ["Shoulders"]),
      P(["Cuff ER","2x15"], 60, ["Shoulders"])
    ],
    PM:[
      P(["Hill Sprints 8–12s","8–10 reps"], 90, ["Speed"]),
      P(["Cone Shuttles 20–30m (1 cut)","6 reps"], 150, ["COD"]),
      P(["Cool-Down + Ankles/Hips","8–10 min"], 0, ["Mobility"])
    ]},
  Fri:{ AM:[
      P(["Trap-Bar Jump Squat","4x3 @~10–20% 1RM"], 150, ["Power"]),
      P(["Trap-Bar Deadlift","4x3 @~85%"], 180, ["Posterior Chain"]),
      P(["Bulgarian Split Squat","3x6–8/leg"], 120, ["Quads","Glutes"]),
      P(["Ring Push-Ups","3xAMRAP"], 120, ["Chest"]),
      P(["Inverted Rows","3xAMRAP"], 120, ["Back"]),
      P(["Farmer’s Carry","3x30–40m"], 60, ["Grip","Core"])
    ],
    PM:[
      P(["Speed Endurance 150m or 100m","3–5×150m OR 6×100m"], 300, ["Endurance"]),
      P(["Depth Jumps (low box)","3x3"], 120, ["Power"]),
      P(["Nordic + Easy Walk","2x6 + 10–20min walk"], 0, ["Hamstrings","Recovery"])
    ]},
  Sat:{ AM:[], PM:[] },
  Sun:{ AM:[], PM:[] }
});

const defaultProgram = { "1": W(1), "2": W(2), "3": W(3), "4": W(4) };

const program = store.get("program", defaultProgram);
const logs = store.get("logs", []);

// Navigation
const pages = $$(".page");
const navBtns = $$(".bottom button");
navBtns.forEach(b=> b.addEventListener("click", ()=>{
  navBtns.forEach(x=>x.classList.remove("active"));
  b.classList.add("active");
  const id = b.dataset.page;
  pages.forEach(p=> p.classList.toggle("active", p.id===id));
  if(id==="page-history") renderHistory();
  if(id==="page-plan") { loadSel?.(); renderPlan(); }
  if(id==="page-learn") { loadSel?.(); renderLearn(); }
  if(id==="page-charts") { refreshChartExerciseOptions(); drawChart(); }
}));

// Workout
const wkWeek = $("#wkWeek");
const wkDay = $("#wkDay"); wkDay.innerHTML = DAYS.map(d=>`<option>${d}</option>`).join("");
const wkSession = $("#wkSession");
const targetMuscles = $("#targetMuscles");
const exerciseList = $("#exerciseList");

function todayDefaults(){
  const d = new Date();
  wkSession.value = (d.getHours()>=14) ? "PM" : "AM";
  const dow = d.getDay()===0?6:d.getDay()-1;
  wkDay.selectedIndex = dow;
  wkWeek.value = "1";
}
todayDefaults();

[wkWeek, wkDay, wkSession].forEach(el=> el.addEventListener("change", renderWorkout));

function planFor(week, day, sess){
  return (program?.[week]?.[day]?.[sess]) ?? [];
}

function renderWorkout(){
  const week = wkWeek.value, D = wkDay.value, S = wkSession.value;
  const items = planFor(week, D, S);
  const muscles = new Set(); items.forEach(x=> (x.muscles||[]).forEach(m=> muscles.add(m)));
  targetMuscles.innerHTML = [...muscles].map(m=> `<div class="chip">${m}</div>`).join("");
  exerciseList.innerHTML = items.map((x,i)=> exerciseCard(week, D, S, i, x)).join("");
  $$(".card", exerciseList).forEach(card=> wireCard(card));
}
function exerciseCard(week, day, sess, idx, data){
  const [sets,reps] = parseSetsReps(data.target);
  const rest = parseRest(data.target) || 90;
  const sugg = store.get("suggest:"+data.name, null);
  const rec = recommendWeight(data.name, data.target||"", String(week));
  const metricBtn = (isTimeExercise(data.name) || isJumpExercise(data.name)) ? `<button class="ghost small metricBtn">Add Metric</button>` : "";
  return `<div class="card" data-week="${week}" data-day="${day}" data-sess="${sess}" data-idx="${idx}" data-name="${data.name}">
    <div class="title"><div><h3>${data.name} <span class="badge">W${week} • ${day} ${sess}</span></h3><div class="target">${data.target||""}</div></div><div><button class="ghost small historyBtn">History</button><button class="ghost small replaceBtn">Replace</button>${metricBtn}</div></div>
    ${sugg? `<div class="muted">Suggested next: <span class="kbd">${sugg}</span></div>`:""} ${(rec? `<div class="muted">Today rec: <span class="kbd">${rec}</span> <button class="ghost small inlineFill">Auto-fill</button></div>`:"")}
    <div class="sets">${Array.from({length: sets||3}).map((_,s)=> setRowHTML(s+1,reps||5)).join("")}</div>
    <div class="row"><button class="ghost restBtn">⏱ Rest ${rest}s</button> ${stopwatchHTML()}<div class="muted">Tip: quick type + Save</div></div>
  </div>`;
}
function setRowHTML(n,reps){ return `<div class="setRow"><div class="badge">${n}</div><input type="number" class="w" min="0" step="0.5" placeholder="Weight"><input type="number" class="r" min="1" placeholder="Reps" value="${reps||""}"><input type="number" class="e" min="1" max="10" step="0.5" placeholder="RPE"><button class="primary saveSet">Save</button></div>`; }

function wireCard(card){
  const name = card.dataset.name;
  $(".historyBtn", card).addEventListener("click", ()=> openHistoryModal(name));
  $(".replaceBtn", card).addEventListener("click", ()=> openReplaceModal(card));
  $(".restBtn", card).addEventListener("click", ()=> startRest(parseInt($(".restBtn", card).textContent.replace(/\\D+/g,''))));

  // Per-card inline Auto-fill
  const inlineFill = $(".inlineFill", card);
  if(inlineFill){
    inlineFill.addEventListener("click", ()=>{
      const target = $(".target", card)?.textContent||"";
      const rec = recommendWeight(name, target, $("#wkWeek").value);
      if(rec){ $$(".setRow .w", card).forEach(inp=> inp.value = rec); }
    });
  }
  // Metric button
  const mbtn = $(".metricBtn", card);
  if(mbtn){ mbtn.addEventListener("click", ()=> addMetricModal(name)); }
  // Stopwatch controls (per-card)
  const sw = $(".stopwatch", card);
  const timeEl = $(".time", sw);
  let t0=null, raf=null;
  function fmt(ms){ const s=Math.floor(ms/1000); const m=Math.floor(s/60); const cs=Math.floor((ms%1000)/100); return `${String(m).padStart(2,"0")}:${String(s%60).padStart(2,"0")}.${cs}`; }
  function step(){ const ms = Date.now()-t0; timeEl.textContent = fmt(ms); raf = requestAnimationFrame(step); }
  $(".swStart", sw).addEventListener("click", (e)=>{
    const btn=e.currentTarget;
    if(btn.dataset.run==="1"){ // stop
      btn.dataset.run="0"; btn.textContent="Start"; cancelAnimationFrame(raf); raf=null;
      navigator.vibrate?.(50);
    }else{
      t0 = Date.now(); btn.dataset.run="1"; btn.textContent="Stop"; step();
    }
  });
  $(".swReset", sw).addEventListener("click", ()=>{ cancelAnimationFrame(raf); raf=null; $(".swStart",sw).dataset.run="0"; $(".swStart",sw).textContent="Start"; timeEl.textContent="00:00.0"; navigator.vibrate?.(20); });
  $$(".saveSet", card).forEach(btn=> btn.addEventListener("click", ()=>{
    const row = btn.closest(".setRow");
    const entry = {
      id: crypto.randomUUID(),
      date: todayISO(),
      week: $("#wkWeek").value,
      day: $("#wkDay").value,
      session: $("#wkSession").value,
      exercise: name,
      set: Number($(".badge", row).textContent),
      weight: Number($(".w", row).value||0),
      reps: Number($(".r", row).value||0),
      rpe: Number($(".e", row).value||0),
      notes:""
    };
    logs.push(entry); store.set("logs", logs);
    if(entry.weight){ const next = Math.round((entry.weight*1.025)/0.5)*0.5; store.set("suggest:"+name, next); }
    flash(btn, "Saved");
  }));
}

// parse "5x3", "3x6–10", etc.
function parseSetsReps(t){
  if(!t) return [null,null];
  const m = /(\\d+)\\s*x\\s*([\\d–\\-]+)/i.exec(t);
  if(!m) return [null,null];
  const sets = Number(m[1]);
  const repRaw = m[2];
  let reps = null;
  if(/^\\d+$/.test(repRaw)) reps = Number(repRaw);
  else if(/^\\d+[–\\-]\\d+$/.test(repRaw)) reps = Number(repRaw.split(/[–\\-]/)[0]);
  else if(/AMRAP/i.test(t)) reps = null;
  return [sets, reps];
}
function parseRest(t){ const m = /rest\\s*(\\d+)/i.exec(t||""); return m? Number(m[1]) : null; }

function flash(btn, text){ const s=document.createElement("span"); s.textContent=text; s.style.marginLeft="8px"; s.style.color="var(--accent)"; btn.after(s); setTimeout(()=>s.remove(),1200); }
function todayISO(){ const d=new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); }

$("#finishWorkout").addEventListener("click", ()=> alert("Workout saved. Check History/Charts."));
$("#startRestAll").addEventListener("click", ()=> startRest(90));

// Modal & helpers
const modal=$("#modal"), modalBody=$("#modalBody"), modalTitle=$("#modalTitle");
$("#modalClose").addEventListener("click", ()=>{ modal.classList.add("hidden"); modalBody.innerHTML=""; modal.setAttribute("aria-hidden","true"); });
function openModal(title, html){ modalTitle.textContent=title; modalBody.innerHTML=html; modal.classList.remove("hidden"); modal.setAttribute("aria-hidden","false"); }

function openHistoryModal(ex){ const data=logs.filter(x=>x.exercise===ex).sort((a,b)=> a.date<b.date?1:-1).slice(0,60);
  if(!data.length) return openModal(ex, `<p class="muted">No history yet.</p>`);
  openModal(ex+" — History", data.map(x=> `<div class="row" style="border-bottom:1px dashed rgba(255,255,255,.07); padding:.3rem 0"><span><strong>W${x.week} ${x.date}</strong> • ${x.session}</span><span class="kbd">${x.weight} x ${x.reps} @ ${x.rpe||"-"}</span></div>`).join(""));
}
function openReplaceModal(card){
  const name=card.dataset.name, alts=exerciseAlternatives(name);
  openModal("Replace "+name, `<div class='chips'>${alts.map(a=> `<button class='ghost altSel'>${a}</button>`).join("")}</div>`);
  $$(".altSel",modalBody).forEach(b=> b.addEventListener("click", ()=>{ const nn=b.textContent; card.dataset.name=nn; $(".title h3",card).innerHTML=`${nn} <span class="badge">W${card.dataset.week} • ${card.dataset.day} ${card.dataset.sess}</span>`; modal.classList.add("hidden"); }));
}
function exerciseAlternatives(name){
  const map = {"Back Squat":["Front Squat","Leg Press","Goblet Squat"],"Bench Press":["Dumbbell Bench","Push-Up","Incline DB Press"],"Deadlift":["Trap Bar DL","Romanian DL","Good Morning"],"Overhead Press":["DB Shoulder Press","Push Press","Landmine Press"],"Row (BB/Chest-Supported)":["Chest-Supported Row","Seated Cable Row","DB Row"],"Chin-Ups":["Pull-Ups","+Band Assisted","Lat Pulldown"]};
  return map[name] || ["Alternative 1","Alternative 2","Alternative 3"];
}

// History
function renderHistory(){
  const f=$("#hFilter").value?.toLowerCase()||"";
  const list=$("#historyList");
  const items=logs.filter(x=> x.exercise.toLowerCase().includes(f)).sort((a,b)=> a.date<b.date?1:-1).slice(0,250);
  list.innerHTML = items.length? items.map(x=> `<div class="card"><div class="row"><strong>${x.exercise}</strong> <span class="badge">W${x.week} • ${x.date} • ${x.session}</span></div><div class="kbd">${x.weight} x ${x.reps} @ ${x.rpe||"-"}</div></div>`).join("") : `<p class="muted">No entries yet.</p>`;
}
$("#hFilter").addEventListener("input", renderHistory);

// Plan
const plWeek = $("#plWeek");
const plDay = $("#plDay"); plDay.innerHTML = DAYS.map(d=>`<option>${d}</option>`).join("");
const plSession = $("#plSession");
const plName = $("#plName");
const plTarget = $("#plTarget");
const planView = $("#planView");

plWeek.addEventListener("change", renderPlan);

function renderPlan(){
  const w = plWeek.value || "1";
  let html="";
  for(const d of DAYS){
    const day = (program?.[w]?.[d]) || {AM:[], PM:[]};
    html += `<div class="card"><div class="row"><h3>${d}</h3></div>
      <div><strong>AM</strong>${renderPlanList(day.AM, w, d, "AM")}</div>
      <div style="margin-top:.5rem"><strong>PM</strong>${renderPlanList(day.PM, w, d, "PM")}</div>
    </div>`;
  }
  planView.innerHTML = html;
}
function renderPlanList(list, w, day, session){
  if(!list?.length) return `<p class="muted">—</p>`;
  return `<ul style="list-style:none; padding-left:0">` + list.map((x,i)=> `<li class="row" style="border-bottom:1px dashed rgba(255,255,255,.07); padding:.3rem 0">
    <span>${x.name} <span class="muted">${x.target||""}</span></span>
    <span>
      <button class="ghost" data-up="${w}|${day}|${session}|${i}">↑</button>
      <button class="ghost" data-down="${w}|${day}|${session}|${i}">↓</button>
      <button class="ghost danger" data-del="${w}|${day}|${session}|${i}">Delete</button>
    </span>
  </li>`).join("") + `</ul>`;
}

$("#addToPlan").addEventListener("click", ()=>{
  const w = plWeek.value, d = plDay.value, s = plSession.value;
  const name = plName.value.trim(), target = plTarget.value.trim();
  if(!name) return alert("Exercise name required");
  program[w] = program[w] || {}; program[w][d] = program[w][d] || {AM:[], PM:[]};
  program[w][d][s].push({name, target, muscles: []});
  store.set("program", program);
  plName.value=""; plTarget.value="";
  renderPlan(); if(wkWeek.value===w) renderWorkout();
});

$("#clearWeek").addEventListener("click", ()=>{
  const w = plWeek.value;
  if(confirm("Clear all sessions in Week "+w+"?")){
    for(const d of DAYS) program[w][d] = {AM:[], PM:[]};
    store.set("program", program); renderPlan(); if(wkWeek.value===w) renderWorkout();
  }
});
$("#seedProgram").addEventListener("click", ()=>{
  for(const wk of ["1","2","3","4"]) program[wk] = JSON.parse(JSON.stringify(defaultProgram[wk]));
  store.set("program", program); renderPlan(); if(wkWeek.value in program) renderWorkout();
});

planView.addEventListener("click", (e)=>{
  const t = e.target;
  if(!t.matches("[data-up],[data-down],[data-del]")) return;
  const attr = t.hasAttribute("data-up")? "data-up": t.hasAttribute("data-down")? "data-down": "data-del";
  const [w,day,session,idxStr] = t.getAttribute(attr).split("|");
  const arr = program[w][day][session]; const idx = Number(idxStr);
  if(attr==="data-del") arr.splice(idx,1);
  if(attr==="data-up" && idx>0) [arr[idx-1],arr[idx]]=[arr[idx],arr[idx-1]];
  if(attr==="data-down" && idx<arr.length-1) [arr[idx+1],arr[idx]]=[arr[idx],arr[idx+1]];
  store.set("program", program); renderPlan(); if(wkWeek.value===w) renderWorkout();
});

// Charts
const chartExercise=$("#chartExercise"); const chartCanvas=$("#chartCanvas"); const ctx=chartCanvas.getContext("2d");
function uniqueExercises(){ const names=new Set(); for(const w of ["1","2","3","4"]){ for(const d of DAYS){ for(const s of ["AM","PM"]){ (program?.[w]?.[d]?.[s]||[]).forEach(x=> names.add(x.name)); } } } logs.forEach(x=> names.add(x.exercise)); return [...names].sort(); }
function refreshChartExerciseOptions(){ chartExercise.innerHTML=uniqueExercises().map(n=>`<option>${n}</option>`).join("") }
function e1rm(w,r){ return (Number(w)||0)*(1+(Number(r)||0)/30); }
function seriesFor(name){ const byDate={}; logs.filter(x=>x.exercise===name).forEach(x=>{ const v=e1rm(x.weight,x.reps); if(!byDate[x.date]||v>byDate[x.date]) byDate[x.date]=v; }); return Object.entries(byDate).sort((a,b)=>a[0]<b[0]?-1:1).map(([date,val])=>({date,val})); }
function drawChart(){
  ctx.clearRect(0,0,chartCanvas.width, chartCanvas.height);
  const pad=40,W=chartCanvas.width,H=chartCanvas.height;
  ctx.strokeStyle="rgba(255,255,255,.2)"; ctx.beginPath(); ctx.moveTo(pad,pad); ctx.lineTo(pad,H-pad); ctx.lineTo(W-pad,H-pad); ctx.stroke();
  const name=chartExercise.value; if(!name) return; const data=seriesFor(name); if(data.length===0){ ctx.fillStyle="#fff"; ctx.fillText("No data yet.", pad+10,H/2); return; }
  const xs=data.map(d=> new Date(d.date).getTime()), ys=data.map(d=> d.val);
  const xMin=Math.min(...xs), xMax=Math.max(...xs), yMin=Math.floor(Math.min(...ys)*0.95), yMax=Math.ceil(Math.max(...ys)*1.05);
  const xS=t=> xMax===xMin? pad+(W-2*pad)/2 : pad+(t-xMin)*(W-2*pad)/(xMax-xMin);
  const yS=v=> yMax===yMin? H/2 : H-pad-(v-yMin)*(H-2*pad)/(yMax-yMin);
  ctx.strokeStyle="#ffffff"; ctx.beginPath(); data.forEach((d,i)=>{ const X=xS(new Date(d.date).getTime()), Y=yS(d.val); if(i===0) ctx.moveTo(X,Y); else ctx.lineTo(X,Y); }); ctx.stroke();
  data.forEach(d=>{ const X=xS(new Date(d.date).getTime()), Y=yS(d.val); ctx.beginPath(); ctx.arc(X,Y,3,0,Math.PI*2); ctx.fillStyle="#ffffff"; ctx.fill(); });
  ctx.fillStyle="rgba(255,255,255,.85)"; ctx.fillText(name+" — est. 1RM", pad, pad-12);
}
chartExercise.addEventListener("change", drawChart);

// Export/Import
$("#exportJSON").addEventListener("click", ()=>{ const data={program,logs}; const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}); const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="quicklift-pro-backup.json"; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000); });
$("#importJSON").addEventListener("click", ()=>{ const f=$("#importFile").files?.[0]; if(!f) return alert("Pick a JSON file first"); const r=new FileReader(); r.onload=()=>{ try{ const d=JSON.parse(r.result); if(d.program) Object.assign(program,d.program); if(d.logs){ logs.length=0; logs.push(...d.logs); } store.set("program",program); store.set("logs",logs); renderPlan(); renderWorkout(); drawChart(); alert("Import complete ✔"); }catch{ alert("Invalid file"); } }; r.readAsText(f); });

// Rest timer
let restInterval=null, restRemaining=0;
function startRest(sec){ restRemaining=sec||90; if(restInterval) clearInterval(restInterval); const btn=$("#startRestAll"); btn.textContent=`⏱ ${formatTime(restRemaining)}`; restInterval=setInterval(()=>{ restRemaining--; btn.textContent=`⏱ ${formatTime(Math.max(0,restRemaining))}`; if(restRemaining<=0){ clearInterval(restInterval); restInterval=null; navigator.vibrate?.(200); btn.textContent="⏱ Rest 90"; }},1000); }
function formatTime(s){ const m=Math.floor(s/60), r=s%60; return `${String(m).padStart(2,"0")}:${String(r).padStart(2,"0")}`; }

// Install
let deferredPrompt=null; window.addEventListener("beforeinstallprompt",(e)=>{ e.preventDefault(); deferredPrompt=e; $("#installBtn").style.display="inline-block"; });
$("#installBtn").addEventListener("click", async ()=>{ if(!deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt=null; $("#installBtn").style.display="none"; });

// Init
function init(){ loadSel?.(); renderWorkout(); renderPlan(); renderLearn?.(); refreshChartExerciseOptions(); drawChart(); }
window.addEventListener("load", init);
if("serviceWorker" in navigator){ window.addEventListener("load", ()=> navigator.serviceWorker.register("./service-worker.js")); }
