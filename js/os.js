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
  w.className = "win"; w.dataset.window = id; w.tabIndex = -1; w.setAttribute("role", "dialog"); w.setAttribute("aria-label", title);
  const W = Math.min(o.w || 420, innerWidth - 24);
  const x = o.x ?? Math.max(8, Math.min(330 + cascade * 28, innerWidth - W - 24));
  const y = o.y ?? Math.min(96 + cascade * 26, innerHeight - 300);
  if (o.x == null) cascade = (cascade + 1) % 7;
  w._home = { x, y, width: o.w || 420 }; // where it opens on a computer
  // On phones the stylesheet places a new window (the max-width:640px rules in css/os.css);
  // dragging it by the title bar then sets left/top here.
  Object.assign(w.style, innerWidth <= 640 ? { width: W + "px" } : { left: x + "px", top: y + "px", width: W + "px" });
  if (o.tb) w.style.setProperty("--tb", o.tb);
  w.innerHTML = `<div class="tb"><i></i><i></i><b>${esc(title)}</b><button aria-label="Minimize" data-a="min">_</button><button aria-label="Close" data-a="x">×</button></div><div class="body">${html}</div>`;
  $("#wins").appendChild(w); openW[id] = w;
  const tb = w.querySelector(".tb");
  tb.addEventListener("pointerdown", e => {
    if (!e.isPrimary || e.button !== 0 || e.target.closest("button")) return;
    focus(id);
    const sx = e.clientX - w.offsetLeft, sy = e.clientY - w.offsetTop;
    tb.setPointerCapture(e.pointerId);
    tb.style.cursor = "grabbing";
    const mv = ev => {
      if (ev.pointerId !== e.pointerId) return;
      w.dataset.dragged = "1";
      const width = w.offsetWidth;
      // Leave a grab area and the close control accessible even at the edges.
      const keep = innerWidth <= 640 ? Math.max(150, width * 0.6) : 100;
      const x = Math.max(keep - width, Math.min(innerWidth - keep, ev.clientX - sx));
      const y = Math.max(0, Math.min($("#bar").getBoundingClientRect().top - tb.offsetHeight - 4, ev.clientY - sy));
      w.style.left = Math.round(x) + "px";
      w.style.top = Math.round(y) + "px";
    };
    const up = ev => {
      if (ev.pointerId !== e.pointerId) return;
      tb.removeEventListener("pointermove", mv);
      tb.removeEventListener("lostpointercapture", up);
      tb.style.cursor = "";
      // Keep the close button reachable after dragging to the right.
      if (innerWidth <= 640 && w.offsetLeft + w.offsetWidth > innerWidth)
        w.style.left = Math.max(0, innerWidth - w.offsetWidth - 3) + "px";
    };
    tb.addEventListener("pointermove", mv);
    tb.addEventListener("lostpointercapture", up);
  });
  tb.addEventListener("dblclick", e => {
    if (innerWidth <= 640 && !e.target.closest("button")) {
      w.style.left = w.style.top = "";
      delete w.dataset.dragged;
    }
  });
  // Bring a window forward when it is pressed. This must only change classes and z-index:
  // on iPhones, if a press adds new clickable elements to the page, Safari treats the tap
  // as a hover and never sends the click, so nothing inside the window could be tapped.
  w.addEventListener("pointerdown", () => { if (w.classList.contains("blur")) focus(id); });
  onTap(tb.querySelector('[data-a="x"]'), () => close(id));
  onTap(tb.querySelector('[data-a="min"]'), () => { w.querySelector("video")?.pause(); w.style.display = "none"; restoreFront(); });
  w._title = title; w._id = id;
  // The window's taskbar button is made once, here, and only restyled afterwards.
  const task = document.createElement("button"); task.textContent = title; w._task = task;
  task.onclick = () => {
    if (w.style.display === "none") show(id);
    else if (task.classList.contains("on")) { w.querySelector("video")?.pause(); w.style.display = "none"; restoreFront(); }
    else focus(id);
  };
  $("#tasks").appendChild(task);
  if (innerWidth <= 640) $("#tasks").scrollLeft = $("#tasks").scrollWidth;
  focus(id);
  // A link with data-open="<app>" inside a window opens that app.
  w.querySelectorAll("[data-open]").forEach(a => a.onclick = e => { e.preventDefault();
    const app = APPS[a.dataset.open]();
    if (a.dataset.open === "intro") {
      const player = app.querySelector("video");
      player.preload = "auto";
      player.play().catch(() => { player.controls = true; });
    } });
  o.after && o.after(w);
  fit(w); new ResizeObserver(() => fit(w)).observe(w);
  w.focus({ preventScroll: true });
  return w;
}
// Keep every window above the taskbar.
function fit(w) {
  if (w.style.display === "none") return;
  if (innerWidth <= 640) {
    if (w.dataset.dragged) {
      w.style.left = Math.max(150 - w.offsetWidth, Math.min(w.offsetLeft, innerWidth - w.offsetWidth - 3)) + "px";
      w.style.top = Math.max(0, Math.min(w.offsetTop, $("#bar").offsetTop - 52)) + "px";
    }
    return;
  }
  w.style.left = Math.max(6, Math.min(w.offsetLeft, innerWidth - w.offsetWidth - 16)) + "px";
  const bt = $("#bar").getBoundingClientRect().top, h = w.offsetHeight;
  if (w.offsetTop + h > bt - 16) w.style.top = Math.max(6, bt - 16 - h) + "px";
}
// When the screen crosses the phone width (a phone turned sideways, say), open windows move to
// that layout's places: computer positions don't fit a phone screen. A window already dragged
// on the phone keeps its spot when the screen gets wider.
let phoneLayout = innerWidth <= 640;
addEventListener("resize", () => {
  if ((innerWidth <= 640) !== phoneLayout) {
    phoneLayout = !phoneLayout;
    Object.values(openW).forEach(w => {
      if (phoneLayout) w.style.left = w.style.top = "";
      else if (!w.style.left) Object.assign(w.style, { left: w._home.x + "px", top: w._home.y + "px" });
    });
  }
  Object.values(openW).forEach(w => {
    if (!phoneLayout) w.style.width = Math.min(w._home.width,innerWidth-24) + "px";
    fit(w);
  });
});
function pauseIntro() { openW.intro?.querySelector("video")?.pause(); }
function focus(id) {
  if (id !== "intro" && innerWidth <= 640) pauseIntro();
  Object.entries(openW).forEach(([k, w]) => w.classList.toggle("blur", k !== id));
  openW[id].style.zIndex = ++Z; paintTasks(id);
}
function show(id) { openW[id].style.display = ""; fit(openW[id]); focus(id); }
function close(id) {
  const w = openW[id]; if (!w) return;
  w._onClose && w._onClose(); w._task.remove(); w.remove(); delete openW[id]; restoreFront();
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
function restoreFront() {
  const next = topWindow();
  if (next) {
    focus(next._id);
    next.focus({preventScroll:true});
  } else paintTasks();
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

function introPlayer() {
  const template = document.createElement("template");
  template.innerHTML = `<video controls playsinline preload="none" poster="assets/intro.jpg?v=2" aria-label="Arundhati Singh introduces her work">
       <source media="(max-width: 640px), (pointer: coarse)" src="assets/intro-mobile.mp4" type="video/mp4">
       <source src="assets/intro.mp4?v=3" type="video/mp4">
       <track default kind="captions" src="assets/intro.vtt?v=3" srclang="en" label="English">
       <a href="assets/intro.mp4?v=3">Watch my introduction</a>
     </video>`;
  return document.adoptNode(template.content.firstElementChild);
}
// Keep the same media element through the tap so buffered data is reused.
let readyIntro;
if (matchMedia("(max-width: 640px), (pointer: coarse)").matches && !navigator.connection?.saveData) {
  readyIntro = introPlayer();
  readyIntro.preload = "metadata";
  readyIntro.load();
}

const APPS = {
  intro: () => win("intro", "meet_arundhati.mp4",
    `<div class="video-links"><button class="btn hot" data-open="projects">Projects →</button><button class="btn" data-open="contact">Contact</button></div>`,
    { w: 610, x: Math.max(8,(innerWidth-610)/2), y: Math.max(8,(innerHeight-625)/2), tb: "var(--lilac)",
      after: w => {
        const player = readyIntro || introPlayer();
        readyIntro = null;
        w.querySelector(".body").prepend(player);
        w._onClose = pauseIntro;
      } }),

  about: () => win("about", "about_me.txt",
    `<div class="identity"><button class="intro-photo" data-open="intro" aria-label="Play my introduction"><img src="assets/intro-portrait.jpg" alt="" width="98" height="98"><span aria-hidden="true">▶</span></button><div><h3>${esc(S.name)}</h3><strong>MS CSE · UC San Diego</strong><button class="watch" data-open="intro">Watch my intro · 1:27</button></div></div>
    <p class="intro">${esc(S.about[0])}</p>
    <p class="available">Open to Summer 2027 internships</p>
    <div class="actions"><button class="btn hot" data-open="projects">Projects →</button><a class="btn" href="${esc(S.resume)}" target="_blank" rel="noopener">Résumé ↗</a><button class="btn" data-open="contact">Contact</button></div>`,
    { w: 494, tb: "var(--pink)" }),

  projects: () => win("projects", "projects/",
    `<h3 class="selected">Selected work</h3>
     ${S.projects.filter(p => p.summary).map(p => `<button class="work" data-p="${esc(p.id)}">${px("folder", { y: p.color })}<span><b>${esc(p.title)}</b><small>${esc(p.summary)}</small></span><span aria-hidden="true">›</span></button>`).join("")}
     <details class="more"><summary>More projects</summary><div class="grid">${S.projects.filter(p => !p.summary && !p.archived).map(p => `<button class="ic" data-p="${esc(p.id)}">${px("folder", { y: p.color })}<span>${esc(p.title)}</span></button>`).join("")}</div></details>`,
    { w: 475, tb: "var(--peach)", after: w => w.querySelectorAll("[data-p]").forEach(b => b.onclick = () => openProj(b.dataset.p)) }),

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
  if (on) pauseIntro();
  const el = $("#plain");
  if (on && !el.dataset.built) {
    el.innerHTML = `<div class="wrap"><button class="btn back" data-back>← back to the desktop</button>
      <h1>${esc(S.name)}</h1><p>${esc(S.tagline)}</p><p><a href="#intro" data-intro>Watch my introduction (1:27)</a></p>${S.about.map(p => `<p>${esc(p)}</p>`).join("")}
      <h2>Projects</h2>${S.projects.filter(p => !p.archived).map(p => `<h3>${esc(p.title)}</h3>${p.meta ? `<p class="meta">${esc(p.meta)}</p>` : ""}<p>${p.text.map(esc).join(" ")}</p><p class="meta">${esc(p.tags.join(" · "))}${p.links.length ? " · " + p.links.map(ext).join(" · ") : ""}</p>`).join("")}
      <h2>Experience</h2>${S.experience.map(x => `<h3>${esc(x.role)}</h3><p class="meta">${esc([x.where, x.when].filter(Boolean).join(" · "))}</p>${x.what || x.link ? `<p>${esc(x.what || "")}${x.link ? " " + ext(x.link) : ""}</p>` : ""}`).join("")}
      <h2>Education</h2>${S.education.map(x => `<h3>${esc(x.role)}</h3><p class="meta">${esc(x.where)} · ${esc(x.when)}</p>`).join("")}
      <h2>Skills</h2>${S.skillGroups.map(g => `<p><b>${esc(g.label)}:</b> ${esc(g.items.join(", "))}</p>`).join("")}
      <h2>Contact</h2><p>${S.contact.emails.map(e => `<a href="mailto:${esc(e)}">${esc(e)}</a>`).join(" · ")}</p><p>${S.contact.links.map(ext).join(" · ")}</p>${S.resume ? `<p><a href="${esc(S.resume)}" target="_blank" rel="noopener">Resume (PDF)</a></p>` : ""}</div>`;
    el.querySelector("[data-back]").onclick = () => plainView(false);
    el.querySelector("[data-intro]").onclick = e => {
      e.preventDefault();
      plainView(false);
      APPS.intro().querySelector("video").play().catch(() => {});
    };
    el.dataset.built = "1";
  }
  el.hidden = !on;
  if (on) { el.scrollTop = 0; el.querySelector("[data-back]").focus(); }
  history.replaceState(null, "", on ? "#plain" : location.pathname + location.search);
}

/* ---------- desktop icons, start menu, taskbar ---------- */
const ICONS = [
  ["about", "about_me.txt", "doc"], ["projects", "projects/", "folder", { y: "#b9a3e3" }], ["experience", "experience.log", "doc", { c: "#b8e3c4" }],
  ["resume", "resume.pdf", "doc", { c: "#f4b6c2" }], ["portrait", "portrait.exe", "pic"],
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
  [["about", "About me"], ["intro", "Watch my intro"], ["projects", "Projects"], ["experience", "Experience"], ["resume", "Resume"], ["portrait", "Portrait"], ["skills", "Skills"], ["contact", "Contact"], ["plain", "Plain view"]]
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
// GitHub and LinkedIn sit in the taskbar, just before plain view. Their addresses come from
// contact.links in js/data.js; on phones only the icons show.
[["GitHub", "github"], ["LinkedIn", "linkedin"]].forEach(([label, icon]) => {
  const l = S.contact.links.find(x => x.label === label); if (!l) return;
  const a = document.createElement("a"); a.className = "barlink";
  a.href = l.url; a.target = "_blank"; a.rel = "noopener"; a.title = label;
  a.setAttribute("aria-label", label + " (opens in a new tab)");
  a.innerHTML = px(icon) + `<span>${esc(label.toLowerCase())}</span>`;
  $("#plainbtn").before(a);
});
function sleep() {
  pauseIntro();
  const s = document.createElement("div"); s.id = "sleep";
  s.innerHTML = `${px("cat")}<h1>zzz…</h1><p>ArundhatiOS is napping. Click anywhere to wake it.</p>`;
  s.querySelector("svg").style.cssText = "width:96px;height:96px";
  s.onclick = () => s.remove(); document.body.appendChild(s);
}
addEventListener("keydown", e => {
  if (e.key !== "Escape" || document.fullscreenElement) return;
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
// Keep the introduction and selected work clear of each other and the launcher.
const OPEN_ON_LOAD = true;
function welcome() {
  const a = APPS.about(), p = APPS.projects();
  const desktop = matchMedia("(min-width:980px) and (min-height:600px) and (hover:hover) and (pointer:fine)");
  const v = desktop.matches ? APPS.intro() : null;
  if (v) {
    v.classList.add("welcome-player");
    const video = v.querySelector("video");
    video.preload = "none";
    video.controls = false;
    const play = document.createElement("button");
    play.className = "start-intro";
    play.innerHTML = '<span>▶ &nbsp;Watch my intro · 1:27</span>';
    video.after(play);
    video.addEventListener("play", () => {
      video.controls = true;
      play.remove();
    }, {once:true});
    play.onclick = () => {
      video.controls = true;
      play.remove();
      video.play().catch(() => {});
    };
  }
  cascade = 0;
  function layout() {
    if (v?.isConnected && !desktop.matches && v.querySelector(".start-intro")) {
      close("intro");
      return;
    }
    const featured = desktop.matches && v?.isConnected && v.style.display !== "none";
    a.classList.toggle("with-player", !!featured);
    if (innerWidth < 980) return;
    const left = $("#icons").getBoundingClientRect().right + 25;
    const gap = 26, available = innerWidth - left - 28;
    const width = Math.min(490, Math.floor((available - gap) / 2));
    const start = left + (available - 2 * width - gap) / 2;
    const height = $("#bar").offsetTop;
    const place = (w,x,y) => {
      if (!w.isConnected || w.dataset.dragged || w.style.display === "none") return;
      w.style.left = Math.round(x) + "px";
      w.style.top = Math.round(y) + "px";
      fit(w);
    };
    a.style.width = p.style.width = width + "px";
    const offset = Math.min(80, height * .1);
    if (featured) {
      const ah = a.isConnected && a.style.display !== "none" ? a.offsetHeight + gap : 0;
      const vw = Math.min(width, Math.max(272, Math.floor((height - ah - 84)*4/3)));
      if (!v.dataset.dragged) v.style.width = vw + "px";
      const top = Math.max(10, (height - ah - v.offsetHeight) / 2);
      place(a, start, top);
      place(v, start + (width - vw)/2, top + ah);
    } else {
      place(a, start, Math.max(12,(height - a.offsetHeight)/2 - offset));
    }
    place(p, start + width + gap, Math.max(12,(height - p.offsetHeight)/2 + (featured ? 0 : offset)));
  }
  layout();
  document.fonts.ready.then(layout);
  addEventListener("resize", layout);
  if (v) {
    let hidden = false;
    const observer = new MutationObserver(() => {
      if (hidden !== (v.style.display === "none")) {
        hidden = !hidden;
        layout();
      }
    });
    observer.observe(v, {attributes:true,attributeFilter:["style"]});
    v._onClose = () => { pauseIntro(); observer.disconnect(); requestAnimationFrame(layout); };
  }
}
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
    // Phones open just the profile. Desktop visitors also see selected work and a paused intro.
    else if (OPEN_ON_LOAD) innerWidth >= 980 ? welcome() : APPS.about();
  };
  // The loading screen plays on a first visit only; after that the desktop opens straight away.
  let seen = false;
  try { seen = !!localStorage.getItem("arundhatiOS.booted"); localStorage.setItem("arundhatiOS.booted", "1"); } catch (_) {}
  if (location.hash || seen || matchMedia("(prefers-reduced-motion: reduce)").matches) return done();
  b.onclick = done;
  b.onkeydown = e => { if (["Escape", "Enter", " "].includes(e.key)) done(); };
  meow = setInterval(() => cat.classList.toggle("open"), 420);
  iv = setInterval(() => { v += 5; bar.style.width = Math.min(v, 100) + "%"; if (v >= 105) done(); }, 42);
}
boot();
