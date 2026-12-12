#!/usr/bin/env node
/*
  Copies the text of the site's plain view into index.html, so search engines can read
  the about, projects, experience, education, skills and contact text without running
  the site's JavaScript.

  The copy sits inside <div id="plain" hidden>, so visitors never see it on the desktop.
  When someone opens plain view, plainView() in js/os.js rebuilds that page from
  js/data.js as before, so a copy that has fallen behind is only ever seen by search engines.

  The HTML comes from the same template as plainView(), read out of js/os.js, filled with
  the data in js/data.js. Rerun it after editing either file, before publishing:
    node tools/prerender-plain.mjs                 (the arundhati-os folder next to tools/)
    node tools/prerender-plain.mjs <site folder>
*/
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(process.argv[2] || path.join(here, "..", "arundhati-os"));
const read = f => fs.readFileSync(path.join(dir, f), "utf8");

// The data: js/data.js sets window.SITE.
const ctx = { window: {} };
vm.runInNewContext(read("js/data.js"), ctx);
const SITE = ctx.window.SITE;
if (!SITE) throw new Error("js/data.js did not set window.SITE");

// The template: plainView()'s `el.innerHTML = `...`;` and the helpers it uses.
const os = read("js/os.js");
const helper = name => {
  const m = os.match(new RegExp(`^const ${name} = .*;$`, "m"));
  if (!m) throw new Error(`could not find the ${name} helper in js/os.js`);
  return m[0];
};
const tpl = os.match(/function plainView\(on\) \{[\s\S]*?el\.innerHTML = (`[\s\S]*?<\/div>`);\n/);
if (!tpl) throw new Error("could not find plainView()'s template in js/os.js");
const html = vm.runInNewContext(`${helper("esc")}\n${helper("ext")}\nconst S = SITE;\n${tpl[1]}`, { SITE }).trim();

// Put it in index.html, replacing an earlier copy if there is one.
const note = "<!-- plain:start: a copy of plain view for search engines, made by tools/prerender-plain.mjs. Rerun it after editing js/data.js. -->";
const block = `${note}\n${html}\n<!-- plain:end -->`;
const earlier = /<!-- plain:start[\s\S]*?<!-- plain:end -->/g;
const empty = '<div id="plain" hidden></div>';
let page = read("index.html");
const copies = (page.match(earlier) || []).length;
if (copies === 1) page = page.replace(earlier, () => block);
else if (copies === 0 && page.split(empty).length === 2) page = page.replace(empty, () => `<div id="plain" hidden>${block}</div>`);
else throw new Error(`index.html needs exactly one ${empty} or one earlier copy (found ${copies} copies)`);
fs.writeFileSync(path.join(dir, "index.html"), page);
console.log(`${path.join(dir, "index.html")}: plain view copied in (${html.length} characters)`);
