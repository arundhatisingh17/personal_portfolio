/* ArundhatiOS: the desktop, its windows and apps. All text comes from js/data.js. */
const $ = s => document.querySelector(s);
const S = window.SITE;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const tagHTML = a => a.map(t => `<span class="tag">${esc(t)}</span>`).join("");
const ext = l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`;
const linkBtns = ls => ls && ls.length ? `<div class="links2">${ls.map(l => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>` : "";

/* ---------- window manager ---------- */
let Z = 10, cascade = 0;
const openW = {};
function win(id, title, html, o = {}) {
  if (openW[id]) { show(id); return openW[id]; }
  const w = document.createElement("section");
  w.className = "win"; w.tabIndex = -1; w.setAttribute("role", "dialog"); w.setAttribute("aria-label", title);
  const W = Math.min(o.w || 420, innerWidth - 24);
  const x = o.x ?? Math.max(8, Math.min(330 + cascade * 28, innerWidth - W - 24));
  const y = o.y ?? Math.min(96 + cascade * 26, innerHeight - 300);
  if (o.x == null) cascade = (cascade + 1) % 7;
  Object.assign(w.style, { left: x + "px", top: y + "px", width: W + "px" });
  if (o.tb) w.style.setProperty("--tb", o.tb);
  w.innerHTML = `<div class="tb"><i></i><i></i><b>${esc(title)}</b><button aria-label="Minimize" data-a="min">_</button><button aria-label="Close" data-a="x">×</button></div><div class="body">${html}</div>`;
  $("#wins").appendChild(w); openW[id] = w;
  const tb = w.querySelector(".tb");
  tb.addEventListener("pointerdown", e => {
    if (e.target.tagName === "BUTTON" || innerWidth <= 640) return;
    focus(id);
    const sx = e.clientX - w.offsetLeft, sy = e.clientY - w.offsetTop;
    tb.setPointerCapture(e.pointerId); tb.style.cursor = "grabbing";
    const mv = ev => {
      w.style.left = Math.max(-W + 80, Math.min(innerWidth - 80, ev.clientX - sx)) + "px";
      w.style.top = Math.max(0, Math.min($("#bar").getBoundingClientRect().top - 40, ev.clientY - sy)) + "px";
    };
    const up = () => { tb.removeEventListener("pointermove", mv); tb.removeEventListener("pointerup", up); tb.style.cursor = ""; };
    tb.addEventListener("pointermove", mv); tb.addEventListener("pointerup", up);
  });
  // Bring a window forward when it is pressed. This must only change classes and z-index:
  // on iPhones, if a press adds new clickable elements to the page, Safari treats the tap
  // as a hover and never sends the click, so nothing inside the window could be tapped.
  w.addEventListener("pointerdown", () => { if (w.classList.contains("blur")) focus(id); });
  onTap(tb.querySelector('[data-a="x"]'), () => close(id));
  onTap(tb.querySelector('[data-a="min"]'), () => { w.style.display = "none"; paintTasks(); });
  w._title = title; w._id = id;
  // The window's taskbar button is made once, here, and only restyled afterwards.
  const task = document.createElement("button"); task.textContent = title; w._task = task;
  task.onclick = () => {
    if (w.style.display === "none") show(id);
    else if (task.classList.contains("on")) { w.style.display = "none"; paintTasks(); }
    else focus(id);
  };
  $("#tasks").appendChild(task);
  focus(id);
  // A link with data-open="<app>" inside a window opens that app.
  w.querySelectorAll("[data-open]").forEach(a => a.onclick = e => { e.preventDefault(); APPS[a.dataset.open](); });
  o.after && o.after(w);
  fit(w); new ResizeObserver(() => fit(w)).observe(w);
  w.focus({ preventScroll: true });
  return w;
}
// Keep every window above the taskbar.
function fit(w) {
  if (w.style.display === "none") return;
  const bt = $("#bar").getBoundingClientRect().top, h = w.offsetHeight;
  if (w.offsetTop + h > bt - 16) w.style.top = Math.max(6, bt - 16 - h) + "px";
}
addEventListener("resize", () => Object.values(openW).forEach(fit));
function focus(id) {
  Object.entries(openW).forEach(([k, w]) => w.classList.toggle("blur", k !== id));
  openW[id].style.zIndex = ++Z; paintTasks(id);
}
function show(id) { openW[id].style.display = ""; focus(id); }
function close(id) {
  const w = openW[id]; if (!w) return;
  w._onClose && w._onClose(); w._task.remove(); w.remove(); delete openW[id]; paintTasks();
}
// Runs fn on a click, and also directly when a finger lifts off the element. The touch path
// does not depend on the browser turning the tap into a click, and cancels that click so fn runs once.
function onTap(el, fn) {
  el.addEventListener("click", fn);
  el.addEventListener("touchend", e => {
    const t = e.changedTouches[0], hit = document.elementFromPoint(t.clientX, t.clientY);
    if (hit !== el && !el.contains(hit)) return; // the finger slid off the button
    e.preventDefault(); fn(e);
  }, { passive: false });
}
function topWindow() {
  return Object.values(openW).filter(w => w.style.display !== "none").sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
}
// Marks which taskbar button belongs to the window in front. It never adds or removes elements.
function paintTasks(active) {
  Object.entries(openW).forEach(([k, w]) => w._task.classList.toggle("on", k === active && w.style.display !== "none"));
}

/* ---------- apps ---------- */
const SKILL_COLORS = ["#e3d8f7", "#fbdbe2", "#d5ebf5", "#fbeebb", "#dcf1e2", "#fbd9b6", "#e6efcb"];
const xpItem = x => `<li><b>${esc(x.role)}</b><i>${esc([x.where, x.when].filter(Boolean).join(" · "))}</i>${esc(x.what || "")}${x.link ? " " + ext(x.link) : ""}</li>`;
const phoneText = () => S.contact.phone.join(" ").replace(") ", ") ").replace(/(\d{3}) (\d{4})$/, "$1-$2");
const phoneHref = () => "tel:" + S.contact.phone.join("").replace(/[^+\d]/g, "");

const APPS = {
  about: () => win("about", "about_me.txt",
    `<div class="about"><img src="${esc(S.photo)}" alt="${esc(S.name)}" width="120" height="120"><div><h3>hi, I'm ${esc(S.first)}</h3>${S.about.map(p => `<p>${esc(p)}</p>`).join("")}</div></div>
     <p class="h4">tools I reach for</p>${tagHTML(S.skills)}<p style="margin:8px 0 0"><a href="#skills" data-open="skills">see everything in skills.exe</a></p>`,
    { w: 520, tb: "var(--pink)" }),

  projects: () => win("projects", "projects/",
    `<div class="grid">${S.projects.map(p => `<button class="ic" data-p="${esc(p.id)}">${px("folder", { y: p.color })}<span>${esc(p.file)}</span></button>`).join("")}</div>`,
    { w: 480, tb: "var(--peach)", after: w => w.querySelectorAll("[data-p]").forEach(b => b.onclick = () => openProj(b.dataset.p)) }),

  experience: () => win("experience", "experience.log",
    `<ul class="xp">${S.experience.map(xpItem).join("")}</ul><p class="h4">education</p><ul class="xp">${S.education.map(xpItem).join("")}</ul>`,
    { w: 500, tb: "var(--sky)" }),

  resume: () => win("resume", "resume.pdf",
    S.resume
      ? `<h3>resume.pdf</h3><p>One page: education, research, projects and skills.</p><a class="btn hot" href="${esc(S.resume)}" target="_blank" rel="noopener">open resume ↗</a>`
      : `<h3>resume.pdf</h3><p>I'm updating the PDF. For the latest copy, email me at <a href="mailto:${esc(S.contact.emails[0])}">${esc(S.contact.emails[0])}</a>.</p><p>Meanwhile, <a href="#experience" data-open="experience">experience.log</a> has the short version.</p>`,
    { w: 340 }),

  portrait: (pos = {}) => {
    const W = Math.min(420, innerWidth - 56);
    return win("portrait", "portrait.exe",
      `<canvas class="pcv" role="img" aria-label="Arundhati smiling in front of trees and the ocean, drawn in text symbols"></canvas>
       <div class="cap"><span>me, drawn in <b class="sym">+ - ? * %</b> and friends</span><button class="btn" data-r>redraw</button></div>`,
      { w: W + 36, tb: "var(--lilac)", ...pos, after: w => {
        const cv = w.querySelector("canvas");
        symbolPortrait(cv, W, W, true);
        w.querySelector("[data-r]").onclick = () => symbolPortrait(cv, W, W, true);
        w._onClose = () => stopArt(cv);
      } });
  },

  music: () => win("music", "now_playing.wav",
    `<div class="player"><div class="scr">♪ ${esc(S.track.title)} — ${esc(S.track.artist)}</div>
     <p class="meta" style="margin:10px 0">a favorite on repeat, not a live feed</p>
     <a class="btn" href="${esc(S.track.url)}" target="_blank" rel="noopener">find it on Spotify ↗</a></div>`,
    { w: 340, tb: "var(--lilac)" }),

  contact: () => win("contact", "hire_arundhati.exe",
    `<h3>Hire ${esc(S.first)}?</h3><p>${esc(S.about[S.about.length - 1])}</p>
     <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn hot" id="yes">Yes!</button><button class="btn" id="later">Remind me later</button></div>
     <div id="links" class="links" hidden></div>`,
    { w: 380, tb: "var(--coral)", after: w => {
      w.querySelector("#yes").onclick = () => {
        const el = w.querySelector("#links");
        el.innerHTML = `<p>yay ✿ reach her here:</p><dl>${S.contact.emails.map(e => `<dt>email</dt><dd><a href="mailto:${esc(e)}">${esc(e)}</a></dd>`).join("")}<dt>phone</dt><dd><a href="${phoneHref()}">${esc(phoneText())}</a></dd><dt>web</dt><dd>${S.contact.links.map(ext).join(" · ")}</dd></dl>`;
        el.hidden = false;
      };
      w.querySelector("#later").onclick = e => { e.target.textContent = "okay, I'll be right here :)"; };
    } }),

  skills: () => win("skills", "skills.exe",
    S.skillGroups.map((g, i) => `<div class="sk"><b>${esc(g.label)}</b>${g.items.map(t => `<span class="tag" style="background:${SKILL_COLORS[i % SKILL_COLORS.length]}">${esc(t)}</span>`).join("")}</div>`).join(""),
    { w: 520, tb: "var(--mint)" }),

  trash: () => win("trash", "trash",
    `<div class="grid">${["segfaults.log", "off_by_one/", "resume_v1_final_FINAL.docx"].map(n => `<div class="ic">${px("doc")}<span>${n}</span></div>`).join("")}</div>`,
    { w: 380 })
};

function openProj(id) {
  const p = S.projects.find(q => q.id === id); if (!p) return;
  return win("p-" + id, p.file + ".txt",
    `<h3>${esc(p.title)}</h3>${p.meta ? `<p class="meta">${esc(p.meta)}</p>` : ""}${tagHTML(p.tags)}${p.text.map(t => `<p>${esc(t)}</p>`).join("")}${linkBtns(p.links)}`,
    { w: 420, tb: p.color });
}

/* ---------- plain view: everything on one simple page ---------- */
function plainView(on) {
  const el = $("#plain");
  if (on && !el.dataset.built) {
    el.innerHTML = `<div class="wrap"><button class="btn back" data-back>← back to the desktop</button>
      <h1>${esc(S.name)}</h1><p>${esc(S.tagline)}</p>${S.about.map(p => `<p>${esc(p)}</p>`).join("")}
      <h2>Projects</h2>${S.projects.map(p => `<h3>${esc(p.title)}</h3>${p.meta ? `<p class="meta">${esc(p.meta)}</p>` : ""}<p>${p.text.map(esc).join(" ")}</p><p class="meta">${esc(p.tags.join(" · "))}${p.links.length ? " · " + p.links.map(ext).join(" · ") : ""}</p>`).join("")}
      <h2>Experience</h2>${S.experience.map(x => `<h3>${esc(x.role)}</h3><p class="meta">${esc([x.where, x.when].filter(Boolean).join(" · "))}</p>${x.what || x.link ? `<p>${esc(x.what || "")}${x.link ? " " + ext(x.link) : ""}</p>` : ""}`).join("")}
      <h2>Education</h2>${S.education.map(x => `<h3>${esc(x.role)}</h3><p class="meta">${esc(x.where)} · ${esc(x.when)}</p>`).join("")}
      <h2>Skills</h2>${S.skillGroups.map(g => `<p><b>${esc(g.label)}:</b> ${esc(g.items.join(", "))}</p>`).join("")}
      <h2>Contact</h2><p>${S.contact.emails.map(e => `<a href="mailto:${esc(e)}">${esc(e)}</a>`).join(" · ")}</p><p>${S.contact.links.map(ext).join(" · ")}</p>${S.resume ? `<p><a href="${esc(S.resume)}" target="_blank" rel="noopener">Resume (PDF)</a></p>` : ""}</div>`;
    el.querySelector("[data-back]").onclick = () => plainView(false);
    el.dataset.built = "1";
  }
  el.hidden = !on;
  if (on) { el.scrollTop = 0; el.querySelector("[data-back]").focus(); }
  history.replaceState(null, "", on ? "#plain" : location.pathname + location.search);
}

/* ---------- desktop icons, start menu, taskbar ---------- */
const ICONS = [
  ["about", "about_me.txt", "doc"], ["projects", "projects/", "folder", { y: "#b9a3e3" }], ["experience", "experience.log", "doc", { c: "#b8e3c4" }],
  ["resume", "resume.pdf", "doc", { c: "#f4b6c2" }], ["portrait", "portrait.exe", "pic"], ["music", "now_playing", "tape"],
  ["contact", "hire_me.exe", "heart"], ["skills", "skills.exe", "pc"], ["trash", "trash", "trash"]
];
ICONS.forEach(([id, label, icon, swap]) => {
  const b = document.createElement("button"); b.className = "ic"; b.dataset.app = id;
  b.innerHTML = px(icon, swap) + `<span>${label}</span>`;
  b.onclick = () => APPS[id]();
  $("#icons").appendChild(b);
});

const menu = document.createElement("div"); menu.id = "menu"; menu.hidden = true;
menu.innerHTML = `<header>ArundhatiOS ✿</header>` +
  [["about", "About me"], ["projects", "Projects"], ["experience", "Experience"], ["resume", "Resume"], ["portrait", "Portrait"], ["skills", "Skills"], ["contact", "Contact"], ["plain", "Plain view"]]
    .map(([a, l]) => `<button data-a="${a}">${l}</button>`).join("") + `<button data-a="sleep">Sleep…</button>`;
document.body.appendChild(menu);
$("#start").onclick = e => { e.stopPropagation(); menu.hidden = !menu.hidden; $("#start").setAttribute("aria-expanded", String(!menu.hidden)); };
document.addEventListener("click", e => { if (!menu.contains(e.target)) menu.hidden = true; });
menu.onclick = e => {
  const a = e.target.dataset.a; if (!a) return;
  menu.hidden = true;
  if (a === "sleep") sleep(); else if (a === "plain") plainView(true); else APPS[a]();
};
$("#plainbtn").onclick = () => plainView(true);
function sleep() {
  const s = document.createElement("div"); s.id = "sleep";
  s.innerHTML = `${px("cat")}<h1>zzz…</h1><p>ArundhatiOS is napping. Click anywhere to wake it.</p>`;
  s.querySelector("svg").style.cssText = "width:96px;height:96px";
  s.onclick = () => s.remove(); document.body.appendChild(s);
}
addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if ($("#sleep")) return $("#sleep").remove();
  if (!menu.hidden) { menu.hidden = true; return; }
  if (!$("#plain").hidden) return plainView(false);
  const w = topWindow(); if (w) close(w._id);
});

const pet = $("#pet"); let awake = false;
function paintPet() { pet.innerHTML = px("cat") + (awake ? `<span class="say">mrrp!</span>` : `<span class="zz">z</span>`); }
paintPet();
pet.onclick = () => { awake = true; paintPet(); setTimeout(() => { awake = false; paintPet(); }, 1600); };
function tick() { $("#clock").textContent = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/Los_Angeles" }).toLowerCase(); }
tick(); setInterval(tick, 15000);

/* ---------- wallpaper ---------- */
// Every screen gets the animated sky. Set PHONE_WALLPAPER to "portrait" to show the symbol portrait
// across the bottom of phone screens instead.
const PHONE_WALLPAPER = "sky";
const PHONE_PORTRAIT_SHARE = 0.4; // with "portrait": how much of a phone screen's height it covers
function startWallpaper(animate = true) {
  const cv = $("#wall"), desk = $("#desk"), W = desk.clientWidth, H = desk.clientHeight;
  if (W <= 640 && PHONE_WALLPAPER === "portrait") {
    cancelAnimationFrame(skyRaf); skyS = null;
    const h = Math.round(H * PHONE_PORTRAIT_SHARE);
    cv.style.cssText = "top:auto;bottom:0;left:0;image-rendering:auto";
    symbolPortrait(cv, W, h, animate, { crop: cropFor(W / h), fadeTop: 0.18 });
  } else {
    stopArt(cv); cv._tok = (cv._tok || 0) + 1; cv.style.cssText = "";
    startSky();
  }
}

/* ---------- boot ---------- */
// Set to false to start with an empty desktop on every screen size.
const OPEN_PORTRAIT_ON_LOAD = true;
// A link such as /#projects or /#plain opens that app straight away.
function openFromHash() {
  const h = location.hash.slice(1);
  if (h === "plain") plainView(true);
  else if (APPS[h]) APPS[h]();
  else if (h.startsWith("p-")) openProj(h.slice(2));
}
addEventListener("hashchange", () => { if (!$("#boot")) openFromHash(); });
function boot() {
  const b = $("#boot"), bar = $("#bootbar"), cat = $("#bootcat"); let v = 0, iv = 0, meow = 0;
  cat.innerHTML = `<span class="sit">${px("catSit")}</span><span class="mid">${px("catMeow")}</span><span class="meow">meow!</span>`;
  const done = () => {
    if (!b.isConnected) return;
    clearInterval(iv); clearInterval(meow); b.remove(); startWallpaper();
    if (location.hash.length > 1) openFromHash();
    // On computers the portrait draws itself as a welcome. Phones start with a clear desktop.
    else if (OPEN_PORTRAIT_ON_LOAD && innerWidth >= 760) APPS.portrait({ x: innerWidth - Math.min(420, innerWidth - 56) - 36 - 44, y: 26 });
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return done();
  b.onclick = done;
  meow = setInterval(() => cat.classList.toggle("open"), 420);
  iv = setInterval(() => { v += 3.4; bar.style.width = Math.min(v, 100) + "%"; if (v >= 110) done(); }, 60);
}
boot();
