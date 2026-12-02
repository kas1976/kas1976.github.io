// Builds site/index.html from content.mjs. Node >= 22, no packages.
//   node build.mjs
import { writeFileSync } from "node:fs";
import { meta, hero, stats, flagships, builds, more, principles, record } from "./content.mjs";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const fmtDate = (iso) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const flagship = (f, i) => `
  <article class="flag flag-${f.key}${i % 2 ? " flip" : ""}" id="${f.key}">
    <div class="flag-text">
      <header class="flag-head">
        ${f.logo ? `<img class="logo" src="${f.logo}" alt="${esc(f.name)} app icon" width="64" height="64">` : `<span class="logo logo-type" aria-hidden="true">S</span>`}
        <div>
          <h3>${f.link ? `<a href="${f.link}">${esc(f.name)}</a>` : esc(f.name)}</h3>
          <p class="tag">${esc(f.tag)}</p>
        </div>
      </header>
      <p class="kicker">${esc(f.kicker)}</p>
      <p class="body">${esc(f.body)}</p>
      <dl>${f.points.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </div>
    <figure class="flag-media${f.image2 ? " pair" : ""}">
      <div class="frames">
        <img src="${f.image}" alt="${esc(f.alt)}" loading="lazy">
        ${f.image2 ? `<img src="${f.image2}" alt="${esc(f.alt2)}" loading="lazy">` : ""}
      </div>
      <figcaption>${esc(f.caption)}</figcaption>
    </figure>
  </article>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.description)}">
<meta property="og:title" content="${esc(meta.title)}">
<meta property="og:description" content="${esc(meta.description)}">
<meta property="og:type" content="website">
<meta property="og:image" content="https://kas1976.github.io/img/athena-watch.webp">
<link rel="icon" href="img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,560;9..144,700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<main>

<section class="hero page1">
  <div class="hero-top">
    <p class="eyebrow">What I build with AI</p>
    <nav class="links">
      <a href="${meta.linkedin}">LinkedIn</a>
      <a href="${meta.github}">GitHub</a>
      <a href="${meta.article}">The article</a>
    </nav>
  </div>
  <h1>${esc(hero.name)}</h1>
  <p class="role">${esc(hero.role)} <span>· ${esc(hero.place)}</span></p>
  <p class="lede">${esc(hero.lede)}</p>
  <ul class="stats">
    ${stats.map((s) => `<li><b>${esc(s.n)}</b><span>${esc(s.u)}</span><small>${esc(s.note)}</small></li>`).join("")}
  </ul>
</section>

<section class="flagships">
  <h2 class="section-label">Three systems I built and run every day</h2>
  ${flagships.map(flagship).join("")}
</section>

<section class="builds page2">
  <h2 class="section-label">Also built</h2>
  <div class="build-grid">
    ${builds
      .map(
        (b) => `<article class="build">
      <img src="${b.image}" alt="${esc(b.alt)}" loading="lazy">
      <div><h3>${esc(b.name)}</h3><p class="tag">${esc(b.tag)}</p><p>${esc(b.body)}</p></div>
    </article>`
      )
      .join("")}
  </div>
  <ul class="more">
    ${more.map(([k, v]) => `<li><b>${esc(k)}</b> ${esc(v)}</li>`).join("")}
  </ul>
</section>

<section class="split">
  <div class="principles">
    <h2 class="section-label">How I work with AI</h2>
    <ol>${principles.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join("")}</ol>
  </div>
  <div class="record">
    <h2 class="section-label">Before this, in banking</h2>
    <ul>${record.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join("")}</ul>
  </div>
</section>

<footer>
  <p>Open to permanent, interim, part-time or advisory work. The quickest way to reach me is <a href="${meta.linkedin}">LinkedIn</a>.</p>
  <p class="small">Updated ${fmtDate(meta.updated)}. Figures are my own counts and estimates, as published in <a href="${meta.article}">12 months, $5,000 of AI and an estimated $50,000 payback</a>. Built with Claude; source on <a href="${meta.github}/kas1976.github.io">GitHub</a>.</p>
</footer>

</main>
</body>
</html>
`;

writeFileSync(new URL("./docs/index.html", import.meta.url), html);
console.log("docs/index.html written,", html.length, "bytes");
