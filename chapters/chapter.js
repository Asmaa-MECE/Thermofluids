/* Shared by every chapter page. Reads window.MCQS and window.PROBLEMS from the chapter's data file. */
/* =====================================================================
   MATH  ($...$ inline, $$...$$ display)
   1. KaTeX if it is available (../vendor/katex, or a CDN copy it loads itself).
   2. Otherwise a small built-in renderer below, so formulas ALWAYS show up
      readable, even offline or when the KaTeX files are missing.
   ===================================================================== */
const KATEX_CDN = "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/";
const TX_GREEK = { eta: "η", delta: "δ", alpha: "α", beta: "β", gamma: "γ", theta: "θ", lambda: "λ", mu: "μ", pi: "π", rho: "ρ", sigma: "σ", tau: "τ", phi: "φ", omega: "ω", epsilon: "ε", Delta: "Δ", Omega: "Ω", Sigma: "Σ", Pi: "Π" };
const TX_OPS = { Rightarrow: "⇒", rightarrow: "→", to: "→", approx: "≈", times: "×", cdot: "·", le: "≤", leq: "≤", ge: "≥", geq: "≥", neq: "≠", ne: "≠", pm: "±", sim: "∼", propto: "∝", lt: "<", gt: ">" };
const TX_MISC = { infty: "∞", circ: "°", degree: "°", ldots: "…", cdots: "⋯", partial: "∂", prime: "′" };
const TX_SPACE = { ",": "\u2009", ";": "\u2005", ":": "\u2005", "!": "", " ": "\u00a0", quad: "\u2003", qquad: "\u2003\u2003" };
const TX_ACCENT = { dot: "\u0307", ddot: "\u0308", bar: "\u0304", hat: "\u0302", vec: "\u20d7" };
const txEsc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function txAligned(body) {
  const rows = body.split(/\\\\/).map(r => r.trim()).filter(Boolean);
  return '<span class="tx-aligned">' + rows.map(r => {
    const k = r.indexOf("&");
    const L = k < 0 ? r : r.slice(0, k), R = k < 0 ? "" : r.slice(k + 1).replace(/&/g, "");
    return '<span class="tx-row"><span class="tx-l">' + txParse(L) + '</span><span class="tx-r">' + txParse(R) + "</span></span>";
  }).join("") + "</span>";
}

function txParse(str) {
  let i = 0, out = "", operand = false;
  const op = ch => '<span class="tx-op">' + ch + "</span>";
  const braced = () => {                       // reads {...} starting at str[i]
    let depth = 0; const start = i + 1;
    while (i < str.length) {
      const c = str[i];
      if (c === "\\") { i += 2; continue; }
      if (c === "{") depth++;
      else if (c === "}" && --depth === 0) { const inner = str.slice(start, i); i++; return inner; }
      i++;
    }
    return str.slice(start);
  };
  const arg = () => {                          // one argument: {group}, \command or a single character
    while (str[i] === " ") i++;
    if (str[i] === "{") return braced();
    if (str[i] === "\\") { const m = /^\\([a-zA-Z]+|.)/.exec(str.slice(i)); i += m[0].length; return m[0]; }
    return str[i++] || "";
  };
  while (i < str.length) {
    const c = str[i];
    if (c === " " || c === "\n") { i++; continue; }
    if (c === "{") { const g = braced(); out += g === "," ? "," : txParse(g); operand = true; continue; }
    if (c === "^" || c === "_") {
      i++; const a = arg();
      if (c === "^" && a === "\\circ") out += "°";
      else out += "<" + (c === "^" ? "sup" : "sub") + ' class="tx-s">' + txParse(a) + "</" + (c === "^" ? "sup" : "sub") + ">";
      continue;
    }
    if (c === "\\") {
      const m = /^\\([a-zA-Z]+|.)/.exec(str.slice(i)); const name = m[1]; i += m[0].length;
      if (name === "frac" || name === "dfrac" || name === "tfrac") {
        const a = arg(), b = arg();
        out += '<span class="tx-frac"><span class="tx-num">' + txParse(a) + '</span><span class="tx-den">' + txParse(b) + "</span></span>"; operand = true; continue;
      }
      if (/^(text|mathrm|textrm|operatorname|mbox)$/.test(name)) { out += '<span class="tx-rm">' + txEsc(arg()).replace(/ /g, "\u00a0") + "</span>"; operand = true; continue; }
      if (name === "textbf" || name === "mathbf") { out += "<b>" + txParse(arg()) + "</b>"; operand = true; continue; }
      if (name === "boxed") { out += '<span class="tx-boxed">' + txParse(arg()) + "</span>"; operand = true; continue; }
      if (TX_ACCENT[name]) { const a = arg(); out += a.length === 1 ? '<i class="tx-v">' + txEsc(a) + TX_ACCENT[name] + "</i>" : txParse(a); operand = true; continue; }
      if (name === "left" || name === "right" || name === "big" || name === "Big") { if (str[i] === ".") i++; continue; }
      if (name === "begin") {
        const env = braced(), end = "\\end{" + env + "}", j = str.indexOf(end, i);
        const body = str.slice(i, j < 0 ? str.length : j); i = j < 0 ? str.length : j + end.length;
        out += txAligned(body); operand = true; continue;
      }
      if (TX_SPACE[name] !== undefined) { out += TX_SPACE[name]; continue; }
      if (TX_OPS[name]) { out += op(txEsc(TX_OPS[name])); operand = false; continue; }
      if (TX_GREEK[name]) { out += /^[A-Z]/.test(name) ? TX_GREEK[name] : '<i class="tx-v">' + TX_GREEK[name] + "</i>"; operand = true; continue; }
      if (TX_MISC[name]) { out += TX_MISC[name]; operand = true; continue; }
      out += txEsc(name); operand = true; continue;        // \% \$ \{ ... or an unknown command
    }
    if (c === "=" || c === "+" || c === "<" || c === ">") { out += op(txEsc(c)); operand = false; i++; continue; }
    if (c === "-") { out += operand ? op("−") : "−"; operand = false; i++; continue; }
    if (/[0-9.]/.test(c)) { out += c; operand = true; i++; continue; }
    if (/[A-Za-z]/.test(c)) { out += '<i class="tx-v">' + c + "</i>"; operand = true; i++; continue; }
    if (c === "(" || c === "[") { out += c; operand = false; i++; continue; }
    out += txEsc(c); operand = c !== "," && c !== "@"; i++;
  }
  return out;
}

/* Turns every $...$ / $$...$$ still left as raw text into rendered math */
function fallbackMath(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: n => (n.nodeValue.indexOf("$") >= 0 && n.parentElement && !n.parentElement.closest("script,style,textarea,.katex,.tx"))
      ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
  });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => {
    const text = n.nodeValue, re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
    const frag = document.createDocumentFragment();
    let last = 0, m, hit = false;
    while ((m = re.exec(text))) {
      hit = true;
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      const display = m[1] !== undefined, tex = (display ? m[1] : m[2]).trim();
      const span = document.createElement("span");
      span.className = "tx " + (display ? "tx-display" : "tx-inline");
      span.dataset.tex = tex; span.dataset.display = display ? "1" : "0";
      try { span.innerHTML = txParse(tex); } catch (e) { span.textContent = tex; }
      frag.appendChild(span); last = re.lastIndex;
    }
    if (hit) { if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last))); n.replaceWith(frag); }
  });
}

function katexRender(node) {
  renderMathInElement(node || document.body, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "\\[", right: "\\]", display: true },
      { left: "\\(", right: "\\)", display: false },
      { left: "$", right: "$", display: false }
    ],
    throwOnError: false
  });
}

function typeset(node) {
  node = node || document.body;
  try { if (window.renderMathInElement) katexRender(node); } catch (e) { console.warn("KaTeX failed, using built-in renderer", e); }
  try { fallbackMath(node); } catch (e) { console.warn("Math fallback failed", e); }   // anything KaTeX left raw
}

/* If KaTeX is missing, try to fetch it; when it arrives, upgrade the built-in output to real KaTeX */
function ensureKatex() {
  if (window.katex && window.renderMathInElement) return;
  const add = (src, cb) => { const s = document.createElement("script"); s.src = src; s.onload = cb; s.onerror = () => {}; document.head.appendChild(s); };
  const upgrade = () => {
    if (!window.katex || !window.renderMathInElement) return;
    document.querySelectorAll(".tx[data-tex]").forEach(n => {
      const d = n.dataset.display === "1";
      n.replaceWith(document.createTextNode((d ? "$$" : "$") + n.dataset.tex + (d ? "$$" : "$")));
    });
    try { katexRender(document.body); } catch (e) {}
    fallbackMath(document.body);
  };
  const css = document.createElement("link"); css.rel = "stylesheet"; css.href = KATEX_CDN + "katex.min.css"; document.head.appendChild(css);
  add(KATEX_CDN + "katex.min.js", () => add(KATEX_CDN + "contrib/auto-render.min.js", upgrade));
}
window.addEventListener("load", () => { try { typeset(document.body); } catch (e) {} });   // safety net

const MCQS = window.MCQS || [];
const PROBLEMS = window.PROBLEMS || [];
const EXAM_MCQ_COUNT = 10, EXAM_PROBLEM_COUNT = 3;

/* ---------- memes: edit these lists to change which picture shows up ----------
   Each name is a file in memes/<name>.png (same files the home page uses).
   Missing file -> an emoji stands in, so nothing breaks. */
const MEME_DIR = "../memes/";
const MEMES = {
  good: ["flex", "love", "chill"],       // correct answer
  bad:  ["rage", "panic", "confused"],   // wrong answer (mad / sad)
  wait: ["confused", "chill", "panic"]   // before a solution is revealed
};
const CAPTIONS = {
  good: ["Nailed it!", "Carnot would be proud.", "Entropy approves.", "Big brain energy."],
  bad:  ["Ouch. Irreversible mistake.", "The Second Law got you.", "Rage-learn it, then retry.", "Not quite..."],
  wait: ["Calculating... brace yourself.", "Heat is being rejected...", "No peeking at your paper first.", "Loading the suffering..."]
};
const EMOJI = { flex: "💪", love: "🥰", chill: "😎", rage: "😡", panic: "😱", confused: "😵‍💫" };
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- tabs ---------- */
const tabs = document.querySelectorAll(".tab");
const tabsBar = document.querySelector(".tabs");
const tabsInner = document.querySelector(".tabs-inner");
function showTab(id, fromClick) {
  tabs.forEach(t => {
    const on = t.dataset.tab === id;
    t.setAttribute("aria-selected", String(on));
    // phones: keep the active tab centred in the scrolling tab bar
    if (on && tabsInner.scrollWidth > tabsInner.clientWidth)
      tabsInner.scrollTo({ left: t.offsetLeft - (tabsInner.clientWidth - t.offsetWidth) / 2, behavior: fromClick ? "smooth" : "auto" });
  });
  document.querySelectorAll(".panel").forEach(p => p.hidden = p.id !== id);
  if (fromClick) history.replaceState(null, "", "#" + id);
}
tabs.forEach(t => t.addEventListener("click", () => {
  showTab(t.dataset.tab, true);
  // if the user has scrolled down, jump back to the top of the new panel
  if (window.scrollY > tabsBar.offsetTop) window.scrollTo({ top: tabsBar.offsetTop });
}));
showTab(["notes", "mcq", "problems", "exam"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "notes");

/* ---------- helpers ---------- */
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const emptyMsg = what => el("div", "empty", "No " + what + " yet. Add them in this chapter's data file and they will show up here.");

/* A meme + caption box. kind = "good" | "bad" | "wait" */
function memeBox(kind, caption) {
  const mood = pick(MEMES[kind]);
  const box = el("div", "meme-pop meme-" + kind);
  const img = new Image();
  img.alt = "";
  img.src = MEME_DIR + mood + ".png";
  img.onerror = () => img.replaceWith(el("div", "meme-fallback", EMOJI[mood] || "🤔"));
  box.append(img, el("div", "meme-cap", caption || pick(CAPTIONS[kind])));
  return box;
}

/* ---------- MCQ card ---------- */
function mcqCard(item, n, exam) {
  const card = el("div", "q-card");
  card.appendChild(el("h4", null, n + ". " + item.q));
  const opts = item.options.map((text, i) => {
    const b = el("button", "opt", text);
    b.type = "button";
    b.addEventListener("click", () => {
      if (exam) {                       // exam: just remember the pick, grade on submit
        if (card.dataset.locked) return;
        card.querySelectorAll(".opt").forEach(o => o.classList.remove("picked"));
        b.classList.add("picked");
        card.dataset.picked = i;
      } else {                          // practice: grade instantly
        if (card.dataset.done) return;
        card.dataset.done = "1";
        reveal(card, opts, item, i);
      }
    });
    card.appendChild(b);
    return b;
  });
  card._opts = opts; card._item = item;
  return card;
}

/* Colours the options, then shows meme + verdict + explanation. Returns true if correct. */
function reveal(card, opts, item, picked) {
  const ok = picked === item.answer;
  opts.forEach((o, i) => {
    o.disabled = true;
    if (i === item.answer) o.classList.add("correct");
    else if (i === picked) o.classList.add("wrong");
  });

  const fb = el("div", "fb");
  fb.appendChild(memeBox(ok ? "good" : "bad"));
  const right = "<b>" + String.fromCharCode(65 + item.answer) + ".</b> " + item.options[item.answer];
  if (ok) {
    fb.appendChild(el("div", "verdict ok", "<b>Correct!</b>"));
  } else if (picked < 0) {
    fb.appendChild(el("div", "verdict no", "<b>No answer selected.</b> The right answer is " + right));
  } else {
    const mine = "<b>" + String.fromCharCode(65 + picked) + ".</b> " + item.options[picked];
    fb.appendChild(el("div", "verdict no", "<b>Not quite.</b> Your answer (" + mine + ") is wrong."));
    if (item.why && item.why[picked]) fb.appendChild(el("div", "explain", "<b>Why it's wrong:</b> " + item.why[picked]));
    fb.appendChild(el("div", "explain", "<b>Correct answer:</b> " + right));
  }
  if (item.explain) fb.appendChild(el("div", "explain", "<b>Why:</b> " + item.explain));
  card.appendChild(fb);
  typeset(card);
  return ok;
}

/* Long equations: break at top-level "=" signs into aligned lines so they fit on phones */
const visLen = t => t.replace(/\\(?:text|mathrm)\{([^}]*)\}/g, "$1").replace(/\\[a-zA-Z]+/g, "x").replace(/\\[ ,;!]/g, " ").replace(/[{}_^]/g, "").length;
function breakEq(t, max = window.innerWidth < 720 ? 30 : 64) {   // visible-width limit: tighter on phones
  if (t.includes("&") || visLen(t) <= max) return t;
  const parts = []; let depth = 0, last = 0;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (c === "{") depth++;
    else if (c === "}") depth--;
    else if (c === "=" && depth === 0) { parts.push(t.slice(last, i)); last = i; }
  }
  parts.push(t.slice(last));
  if (parts.length < 3) return t;
  const lines = []; let cur = parts[0] + "&" + parts[1];
  for (let i = 2; i < parts.length; i++) {
    if (visLen(cur + parts[i]) > max) { lines.push(cur); cur = "&" + parts[i]; } else cur += parts[i];
  }
  lines.push(cur);
  return lines.length > 1 ? "\\begin{aligned}" + lines.join("\\\\ ") + "\\end{aligned}" : t;
}

/* Builds the solution: Given chips, numbered steps with display equations, boxed final answer */
function solutionBody(p) {
  const wrap = el("div", "sol");
  if (typeof p.solution === "string") { wrap.appendChild(el("div", "pre", p.solution)); return wrap; } // old plain-text format
  if (!p.steps) { wrap.appendChild(el("p", null, "Solution coming soon.")); return wrap; }
  const math = (cls, tex, display) => { const d = el("div", cls); d.textContent = (display ? "$$" : "$") + tex + (display ? "$$" : "$"); return d; };
  const eqs = list => { const d = el("div", "eq"); list.forEach(t => d.appendChild(math("eq-line", breakEq(t), true))); return d; };

  if (p.given && p.given.length) {
    const g = el("div", "sol-given");
    g.appendChild(el("div", "sol-h", "Given"));
    const row = el("div", "chips");
    p.given.forEach(t => row.appendChild(math("chip", t, false)));
    g.appendChild(row); wrap.appendChild(g);
  }
  p.steps.forEach((s, i) => {
    const d = el("div", "sol-step");
    d.appendChild(el("div", "sol-h", '<span class="sol-n">' + (i + 1) + "</span>" + s.h));
    if (s.text) d.appendChild(el("p", "sol-text", s.text));
    if (s.eq && s.eq.length) d.appendChild(eqs(s.eq));
    wrap.appendChild(d);
  });
  if (p.answer && p.answer.length) {
    const a = el("div", "sol-answer");
    a.appendChild(el("div", "sol-h", "Final answer"));
    a.appendChild(eqs(p.answer.map(t => "\\boxed{" + breakEq(t) + "}")));
    if (p.note) a.appendChild(el("p", "sol-text", p.note));
    wrap.appendChild(a);
  }
  return wrap;
}

/* ---------- problem card: meme first, then the solution ---------- */
function problemCard(p, n) {
  const card = el("div", "q-card");
  card.appendChild(el("h4", null, "Problem " + n + (p.title ? ": " + p.title : "")));
  card.appendChild(el("div", "stmt", p.statement || ""));
  if (p.image) { const f = el("figure", "fig"); f.innerHTML = '<img src="' + p.image + '" alt="">'; card.appendChild(f); }

  const btn = el("button", "btn", "Show solution");
  btn.type = "button";
  btn.style.marginTop = ".8rem";
  const slot = el("div");
  const sol = el("div", "solution-body");
  sol.hidden = true;
  sol.appendChild(solutionBody(p));

  let state = "idle"; // idle -> waiting -> shown <-> hidden
  const showSolution = () => {
    if (state !== "waiting") return;
    state = "shown";
    slot.innerHTML = "";
    sol.hidden = false;
    btn.disabled = false;
    btn.textContent = "Hide solution";
  };
  btn.addEventListener("click", () => {
    if (state === "idle") {
      state = "waiting";
      btn.disabled = true;
      const m = memeBox("wait");
      slot.appendChild(m);
      const t = setTimeout(showSolution, 1800);
      m.addEventListener("click", () => { clearTimeout(t); showSolution(); });  // click the meme to skip
    } else if (state === "shown") {
      state = "hidden"; sol.hidden = true; btn.textContent = "Show solution again";
    } else if (state === "hidden") {
      state = "shown"; sol.hidden = false; btn.textContent = "Hide solution";
    }
  });
  card.append(btn, slot, sol);
  return card;
}

/* ---------- practice panels ---------- */
const mcqBox = document.getElementById("mcq-list");
MCQS.length ? MCQS.forEach((q, i) => mcqBox.appendChild(mcqCard(q, i + 1, false))) : mcqBox.appendChild(emptyMsg("questions"));
const probBox = document.getElementById("problem-list");
PROBLEMS.length ? PROBLEMS.forEach((p, i) => probBox.appendChild(problemCard(p, i + 1))) : probBox.appendChild(emptyMsg("problems"));

/* ---------- exam generator ---------- */
const examOut = document.getElementById("exam-out");
const examInfo = document.getElementById("exam-info");
examInfo.textContent = "Builds a new exam from the question banks: " + EXAM_MCQ_COUNT + " multiple choice and " + EXAM_PROBLEM_COUNT + " problems. Banks now hold " + MCQS.length + " questions and " + PROBLEMS.length + " problems.";

function buildExam() {
  examOut.innerHTML = "";
  const mcqs = shuffle(MCQS).slice(0, EXAM_MCQ_COUNT);
  const probs = shuffle(PROBLEMS).slice(0, EXAM_PROBLEM_COUNT);
  if (!mcqs.length && !probs.length) { examOut.appendChild(emptyMsg("questions or problems")); return; }
  if (mcqs.length < EXAM_MCQ_COUNT || probs.length < EXAM_PROBLEM_COUNT)
    examOut.appendChild(el("div", "note", "Not enough questions in the banks for a full exam, so this one has " + mcqs.length + " MCQs and " + probs.length + " problems."));

  const cards = [];
  if (mcqs.length) {
    examOut.appendChild(el("h3", null, "Part A: Multiple choice"));
    mcqs.forEach((q, i) => { const c = mcqCard(q, i + 1, true); cards.push(c); examOut.appendChild(c); });
    const submit = el("button", "btn", "Submit answers");
    submit.type = "button";
    const score = el("div", "score");
    submit.addEventListener("click", () => {
      let right = 0;
      cards.forEach(c => {
        c.dataset.locked = "1";
        const picked = c.dataset.picked === undefined ? -1 : +c.dataset.picked;
        c.querySelectorAll(".opt").forEach(o => o.classList.remove("picked"));
        if (reveal(c, c._opts, c._item, picked)) right++;
      });
      const pct = right / cards.length;
      score.innerHTML = "Score: " + right + " / " + cards.length;
      score.appendChild(memeBox(pct >= 0.7 ? "good" : "bad", pct >= 0.7 ? "Exam crushed!" : "Back to the notes, warrior."));
      submit.disabled = true;
    });
    examOut.append(submit, score);
  }
  if (probs.length) {
    examOut.appendChild(el("h3", null, "Part B: Problems"));
    probs.forEach((p, i) => examOut.appendChild(problemCard(p, i + 1)));
  }
}
document.getElementById("exam-btn").addEventListener("click", () => { buildExam(); typeset(examOut); });

typeset(document.body);
ensureKatex();
