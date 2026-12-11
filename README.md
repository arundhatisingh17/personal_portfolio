# ArundhatiOS

My portfolio, built as a small cozy desktop. It is a plain static site: HTML, CSS and JavaScript, with no build step.

## Files

| File | What it holds |
|---|---|
| `index.html` | The page: desktop, taskbar, and the text shown when JavaScript is off |
| `js/data.js` | **All the words**: about text, projects, experience, links. Edit this to change content. |
| `js/os.js` | Windows, apps, start menu, plain view |
| `js/sky.js` | The animated dusk sky wallpaper |
| `js/portrait.js` | Draws my photo in text symbols for `portrait.exe` |
| `js/icons.js` | The pixel icons |
| `chip.html` | The chip viewer (projects as blocks on a chip). Not linked from the desktop right now; kept for later. |
| `css/os.css` | Styles |
| `assets/` | Photos and the favicon |

## Changing content

- **Text or links:** edit `js/data.js`.
- **Add a project:** copy one entry in `projects` in `js/data.js`.
- **Skills:** `skillGroups` in `js/data.js` fills `skills.exe`. It mirrors the Skills section of the master resume.
- **Resume:** put the PDF in `assets/` and set `resume: "assets/resume.pdf"` in `js/data.js`.
- **Portrait photo:** replace `assets/portrait-source.webp`. The face positions in `js/portrait.js` (`analyse`) are tuned to the current photo, so a different photo needs those numbers updated.

## Previewing

Any static file server works. From this folder:

```bash
python3 -m http.server 9400
```

Then open http://localhost:9400.

Links such as `/#projects`, `/#portrait` or `/#plain` open that app directly.

## Deploying

The site is hosted on GitHub Pages at https://www.arundhatisingh.com (also reachable at https://arundhatisingh17.github.io/personal_portfolio/). Pages serves the `gh-pages` branch, which holds only the contents of this folder.

To publish changes, commit them on the `arundhati-os` branch, then from the repository root run:

```bash
git push origin "$(git subtree split --prefix arundhati-os HEAD):refs/heads/gh-pages"
```

The `CNAME` file keeps the custom domain attached. `.nojekyll` tells GitHub to serve the files as they are.

The domain is registered at GoDaddy and verified under this GitHub account (Settings, Pages). Keep the `_github-pages-challenge-arundhatisingh17` TXT record in GoDaddy's DNS, since removing it undoes the verification.
