/* ===== Chapters data: edit this list, the cards build themselves =====
   mood  -> picture at memes/<mood>.png and colour in style.css
   link  -> the page you'll build for that chapter                     */
const chapters = [
  { id: 1, title: "Basic Concepts and Definitions", mood: "chill",
    topics: ["System and control volume", "Properties and state", "Extensive vs intensive", "Processes and cycles", "Units", "Specific volume and pressure", "Forms of energy"],
    link: "chapters/chapter-1.html" },
  { id: 2, title: "Properties of Pure Substances", mood: "confused",
    topics: ["Vapor-liquid-solid equilibrium", "Equation of state (vapor phase)", "Thermodynamic property tables", "Quality"],
    link: "chapters/chapter-2.html" },
  { id: 3, title: "Work and Heat", mood: "love",
    topics: ["Definition of work", "Moving boundary work", "Quasiequilibrium process", "Heat vs work"],
    link: "chapters/chapter-3.html" },
  { id: 4, title: "The First Law of Thermodynamics", mood: "panic",
    topics: ["First law for a cycle and for a change of state", "Internal energy and enthalpy", "Specific heats (cv, cp)", "Ideal gases", "Conservation of mass and control volume", "SSSF process", "Uniform-flow processes", "Joule-Thomson and throttling"],
    link: "chapters/chapter-4.html" },
  { id: 5, title: "The Second Law of Thermodynamics", mood: "rage",
    topics: ["Statements of the second law", "Reversible and irreversible processes", "Carnot cycle", "Thermodynamic temperature scale"],
    link: "chapters/chapter-5.html" },
  { id: 6, title: "Entropy and Applications", mood: "flex",
    topics: ["Inequality of Clausius", "Entropy of a pure substance", "Entropy change: reversible and irreversible", "Lost work", "Ideal gas and polytropic processes", "Second law for a control volume", "Reversible SSSF work", "Minimizing compressor work", "Efficiency"],
    link: "chapters/chapter-6.html" }
];

const MOOD_LABEL = {
  love: "Self-love", panic: "Panic mode", rage: "Rage fuel",
  flex: "Flex mode", confused: "Confused but trying", chill: "Stay chill"
};


/* ===== Built-in doodle stand-ins (used until memes/<mood>.png exists) ===== */
const BODY = '<path d="M34 108 C28 70 30 34 56 28 C80 24 92 44 86 58 C84 70 84 90 86 108" fill="#fff"/>';
const HEART = 'M0 0 c-6 -8 -16 0 -8 8 l8 8 l8 -8 c8 -8 -2 -16 -8 -8z';
const dots = '<circle cx="50" cy="52" r="2.6" fill="#161616"/><circle cx="68" cy="50" r="2.6" fill="#161616"/>';
const svg = inner => '<svg viewBox="0 0 120 120" fill="none" stroke="#161616" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" role="img" aria-hidden="true">' + BODY + inner + '</svg>';

const MOOD_ART = {
  chill: svg('<path d="M45 52q4 3 8 0M63 50q4 3 8 0M52 68h18" stroke-width="3"/><path d="M92 28h9l-9 9h9M102 14h6l-6 6h6" stroke-width="2.5"/>'),
  confused: svg(dots + '<path d="M50 70q5-5 10 0t10 0" stroke-width="3"/><path d="M20 40q0-10 9-10t0 10v4M96 28q0-10 9-10t0 10v4" stroke-width="3"/>'),
  love: svg(dots + '<path d="M50 64q10 10 20 0" stroke-width="3"/><ellipse cx="44" cy="62" rx="5" ry="3" fill="#f9b9c4" stroke="none"/><ellipse cx="76" cy="60" rx="5" ry="3" fill="#f9b9c4" stroke="none"/><path d="' + HEART + '" transform="translate(96 30) scale(.9)" fill="#e8283c" stroke="none"/><path d="' + HEART + '" transform="translate(24 40) scale(.6)" fill="#e8283c" stroke="none"/>'),
  panic: svg('<circle cx="50" cy="52" r="4"/><circle cx="68" cy="50" r="4"/><ellipse cx="60" cy="72" rx="7" ry="9"/><path d="M34 84L16 56M86 84l18-28" /><path d="M96 24c4 6 6 9 0 13-6-4-4-8 0-13z" fill="#5aa9e6" stroke="none"/><path d="M22 28c4 6 6 9 0 13-6-4-4-8 0-13z" fill="#5aa9e6" stroke="none"/>'),
  rage: svg(dots + '<path d="M42 41l14 6M78 39l-14 6M50 74q10-8 20 0" stroke-width="3"/><path d="M92 26l10 10m0-10l-10 10" stroke="#e8283c"/><path d="M30 24q-6-8 2-10M100 70q8-2 10 6" stroke-width="2.5"/>'),
  flex: svg('<path d="M40 50h38" stroke-width="5"/><rect x="42" y="46" width="14" height="9" fill="#161616"/><rect x="62" y="46" width="14" height="9" fill="#161616"/><path d="M50 66q10 9 20 0" stroke-width="3"/><path d="M86 88c18-4 20-26 12-36q8-4 12 4" /><path d="M24 28l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffe08a" stroke-width="2.5"/>')
};

/* Small stroke icons for each chapter topic */
const ICONS = {
  1: '<rect x="7" y="7" width="18" height="18" rx="3" stroke-dasharray="3 3"/><path d="M1 16h6M25 16h6M28 13l3 3-3 3"/>',
  2: '<path d="M16 4C16 4 7 15 7 20a9 9 0 0018 0C25 15 16 4 16 4z"/><path d="M12 21a4 4 0 004 4"/>',
  3: '<path d="M6 5h20v15H6z"/><path d="M9 13h14M16 20v9"/>',
  4: '<path d="M16 3c2 6 9 9 9 17a9 9 0 01-18 0c0-5 4-7 5-11 2 2 3-1 4-6z"/>',
  5: '<path d="M7 16a9 9 0 0115-6M25 16a9 9 0 01-15 6"/><path d="M23 4v7h-7M9 28v-7h7"/>',
  6: '<path d="M4 25a12 12 0 1124 0"/><path d="M16 25l6-10"/><circle cx="16" cy="25" r="1.5" fill="#161616"/>'
};

const STORAGE_KEY = "thermofluids-done";
const grid = document.getElementById("chapters");
const progressEl = document.getElementById("progress");

function loadDone() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch (e) { return []; }
}
function saveDone(list) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) {}
}

let done = loadDone();

/* Show a text placeholder if a meme picture is not in the folder yet */
function memeImg(src, mood) {
  const img = new Image();
  img.src = src;
  img.alt = "";
  img.onerror = () => {
    const wrap = document.createElement("div");
    wrap.className = "doodle";
    wrap.innerHTML = MOOD_ART[mood] || "";
    img.replaceWith(wrap);
  };
  return img;
}

function render() {
  grid.innerHTML = "";
  chapters.forEach(ch => {
    const card = document.createElement("article");
    card.className = "card" + (done.includes(ch.id) ? " is-done" : "");
    card.dataset.mood = ch.mood;

    const link = document.createElement("a");
    link.href = ch.link;
    link.style.cssText = "color:inherit;text-decoration:none;display:contents";

    const meme = document.createElement("div");
    meme.className = "card-meme";
    meme.appendChild(memeImg("memes/" + ch.mood + ".png", ch.mood));
    const badge = document.createElement("span");
    badge.className = "icon-badge";
    badge.innerHTML = '<svg viewBox="0 0 32 32" fill="none" stroke="#161616" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[ch.id] || "") + "</svg>";
    meme.appendChild(badge);

    const body = document.createElement("div");
    body.className = "card-body";
    body.innerHTML =
      '<span class="mood-tag">' + (MOOD_LABEL[ch.mood] || ch.mood) + "</span>" +
      "<h3>Chapter " + ch.id + ": " + ch.title + "</h3>" +
      '<ul class="topics">' + ch.topics.map(t => "<li>" + t + "</li>").join("") + "</ul>";

    link.append(meme, body);

    const footer = document.createElement("div");
    footer.className = "card-footer";
    footer.innerHTML = '<span class="start">Start chapter</span>';
    const btn = document.createElement("button");
    btn.className = "done-btn";
    btn.type = "button";
    btn.textContent = done.includes(ch.id) ? "Done" : "Mark done";
    btn.addEventListener("click", e => {
      e.preventDefault();
      done = done.includes(ch.id) ? done.filter(i => i !== ch.id) : [...done, ch.id];
      saveDone(done);
      render();
    });
    footer.appendChild(btn);
    body.appendChild(footer);

    card.appendChild(link);
    grid.appendChild(card);
  });
  progressEl.textContent = done.length + " of " + chapters.length + " chapters done";
}

/* Hero picture: hide quietly if missing */
document.querySelectorAll("img[data-fallback]").forEach(img => {
  img.addEventListener("error", () => img.classList.add("is-missing"));
});

render();
