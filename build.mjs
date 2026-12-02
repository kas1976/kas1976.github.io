// Builds site/index.html from content.mjs. Node >= 22, no packages.
//   node build.mjs
import { writeFileSync } from "node:fs";
import { meta, hero, flagships, systems, builds, more } from "./content.mjs";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const DIM = {
  "img/athena-watch.webp": [1920, 684], "img/hermes-six-ways.webp": [1080, 1350],
  "img/skrimpers-home.webp": [1600, 667], "img/skrimpers-fuel.webp": [1600, 889],
  "img/pnw-map.webp": [1600, 739], "img/astraeus-sky.webp": [900, 1159], "img/heart-model.webp": [1000, 825], "img/gymigoat-map.webp": [1400, 1050], "img/aydiosmio.webp": [1600, 1000],
};
const wh = (src) => (DIM[src] ? ` width="${DIM[src][0]}" height="${DIM[src][1]}"` : "");

// Turn the bare host of a flagship's link (e.g. skrimpers.com) into a real link wherever it is written.
const linked = (f, text) => {
  if (!f.link) return esc(text);
  const host = new URL(f.link).host;
  return esc(text).split(host).join(`<a href="${f.link}">${host}</a>`);
};

const flagship = (f, i) => `
  <article class="flag flag-${f.key}${i % 2 ? " flip" : ""}" id="${f.key}">
    <div class="flag-text">
      <header class="flag-head">
        ${f.logo ? `<img class="logo" src="${f.logo}" alt="${esc(f.name)} app icon" width="64" height="64">` : `<span class="logo logo-type" aria-hidden="true">S</span>`}
        <div>
          <h3>${f.link ? `<a href="${f.link}">${esc(f.name)}</a>` : esc(f.name)}</h3>
          <p class="tag">${linked(f, f.tag)}</p>
        </div>
      </header>
      <p class="kicker">${esc(f.kicker)}</p>
      <p class="body">${esc(f.body)}</p>
      <dl>${f.points.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </div>
    <figure class="flag-media${f.image2 ? " pair" : ""}">
      <div class="frames">
        <img src="${f.image}"${wh(f.image)} alt="${esc(f.alt)}">
        ${f.image2 ? `<img src="${f.image2}"${wh(f.image2)} alt="${esc(f.alt2)}">` : ""}
      </div>
      <figcaption>${linked(f, f.caption)}</figcaption>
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
<link rel="preload" href="fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="styles.css">
</head>
<body>
<main>

<header class="mast">
  <p class="mast-title">What I build with AI</p>
  <nav class="links" aria-label="Elsewhere">
    <a href="${meta.linkedin}">LinkedIn</a>
    <a href="${meta.github}">GitHub</a>
    <a href="${meta.article}">12-month AI roundup</a>
    <a href="kevin-steed-ai-portfolio.pdf">PDF</a>
  </nav>
</header>

<section class="hero">
  <div class="hero-text">
    <h1>${esc(hero.name)}</h1>
    <p class="role">${esc(hero.role)} <span>· ${esc(hero.place)}</span></p>
  </div>
  <div class="hero-icons">
    ${[...flagships, ...systems].map((f) => `<a href="#${f.key}" class="icon icon-${f.key}" aria-label="${esc(f.name)}"><img src="${f.logo}" alt="" width="320" height="320"><span>${esc(f.name)}</span></a>`).join("")}
  </div>
  <p class="lede">${esc(hero.lede)}</p>
  <p class="roundup"><b>${esc(meta.articleTitle)}</b><a href="${meta.article}">Read the 12-month AI roundup</a></p>
</section>

<section class="flagships">
  <h2 class="section-label">Three systems I built and run every day</h2>
  ${flagships.map(flagship).join("")}
</section>

<section class="duo">
  <h2 class="section-label">And two that run the work itself</h2>
  <div class="duo-grid">
    ${systems
      .map(
        (f) => `<article class="sys" id="${f.key}">
      <header class="flag-head">
        <img class="logo" src="${f.logo}" alt="${esc(f.name)} app icon" width="64" height="64">
        <div><h3>${esc(f.name)}</h3><p class="tag">${esc(f.tag)}</p></div>
      </header>
      <p class="kicker">${esc(f.kicker)}</p>
      <p class="body">${esc(f.body)}</p>
      <dl>${f.points.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </article>`
      )
      .join("")}
  </div>
</section>

<section class="builds">
  <h2 class="section-label">Also built</h2>
  <div class="build-grid">
    ${builds
      .map(
        (b) => `<article class="build">
      <img src="${b.image}"${wh(b.image)} alt="${esc(b.alt)}">
      <div><h3>${esc(b.name)}</h3><p class="tag">${esc(b.tag)}</p><p>${esc(b.body)}</p></div>
    </article>`
      )
      .join("")}
  </div>
  <ul class="more">
    ${more.map(([k, v]) => `<li><b>${esc(k)}</b> ${esc(v)}</li>`).join("")}
  </ul>
</section>

</main>
</body>
</html>
`;

writeFileSync(new URL("./docs/index.html", import.meta.url), html);
console.log("docs/index.html written,", html.length, "bytes");
